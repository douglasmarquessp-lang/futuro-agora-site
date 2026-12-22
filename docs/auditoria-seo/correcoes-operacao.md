# Correções editoriais em lote — aplicação, recuperação e reversão

Script: `scripts/editorial-corrections/apply.mjs` (formato de plano `futuroagora/correcoes@4`, hash `estado@4`, backup `futuroagora/correcoes-backup@4`).
Testes: `tests/editorial-corrections.e2e.mjs` (esquema completo), `tests/admin-legacy-db.e2e.mjs` (esquema atual de produção) e `tests/editorial-migration.e2e.mjs` (plano gerado no esquema de produção, quatro migrações, dry-run, aplicação e reversão).

> **Nenhum passo deste documento foi executado em produção.** Gravar em produção depende de autorização expressa do responsável editorial (Douglas Marques) e das migrações listadas abaixo, que também não foram aplicadas.

## 1. O que o mecanismo garante

| Garantia | Como |
|---|---|
| Só altera texto e SEO | Campos permitidos: `title`, `excerpt`, `content`, `metaDescription`, `imageUrl`, `seoTitle`, `imageAlt`, `credit`, `caption`, `tags`. Identidade, slug, categoria, autor, datas de publicação, visualizações e status são recusados na validação do plano. |
| Tempo de leitura coerente | `readTime` nunca vem do plano: quando o corpo muda, é recalculado com a mesma regra do painel (200 palavras por minuto, mínimo de 1 minuto), gravado, coberto pelo hash e restaurado na reversão. |
| Texto, título, resumo, SEO, fontes e nota coerentes | Quem altera o corpo precisa revisar no mesmo plano o título, o resumo e a meta description e registrar uma nota pública; todo link externo do texto precisa estar entre as fontes verificadas; resumo, meta description e título SEO não podem ficar vazios. |
| O artigo é o mesmo que foi aprovado | `hashAntes` (estado@4) cobre id, slug, textos, SEO, tags, capa (endereço, alt, crédito, legenda, autor da imagem, licença, origem, identificação sintética), categoria, emoji, tempo de leitura, status, autor, data de publicação, data de atualização, patrocínio, checklist, fontes, evidências internas e notas de correção (texto, data, origem e plano). |
| Hash sem colisões | Codificação canônica com prefixo de tamanho: texto `S<n>:<valor>` (n em caracteres Unicode), nulo `N`, booleano `T`/`F`, lista `L<n>:`, registro `R<n>:`. Nenhum caractere do conteúdo funciona como separador. |
| Mesmo hash em SQL e em JavaScript | `STATE_HASH_SQL` (esquema completo) e `STATE_HASH_SQL_LEGADO` (produção atual, sem revisão e sem tabela de notas). Paridade testada com Unicode, emoji, CRLF, separadores ASCII e nulos. |
| Migrações não invalidam planos | No formato 4, "tabela de notas inexistente" e "tabela de notas sem registros do artigo" têm a mesma representação canônica (lista vazia); "tabela de revisão inexistente" e "sem linha de revisão" também (`N`). Assim, os SQL 20261222 a 20261225 não mudam o hash de nenhum artigo e o hash do plano aprovado antes da migração continua válido depois dela (teste `test:migration`). O formato 3 tratava os dois estados das notas como diferentes e invalidaria todos os planos após a migração. |
| Nada de aplicação parcial silenciosa | Um único conflito (artigo alterado, ausente ou já corrigido) recusa o lote inteiro. Para seguir sem um artigo, é preciso excluí-lo explicitamente (`--excluir slug`), o que muda o hash do plano e obriga a um novo dry-run. |
| Tabelas conferidas antes | `ArticleEditorialEdit`, `ArticleEditorialReview`, `ArticleCorrectionNote` e `ArticleCorrectionAudit` precisam existir; caso contrário nada é gravado. O dry-run informa as ausentes. |
| Backup obrigatório | Sem destino de backup, a aplicação é recusada. O arquivo é criado sem sobrescrever outro (`wx`), relido e conferido (checksum e hashes) antes da primeira escrita. Se a gravação falhar, nada é aplicado. |
| Integridade | Tudo numa transação `Serializable`. Ao final, o banco é relido e o hash de cada artigo precisa bater com o previsto; senão, tudo é desfeito. |
| Auditoria | Uma linha por artigo em `ArticleCorrectionAudit` (somente inserção), com o hash do plano, os campos, o hash anterior e o novo. |
| Datas reais | "Atualizado em" (`ArticleEditorialEdit.editedAt`) e a nota pública recebem a hora real da aplicação; na reversão, a hora real da reversão. A data de publicação nunca muda. |

## 2. Pré-requisitos para gravar (não cumpridos em produção hoje)

1. Backup do Neon (snapshot ou branch de restauração) criado e com restauração ensaiada (ver plano da Fase 6).
2. Migrações aditivas, nesta ordem: `20261222` (auditoria de datas), `20261223` (revisão editorial), `20261224` (auditoria de correções), `20261225` (notas de correção). `20261212` (data de atualização) já existe em produção.
3. Deploy da versão do site que exibe fontes e notas de correção.
4. Autorização expressa, por lote.

## 3. Aplicação

```bash
# 1) Dry-run: não grava nada; funciona também no esquema atual de produção.
node scripts/editorial-corrections/apply.mjs --plan docs/auditoria-seo/fase5-1-lote-01/lote-01.plano.json --report relatorio-lote-01.json
#    Conferir: "0 conflito(s)", lista de campos por artigo e o "Hash do plano".

# 2) Aplicação (somente com autorização). Fora do loopback exige também EDITORIAL_CORRECTIONS_TARGET=producao-autorizada.
EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas \
node scripts/editorial-corrections/apply.mjs --plan docs/auditoria-seo/fase5-1-lote-01/lote-01.plano.json \
  --apply --plan-hash <hash do dry-run> --backup backups/correcoes-lote-01.json
```

Se o dry-run mostrar conflitos:

- **"o artigo mudou desde a aprovação"**: alguém editou o artigo (ou a capa, as fontes ou uma nota) depois da leitura. Releia o artigo, refaça a proposta e gere um novo `hashAntes` pela consulta somente leitura.
- **"sem diferença em relação ao banco (já aplicado?)"**: o lote ou parte dele já foi aplicado. Consulte `ArticleCorrectionAudit` pelo slug.
- Para aplicar o restante, rode o dry-run com `--excluir slug1,slug2`, confira o novo hash e aplique com o mesmo `--excluir`.

Guarde o backup fora do servidor (ele contém o texto anterior completo; não contém credenciais).

## 4. Recuperação

| Situação | Ação |
|---|---|
| Erro antes da gravação do backup ou durante a transação | Nada foi aplicado (transação desfeita). Corrija a causa e repita o dry-run. |
| Erro de integridade | Nada foi aplicado. Verifique gatilhos ou processos que alterem `Article` durante a aplicação. |
| Backup gravado, aplicação falhou | Nada foi aplicado; o arquivo fica como registro. Use um novo nome na próxima tentativa (o script não sobrescreve). |
| Aplicação concluída com erro editorial | Reversão pelo backup (seção 5) ou correção manual no painel. |
| Perda do arquivo de backup | Não há reversão automática. O estado anterior pode ser recuperado do snapshot do Neon (somente consulta em branch de restauração) e reaplicado manualmente no painel. |
| Falha grave no banco | Restauração do snapshot criado no pré-requisito 1, conforme o plano da Fase 6. |

## 5. Reversão

```bash
EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas \
node scripts/editorial-corrections/apply.mjs --rollback backups/correcoes-lote-01.json [--aceitar-revisao-manual]
```

Antes de gravar, o script confere o checksum do backup, a coerência dos hashes, o banco de origem (impressão digital) e a auditoria do plano. Depois decide cada artigo:

| Situação do artigo | Resultado |
|---|---|
| Nenhum campo de texto/SEO alterado pelo plano foi editado depois | **revertido**: os campos voltam ao valor anterior; a nota pública do plano sai (a correção deixa de existir no texto); saem as fontes acrescentadas pelo plano, **exceto** as citadas no texto restaurado; fontes e evidências acrescentadas depois pelo editor ficam; linhas de revisão/CMS criadas só pelo plano e ainda vazias são removidas. |
| Algum desses campos foi editado depois no painel (título, resumo, texto, SEO, capa, tags) ou o slug mudou | **revisao-manual**: nada é alterado. A correção continua total ou parcialmente no conteúdo, então fontes e nota pública ficam. O editor decide no painel. |
| Já revertido, ou sem auditoria do plano | **ignorar** (idempotente). |

Se houver ao menos um artigo em revisão manual, a reversão é **interrompida sem alterar nada** e lista os artigos e os campos em conflito. Para reverter só os demais, repita com `--aceitar-revisao-manual`; os artigos em revisão continuam listados no resultado.

Cada artigo revertido recebe "Atualizado em" com a hora real da reversão e uma linha `reversao` na auditoria, com os campos revertidos, o que foi preservado e a data. O resultado informa `estadoAnteriorRestaurado` (verdadeiro quando, salvo a data de atualização, o artigo voltou exatamente ao estado anterior).

## 6. Testes automatizados (bancos descartáveis)

| Cenário | Teste |
|---|---|
| Campos proibidos, lote grande, fontes, evidências, nota | `editorial-corrections` etapa 1 |
| Colisões da codificação canônica | etapa 2 |
| Paridade SQL × JS (completo e legado) | etapa 3–4 e `admin-legacy-db` |
| Detecção de 18 tipos de alteração + identidade | etapa 5 |
| Sem backup / sem tabela de auditoria | etapa 6 |
| Conflito recusa o lote; hash independente do horário | etapa 6 |
| Exclusão explícita, backup sem sobrescrever, aplicação completa | etapa 6 |
| Integridade pós-gravação | etapa 7 |
| Reversão: interrupção, revisão manual, fontes citadas, fontes do editor, linhas criadas pelo plano, data real, idempotência, backup adulterado ou de outro banco | etapa 8 |
| Dry-run e recusa de gravação no esquema atual de produção | `admin-legacy-db` |
