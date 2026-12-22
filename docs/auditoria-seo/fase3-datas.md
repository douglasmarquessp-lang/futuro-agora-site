# Fase 3 — Datas editoriais e ajustes complementares

Branch `melhorias/indexacao-seo` (PR #4, rascunho). Nenhuma escrita foi feita no banco de produção: o Neon foi usado somente com `SELECT`. Todos os testes que gravam rodaram em PostgreSQL 16 descartável no loopback (`seo_e2e`, `admin_e2e`, `dates_e2e`).

## 1. Investigação das 66 matérias sem data confirmada

| Fonte examinada | Resultado |
| --- | --- |
| `ArticlePublication` / `ArticleEditorialEdit` | Só existem para as 3 matérias criadas depois do gatilho (13, 16 e 19/12/2026). As 66 antigas não têm linha. |
| `Article.updatedAt` | Inútil como evidência: até o commit `04e0711` (12/12/2026) cada visualização usava `update` do Prisma e regravava `updatedAt`. Todas as 66 têm `updatedAt` entre 10 e 12/12/2026. |
| `Article.createdAt` | Distribuído de 02/07 a 09/09/2026, sem agrupamentos típicos de importação em lote. Serve como **limite inferior** da publicação. |
| Histórico do Git | A coluna `published` (rascunhos) surgiu no commit `cb97b4a`, em 02/07/2026 16:04 BRT. O formulário publicava por padrão. |
| Backups / snapshots do Neon | Retenção de histórico de 6 h e sem acesso a snapshots (`401`). Não há cópia de julho a setembro. |
| Texto e capa das matérias | Datas citadas no texto e trechos `AAAA/MM` das capas foram extraídos. Servem só como alerta, nunca como data de publicação. |
| Compartilhamentos | Não há código que grave `shares`. |

Fontes externas que poderiam elevar uma data a "confirmada" e que estão fora do meu acesso: campanhas do MailerLite, publicações em redes sociais, Search Console (primeira detecção) e Wayback Machine.

## 2. Classificação

Regras de `scripts/editorial-dates/classify-lib.mjs`:

- **Confirmada**: `publishedAt` gravado pelo gatilho do banco no ato da publicação.
- **Provável**: sem registro, mas cadastrada antes de existirem rascunhos (antes de `cb97b4a`). Nesse caso, o cadastro tornava a matéria pública no mesmo instante. Só 1 matéria (`bmw-m4-alto-desempenho`).
- **Desconhecida**: o resto. `createdAt` é apenas limite inferior. Nunca é usado como data de publicação.

Resultado em produção: **3 confirmadas, 1 provável, 65 desconhecidas** (69 publicadas). O detalhe por matéria, com evidências e alertas, está em [`fase3-inventario-datas.md`](fase3-inventario-datas.md). Os dados brutos estão em [`fase3-producao-datas.json`](fase3-producao-datas.json).

Alertas relevantes: o texto de 7 matérias cita datas posteriores ao cadastro. Exemplos: `anthropic-lanca-programa` cita 17/07, `google-lanca-pixel-11…` cita 20/08 e `google-lanca-gemini-3-7…` cita 31/12/2026. Isso indica anúncio de evento futuro ou edição posterior sem registro. É mais um motivo para não tratar o cadastro como publicação.

**Datas recuperáveis hoje sem evidência externa: nenhuma nova.** As 3 confirmadas já estão gravadas. A provável depende de evidência externa e da sua aprovação.

## 3. Consistência das datas no site

| Lugar | Data confirmada | Sem data confirmada |
| --- | --- | --- |
| Byline da matéria | "Publicado em dd/mm/aaaa às HH:mm" (São Paulo) | "Cadastrado em dd/mm/aaaa" |
| Listagens (home, notícias, categorias, pesquisa) | "Publicado em dd/mm/aaaa" | "Cadastrado em dd/mm/aaaa" |
| JSON-LD `datePublished` / `dateModified` | publicação / atualização editorial | ausentes |
| Open Graph `article:published_time` / `modified_time` | idem | ausentes |
| Sitemap `lastmod` | atualização editorial ou publicação | ausente |
| News Sitemap | só publicações das últimas 48 h | fora |
| RSS `pubDate` | publicação | ausente |

Cadastro (`createdAt`), publicação (`ArticlePublication`) e atualização editorial (`ArticleEditorialEdit`) ficam separados. `updatedAt` aparece no painel como "registro técnico". Visualizações usam `UPDATE` atômico que não toca `updatedAt` nem dispara o gatilho editorial; isso é coberto por teste e2e.

## 4. Painel administrativo

- Nova seção **Datas editoriais** na edição. Mostra cadastro, publicação e atualização no horário de São Paulo e permite registrar ou corrigir publicação e atualização (`datetime-local`).
- Exige evidência (10 a 2.000 caracteres) e uma caixa de confirmação, checadas também no servidor.
- Rejeita:
  - datas futuras (tolerância de 5 min);
  - datas anteriores a 2000 ou inválidas;
  - publicação anterior ao cadastro, quando a publicação é alterada;
  - atualização sem publicação ou não posterior a ela;
  - publicação manual em rascunho nunca publicado.
- A correção grava `ArticlePublication`/`ArticleEditorialEdit` sem alterar a linha do artigo. Cada campo alterado gera um registro em `ArticleDateAudit` (valor anterior, novo, evidência, origem).
- Despublicar (inclusive "Salvar rascunho") ou trocar o slug de matéria publicada pede confirmação no navegador. O servidor recusa sem ela.
- Nada mais do painel mudou.

SQL novo, aditivo e **não aplicado em produção**: `prisma/sql/20261222_article_date_audit.sql`. Sem ele, a seção de datas mostra um aviso de configuração e o restante do painel funciona.

## 5. Recuperação em massa

`scripts/editorial-dates/recover.mjs` (`npm run dates:recover`):

1. **Dry-run (padrão).** Relatório por entrada (aplicar/ignorar e motivo) e hash do plano, calculado sobre o estado atual do banco.
2. **Aplicação.** Exige:
   - `--apply`, `--plan-hash` igual ao do dry-run e `--rollback-file`;
   - `EDITORIAL_DATES_CONFIRM=aplicar-datas-comprovadas`;
   - fora do loopback, também `EDITORIAL_DATES_TARGET=producao-autorizada`.

   Regras da aplicação:
   - só aplica entradas `confirmada`, apenas onde a data está vazia (nunca sobrescreve);
   - roda numa transação `Serializable` e grava auditoria com origem `script`;
   - grava o arquivo de reversão antes de alterar.
3. **Reversão.** `--rollback arquivo.json` restaura o estado anterior. Linhas inexistentes voltam a não existir. Valores alterados depois da aplicação são ignorados, e repetir a reversão não muda nada.

O plano atual ([`fase3-plano-datas.json`](fase3-plano-datas.json)) contém só a matéria provável e, por isso, não aplica nada.

## 6. Ajustes complementares da Fase 2

- **Paginação estrita** em `/noticias` e `/categoria/[slug]`: `?page=1` → 308 para a URL limpa; `abc`, `0`, `01`, `-1` → 404. A pesquisa (noindex) mantém a leitura tolerante.
- **Slug em maiúsculas** preserva a página: `/categoria/TECNOLOGIA?page=2` → 308 `/categoria/tecnologia?page=2`.
- **503 só para indisponibilidade do banco** (sitemap, News Sitemap e RSS): inicialização do Prisma, P1001/P1002/P1008/P1017/P2024 e quedas de conexão. Outros erros seguem como 500. Páginas do App Router não podem responder 503 (só 404, redirect ou 500); com o banco fora, elas respondem 500.

| Cenário (build local) | sitemap | news | rss | robots | /categoria | /noticias |
| --- | --- | --- | --- | --- | --- | --- |
| Erro de aplicação (coluna renomeada) | 200¹ | 500 | 500 | 200 | 500 | 500 |
| Banco parado | 503 | 503 | 503 | 200 | 500 | 500 |
| Banco de volta | 200 | 200 | 200 | 200 | 200 | 200 |

¹ O sitemap não lê a coluna renomeada.

- **Previews protegidos**: qualquer host fora de `futuroagora.tech`, `www.futuroagora.tech` e loopback recebe `X-Robots-Tag: noindex, nofollow` (regra `missing` de host no `next.config.mjs`; a porta é ignorada e a regex é ancorada). Verificado: `*.vercel.app` e `evil.futuroagora.tech.attacker.com` recebem noindex; o domínio oficial não.

## 7. Validação

| Verificação | Resultado |
| --- | --- |
| `npx tsc --noEmit` | OK |
| `npm test` (segurança, categorias, auditoria, datas, erros de banco, classificador) | 34/34 |
| `npm run build` | OK |
| `npm run test:admin` (banco `admin_e2e` novo) | 11/11 etapas OK |
| `npm run test:dates` (banco `dates_e2e`) | 4/4 etapas OK |
| `npm run seo:categories` (banco `seo_e2e`) | OK |
| `seo:audit` (36 matérias sintéticas) | 81 URLs, 1 erro e 41 avisos, todos defeitos sintéticos propositais da semente. `/noticias?page=abc` agora é 404. |

## 8. Riscos restantes

- 65 matérias seguem sem data de publicação. Ficam fora do News Sitemap e sem `datePublished`, o que limita Google News/Discover para o acervo. Só evidência externa resolve.
- A matéria provável só deve ser gravada com sua aprovação e, de preferência, com evidência externa.
- O SQL `20261222_article_date_audit.sql` precisa ser aplicado em produção antes de usar a seção de datas ou o script. A aplicação depende da sua autorização.
- Páginas HTML continuam 500 (não 503) com o banco fora: é limitação do App Router.
- A confirmação de despublicar ou trocar o slug depende de JavaScript para o diálogo. Sem ele, o servidor recusa a alteração e mostra a mensagem.

## 9. Correções pós-revisão (antes da Fase 4)

1. **Validação conjunta no script.** Publicação e atualização do mesmo artigo agora são decididas juntas, em três passos:
   - a publicação é validada contra a atualização já gravada;
   - a atualização é validada contra a publicação que efetivamente resultará;
   - o par final é conferido de novo.

   Uma atualização que dependa de publicação rejeitada (futura, provável, rascunho, inconsistente) é recusada com o motivo "depende da publicação rejeitada".
2. **Reversão vinculada ao banco de origem.**
   - O hash do plano e o arquivo de reversão incluem a identidade do banco (`system_identifier` do cluster quando legível, nome do banco e, no Neon, tenant e timeline).
   - O arquivo tem formato versionado e checksum SHA-256 de todo o conteúdo.
   - A reversão recusa arquivo alterado, de formato desconhecido ou de outro banco. Só reverte itens com registro de auditoria do próprio plano (marcado com o prefixo do hash).
3. **Previews.**
   - A regra `noindex, nofollow` para hosts não oficiais passou a ser a última do `next.config.mjs`.
   - A regra da pesquisa (`noindex, follow`) só vale no domínio oficial. Antes, ela sobrescrevia o `nofollow` em previews.
   - O teste `npm run seo:preview` confere 23 rotas × 3 hosts de preview: cada resposta tem exatamente um `X-Robots-Tag: noindex, nofollow`.
4. **Retenção da auditoria.** `ArticleDateAudit` deixou de ser apagada em cascata:
   - excluir o artigo põe `articleId` em `NULL` e preserva `articleSlug`;
   - a tabela é somente inserção (UPDATE e TRUNCATE recusados por gatilho);
   - DELETE só é aceito para registros com mais de 5 anos.

   Política proposta:
   - manter por no mínimo 5 anos;
   - expurgo manual e explícito pelo dono do banco;
   - nenhuma informação pessoal no campo de evidência.

   O SQL continua não aplicado em produção.
5. **Testes novos:**
   - `tests/editorial-dates-recover.e2e.mjs`: 6 etapas, com 13 cenários de plano;
   - `tests/preview-noindex.e2e.mjs`;
   - `tests/next-config.test.mjs`;
   - o e2e do painel confere `articleSlug` na auditoria.
