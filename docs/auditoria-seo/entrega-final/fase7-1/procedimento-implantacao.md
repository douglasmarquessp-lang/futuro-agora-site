# Procedimento definitivo de implantação — Fase 7.2 (NÃO executado)

> Cada passo só começa com sua autorização expressa. Os comandos foram ensaiados em bancos descartáveis e no branch de homologação (`README.md` desta pasta).
>
> **Janela de recuperação do Neon:** o projeto guarda **6 horas** de histórico (`history_retention_seconds = 21600`, plano gratuito). Por isso os passos 1a e 1b são obrigatórios: a restauração pontual sozinha não basta.

## 0. Pré-requisitos

- [ ] Fase 7.1 conferida por você no preview: páginas, painel, fontes e notas do lote piloto.
- [ ] Lotes aprovados (para a implantação técnica basta o código; os lotes podem vir depois, um por vez).
- [ ] Ninguém editando artigos no painel durante a janela, para que os hashes dos planos continuem válidos.

## 1. Backup atualizado do Neon

- **1a. Branch de backup** (gratuito e instantâneo; conta 1 dos 10 branches):
  - console do Neon → Branches → New branch;
  - nome `backup-pre-implantacao-AAAAMMDD`;
  - pai `main`, criado a partir do estado atual.

  Anotar o horário. Ele permanece intacto mesmo que `main` mude depois.
- **1b. Cópia lógica fora do Neon**, na sua máquina, com cliente `pg_dump` da versão 17:
  ```
  pg_dump -Fc --no-owner -f futuroagora-AAAAMMDD-HHMM.dump "<DATABASE_URL de produção>"
  ```
  Conferir restaurando num Postgres local:
  ```
  createdb restauracao_teste
  pg_restore --no-owner -d restauracao_teste futuroagora-AAAAMMDD-HHMM.dump
  psql restauracao_teste -Atc 'select count(*) from "Article"'
  ```
  O resultado esperado é 69.
- **1c. Conferir os hashes:** rodar o dry-run do lote 01 contra produção (passo 4), que deve dar 0 conflitos. Se der conflito, algum artigo foi editado, e a proposta dele precisa ser regenerada antes.

## 2. Migrações de produção

A partir de uma máquina que alcance o Neon: a sua, ou esta sessão, se você autorizar incluir o host de produção na rede dela.

```
DATABASE_URL="<produção, papel neondb_owner>" \
MIGRACOES_CONFIRM=aplicar-migracoes-aditivas \
MIGRACOES_TARGET=producao-autorizada \
bash scripts/deploy/aplicar-migracoes.sh
```

- A saída esperada termina com "Migrações aditivas concluídas.", e as 4 tabelas passam a existir.
- O site atual, com o código da `main`, continua funcionando com as tabelas novas (testado).
- Se o script parar com erro: o arquivo com erro já foi revertido por inteiro e os seguintes não rodaram. Corrija a causa e rode o **mesmo comando** de novo; ele pula o que já existe.
- Nunca use `prisma db push`.

## 3. Merge da PR #4 e deploy na Vercel

1. Na PR #4: tirar do rascunho e fazer o merge na `main`. Essa ação é sua.
2. A Vercel faz o deploy de Production automaticamente. Ela usa o Node 24.x, igual ao `engines` e ao painel.
3. Não é preciso mudar nenhuma variável de Production: o código novo usa as mesmas (`DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`). Em produção, `VERCEL_ENV=production`, e por isso o modo homologação fica desligado.

## 4. Validação pós-deploy (somente leitura)

```
curl -sI https://www.futuroagora.tech/ | grep -iE "^HTTP|x-robots|strict-transport|content-security"
curl -s  https://www.futuroagora.tech/ | grep -c 'adsbygoogle'      # 1: anúncios voltam em produção
curl -s  https://www.futuroagora.tech/robots.txt
curl -s  https://www.futuroagora.tech/sitemap.xml | grep -c '<loc>'
curl -s  https://www.futuroagora.tech/ads.txt
```

- **Home:** sem faixa de homologação e sem `X-Robots-Tag: noindex`; anúncios e newsletter funcionando.
- **Páginas:** /, uma categoria, três artigos, /pesquisa, /contato, /politica-de-correcoes e /admin (login).
- **URL de deploy:** qualquer `*.vercel.app` responde com `noindex`.

## 5. Reversão do código

- Vercel → Deployments → deploy de produção anterior → **Instant Rollback** ou **Promote to Production**. A volta leva segundos.
- O banco não muda, e o código antigo funciona com as tabelas novas.
- Depois, reverter o merge na `main` com `git revert`, para que o próximo deploy não reintroduza a mudança.

## 6. Recuperação do banco (do mais leve para o mais amplo)

| Situação | Ação |
|---|---|
| Um lote com problema | `--rollback backup-lote-XX.json`. Artigos editados depois vão para revisão manual, sem alteração parcial |
| Migração com problema | `DROP TABLE` da tabela nova, se estiver vazia |
| Dados corrompidos, dentro de 6 horas | Restauração pontual do `main` no console do Neon (Restore), para um horário anterior |
| Qualquer momento | Restaurar a partir do branch `backup-pre-implantacao-AAAAMMDD`. A operação "Restore from branch"/"Reset" deve ser feita no console, com a integração da Vercel conferida depois. Outra opção: `pg_restore` do arquivo 1b num banco novo |

## 7. Aplicação gradual dos sete lotes

Para cada lote, na ordem 01 → 07, **um por dia** (ou no ritmo que você aprovar):

1. Dry-run:
   ```
   DATABASE_URL=… npm run editorial:apply -- --plan docs/auditoria-seo/fase5-2/lote-XX/lote-XX.plano.json --report rel-XX.json
   ```
   O resultado esperado é 0 conflitos.
2. Aplicação:
   ```
   EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas EDITORIAL_CORRECTIONS_TARGET=producao-autorizada \
   DATABASE_URL=… npm run editorial:apply -- --plan … --apply --plan-hash <hash do rel-XX.json> --backup backup-lote-XX.json
   ```
3. Guardar o `backup-lote-XX.json` fora do repositório.
4. Conferir 2 ou 3 artigos do lote no ar: texto, fontes, nota de correção e data de atualização.
5. Search Console: inspecionar 1 ou 2 URLs do lote e pedir indexação.

## 8. Monitoramento no Search Console (primeiras 4 semanas)

- **Sitemaps:** reenviar `sitemap.xml` e o de notícias, se houver, logo após o deploy.
- **Páginas (indexação):** acompanhar se aparecem "Excluída pela tag noindex" ou "Página com redirecionamento" em URLs que deveriam estar indexadas. Se aparecerem, o `X-Robots-Tag` está atingindo o domínio oficial e o deploy deve ser revertido.
- **Desempenho:** cliques e impressões por página dos lotes aplicados, comparando 28 dias antes e depois.
- **Principais métricas da Web:** LCP, INP e CLS com dados reais.
- **Ações manuais e segurança:** nenhuma ocorrência esperada.

## 9. Depois da implantação

- Excluir o branch `homologacao-fase7`, que consome a cota de computação do projeto, e as variáveis de Preview da branch `melhorias/indexacao-seo`.
- Manter o branch de backup por algumas semanas e depois excluí-lo.
- AdSense: só depois da decisão sobre o plano de hospedagem (README, seção 8) e da sua autorização.
