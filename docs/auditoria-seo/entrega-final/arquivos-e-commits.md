# Arquivos e commits (branch `melhorias/indexacao-seo`, PR #4 em rascunho)

## Commits desta etapa (Fase 5.2 e Fase 6)

| Commit | Descrição |
|---|---|
| `d980b76` | Gerador comum dos sete lotes e aprimoramento do lote 01 |
| `d02a080` | Aprimoramento do lote 02 |
| `9af1e38` | Lote 03 (GTA 6 com comunicados oficiais de lançamento e vendas) |
| `c61e07c` | Lote 04 e reescrita do artigo 38 mantendo a URL |
| `d74c138` | Lote 05 |
| `110f75f` | Lote 06 |
| `ae2c311` | Lote 07, relatórios consolidados e reconferência das pendências |
| `256c23c` | Inventário de imagens com candidatas, pendências e hospedagem |
| `42540f8` | Ensaio de implantação (`test:rehearsal`), resultados da Fase 6 e entrega final |

Commits anteriores relevantes:

- `4de1df9`: mecanismo de correções v4;
- `a7e3151`: consolidação da Fase 5.1.

## Arquivos

### Gerador e propostas da Fase 5.2

- `docs/auditoria-seo/fase5-2/gerar.mjs` gera os planos, as propostas e os relatórios consolidados. Uso: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
- `docs/auditoria-seo/fase5-2/html.mjs` reúne os auxiliares de edição.
- `docs/auditoria-seo/fase5-2/aprimoramento-01.mjs` … `aprimoramento-07.mjs` trazem os aprimoramentos de cada lote.
- `docs/auditoria-seo/fase5-2/lotes-01-02.mjs` normaliza os lotes 01 e 02.
- `docs/auditoria-seo/fase5-2/lote-01/` … `lote-07/` contêm as propostas por artigo, o README do lote e o plano.
- `docs/auditoria-seo/fase5-2/consolidado/` reúne o relatório, o comparativo, a reconferência e a validação.

### Imagens e Lighthouse

- `docs/auditoria-seo/fase5-2/imagens.mjs` gera o inventário em `docs/auditoria-seo/fase5-2/imagens/`.
- `docs/auditoria-seo/fase5-2/lh-resumo.json` traz as medianas do Lighthouse.

### Dados de produção (lidos só com SELECT) e validação

- `docs/auditoria-seo/fase5-1-lote-01/originais.json` e `fase5-1-lote-02/originais.json` têm os metadados de produção dos artigos 1 a 20.
- `docs/auditoria-seo/fase5-1-comum.mjs` valida links internos e a seção "Aprimoramento da Fase 5.2".

### Ensaio de implantação

- `tests/deploy-rehearsal.e2e.mjs` faz o ensaio, executado com `npm run test:rehearsal`.
- `package.json` recebeu o script `test:rehearsal`.

### Entrega final

- `docs/auditoria-seo/entrega-final/` reúne este índice e os relatórios da entrega final.

Na Fase 5.2 e na Fase 6, nenhum arquivo de código do site, layout, painel, autenticação, AdSense, MailerLite, sitemaps ou RSS foi alterado.

## Homologação (22/12/2026)

| Commit | Descrição |
|---|---|
| `38c0e43` | Artigo 69 atualizado com o adiamento da votação do PL 2.338/2023 para fevereiro de 2027 (lote 07 regenerado e validado) |
| `a477ae4` | Contraste AA, hierarquia de títulos no artigo, cabeçalho sem rolagem horizontal em 320–390 px e script de migrações testado |
| `2a7956d` | Cache de `/media` na CDN, documentação de migrações e reversão, proposta de ambiente e checklist definitivo |

Arquivos alterados ou criados na homologação:

- **Layout, com autorização:**
  - `src/app/globals.css`: dois tons e as regras de cabeçalho para telas estreitas;
  - `src/app/artigo/[slug]/page.tsx`: títulos do quadro de autoria e da lateral.
- `src/app/media/[id]/route.ts`: cabeçalho `CDN-Cache-Control`.
- **Migrações:**
  - `scripts/deploy/aplicar-migracoes.sh`;
  - `tests/deploy-migrations.e2e.mjs` (`npm run test:migration-script`);
  - `tests/fixtures/disposable-schema.mjs`, que passou a usar o script;
  - `tests/deploy-rehearsal.e2e.mjs`, com a reversão em conflito e a cobertura dos 69 slugs.
- `docs/auditoria-seo/fase5-2/aprimoramento-07.mjs` e os arquivos gerados do lote 07 e do consolidado.
- `docs/auditoria-seo/entrega-final/homologacao.md`, `lh-homologacao.json` e as atualizações dos demais documentos da entrega.
