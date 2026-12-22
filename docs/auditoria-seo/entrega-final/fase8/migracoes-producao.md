# Fase 8.4: migrações aditivas no banco de produção (22/12/2026)

> Executado com a sua autorização da Fase 8.4, por volta de 18:45 UTC.
>
> **Escopo:** só as quatro migrações SQL aditivas de `prisma/sql/`. Cada uma rodou numa transação própria.
>
> **Não foram feitos:**
> - `prisma db push`;
> - nenhum dos sete lotes editoriais;
> - nenhuma data preenchida;
> - nenhuma alteração ou exclusão de registros existentes;
> - merge, deploy ou mudança de DNS;
> - mudança na Vercel, no AdSense, no MailerLite ou no FuturoAgora.com.br.
>
> Nenhum valor secreto aparece neste documento.

## 1. Verificações antes da execução

| # | Verificação | Resultado |
|---|---|---|
| 1 | Variáveis do projeto `futuroagora-tech` na Netlify | ✅ As 5 existem (`DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `REVALIDACAO_SEGREDO` e `HOMOLOGACAO_ACESSO`). Todas são secretas, têm escopos Builds, Functions e Runtime, e só o contexto **Production** tem valor (Deploy Previews, Branch deploys e Local development vazios). `FUTURO_AGORA_HOMOLOGACAO` não existe. Os 4 caracteres finais que a Netlify mostra diferem dos da homologação. A `DATABASE_URL` termina em `connect_timeout=15`. Nenhum valor foi lido |
| 2 | Identidade do banco | ✅ Projeto `solitary-voice-16063315`, branch `main` (`br-snowy-art-acks0116`), padrão e primário, marcado pela Vercel como **"vercel production branch"**. Banco `neondb`, PostgreSQL 17.12. Nenhuma das 4 tabelas e 2 funções novas existia. Nenhum bloqueio pendente |
| 3 | Branch `backup-pre-netlify-20261222` | ✅ Existe e está íntegro: as 17 tabelas, a impressão editorial dos artigos, os ids, as datas, as mídias e a estrutura estão iguais à produção. A única diferença é o contador de visualizações (backup 9.064; produção 9.068 antes da execução) |
| 4 | Cópia independente do backup | ✅ Confirmada por você. Gerada no celular, pelo Termux, com `pg_dump` 18.2, a partir do branch de backup: formato custom, 537 KB, 93 entradas no catálogo, leitura completa pelo `pg_restore` e sha256 conferido. São 93 entradas e não 86 porque o `pg_dump` 18 grava também estatísticas das tabelas |
| 5 | Estado registrado antes (seção 3) | ✅ |
| 6 | Scripts aditivos e compatíveis | ✅ Só `CREATE TABLE`, `CREATE INDEX`, `CREATE FUNCTION` e `CREATE TRIGGER`; nenhum `ALTER`, `DROP`, `UPDATE`, `DELETE` ou `INSERT`. **Idempotência:** a execução confere antes que a tabela não existe (`to_regclass`); se existir, o `CREATE` falha e a transação inteira é revertida. **Compatibilidade:** o código da `main` (`98cece3`), que a Vercel serve, não cita nenhuma das tabelas novas, e o build da Vercel não roda `db push` nem `migrate` |

## 2. Execução

Feita pelo conector do Neon, direto no branch `main`, sem nenhuma senha passar pela conversa.

**Como cada arquivo rodou:**
- uma transação por arquivo, na ordem;
- com `SET LOCAL lock_timeout = '5s'`: se a tabela `Article` estivesse ocupada, a transação desistiria e seria revertida, em vez de travar o site;
- com parada no primeiro erro.

| Ordem | Arquivo | Objetos criados | Resultado |
|---|---|---|---|
| 1 | `20261222_article_date_audit.sql` | Tabela `ArticleDateAudit`, 2 índices, função `guard_article_date_audit` e 2 gatilhos | ✅ |
| 2 | `20261223_article_editorial_review.sql` | Tabela `ArticleEditorialReview` | ✅ |
| 3 | `20261224_article_correction_audit.sql` | Tabela `ArticleCorrectionAudit`, 2 índices, função `guard_article_correction_audit` e 2 gatilhos | ✅ |
| 4 | `20261225_article_correction_note.sql` | Tabela `ArticleCorrectionNote` e 1 índice | ✅ |

**Única diferença em relação aos arquivos:**
- O conector descarta o texto que vem depois de `--` numa linha. Por isso, retirei a linha de comentário que fica dentro do corpo da função `guard_article_date_audit` ("Única atualização aceita: o ON DELETE SET NULL da exclusão do artigo.").
- A lógica é a mesma. Os comandos `BEGIN` e `COMMIT` dos arquivos foram substituídos pela transação do conector.

## 3. Validação

### 3.1 Estrutura nova, idêntica à homologação

A homologação recebeu os mesmos arquivos pelo `psql` na Fase 7.1. Comparei, tabela a tabela, colunas, índices, restrições e gatilhos; e, para as duas funções, a definição sem comentários. **Tudo idêntico.**

| Tabela | Colunas | Índices | Restrições | Gatilhos | Linhas |
|---|---|---|---|---|---|
| `ArticleDateAudit` | 9 | 3 | 6 | `article_date_audit_guard_rows`, `article_date_audit_guard_truncate` | 0 |
| `ArticleEditorialReview` | 11 | 1 | 6 | nenhum | 0 |
| `ArticleCorrectionAudit` | 11 | 3 | 7 | `article_correction_audit_guard_rows`, `article_correction_audit_guard_truncate` | 0 |
| `ArticleCorrectionNote` | 6 | 2 | 4 | nenhum | 0 |
| Funções | `guard_article_date_audit` e `guard_article_correction_audit` (md5 sem comentários `e8f8dd8a…`, igual à homologação) | | | | |

### 3.2 Dados existentes, antes e depois

| Item | Antes (18:40 UTC) | Depois | |
|---|---|---|---|
| Artigos | 69, todos publicados | 69, todos publicados | ✅ |
| Impressão dos ids e slugs | `96e9aaad153c2da450cf875c327cbcfd` | igual | ✅ |
| Impressão editorial (todos os campos do artigo, exceto contadores) | `1e23631785e873052ea840977bb3419c` | igual | ✅ |
| Datas de criação | 02/07/2026 09:49:04 a 19/12/2026 14:36:41 | iguais | ✅ |
| Mídias | 2, com sha256 igual ao id (18.138 e 222.686 bytes) | iguais | ✅ |
| `ArticlePublication`, `ArticleEditorialEdit`, `ArticleCms`, `ArticleSlugRedirect`, `AdminSession`, `AdminLoginAttempt` | md5 do conteúdo registrado | iguais | ✅ |
| Tabelas do `neon_auth` (9) | md5 registrado | iguais | ✅ |
| Estrutura das tabelas antigas (índices, restrições e gatilhos) | `84b5cb1c3a8b0c263b265c826cc4f016` | igual | ✅ |
| Visualizações | 9.068 | 9.071 | ✅ O site atual continuou gravando durante a operação |
| Linhas nas tabelas novas | | 0 | ✅ Nada foi inserido |

### 3.3 Site atual na Vercel (`www.futuroagora.tech`)

- **Páginas:** respondem 200 a home, `/noticias`, os filtros `/?cat=` (Games, Inteligência Artificial, Brasil), `/?page=2`, 3 artigos, `/pesquisa`, `/sitemap.xml`, `/rss.xml`, `/robots.txt`, `/admin` (tela de login) e uma imagem `/media`.
- **`/categoria/...`:** responde 404, como sempre na `main`. Essa rota só existe na versão nova.
- **Erros de execução da Vercel:** nenhum nas últimas 2 horas, nem de conexão com o banco.

## 4. Recuperação

1. **As migrações não tocaram em dados existentes.** Para desfazê-las, basta remover os objetos novos, numa transação, sem afetar nada mais:

   ```sql
   BEGIN;
   DROP TABLE "ArticleCorrectionNote";
   DROP TABLE "ArticleCorrectionAudit";
   DROP TABLE "ArticleEditorialReview";
   DROP TABLE "ArticleDateAudit";
   DROP FUNCTION guard_article_correction_audit();
   DROP FUNCTION guard_article_date_audit();
   COMMIT;
   ```

   - Só faz sentido enquanto as tabelas estiverem vazias.
   - Depois que a versão nova estiver em uso, elas guardam a auditoria editorial e não devem ser apagadas.
   - A versão nova funciona sem elas (trata a ausência como "sem revisão" ou "sem notas"); a da `main` nunca as usa.
2. **Se algum dado existente tivesse sido afetado** (não foi), valem os procedimentos de `backup-e-recuperacao.md`:
   - o branch `backup-pre-netlify-20261222`, que foi preservado;
   - o dump verificado da Fase 8.2;
   - a sua cópia independente.
3. **Restauração por horário:** o Neon permite voltar o branch `main` a qualquer momento das últimas 6 horas.
