# Fase 4 — Google News, Discover e qualidade editorial

Branch `melhorias/indexacao-seo`, PR #4 em rascunho. Nenhuma escrita no Neon de produção, nenhum artigo real alterado, nenhuma migração, merge, deploy ou mudança de DNS. A produção foi lida somente com `SELECT`.

Relatório individual dos 69 artigos: [`fase4-pendencias-editoriais.md`](fase4-pendencias-editoriais.md), gerado por `npm run editorial:report` a partir de [`fase4-producao-editorial.json`](fase4-producao-editorial.json).

## 1. Correções da revisão da Fase 3

| Pedido | O que foi feito | Teste |
| --- | --- | --- |
| Validar publicação e atualização em conjunto | O plano é avaliado por artigo: uma atualização que depende de publicação rejeitada é rejeitada ("depende da publicação rejeitada"); uma publicação posterior à atualização já gravada é rejeitada; o par final é checado antes de gravar. | `test:dates` com 13 cenários (4 aplicados, 9 rejeitados com motivo) |
| Vincular a reversão ao banco de origem | O arquivo de reversão grava a identidade do banco (nome, ids do Neon ou do servidor, `system_identifier`), formato versionado e soma SHA-256. A reversão recusa arquivo adulterado, de outro formato, de outro banco ou com entradas sem auditoria do mesmo plano; é idempotente. | `test:dates` |
| Preview sempre `noindex, nofollow` | A regra de preview é a última do `next.config.mjs` e vale para todo host fora da lista oficial, inclusive `/pesquisa`. A regra `noindex, follow` da pesquisa só vale nos hosts oficiais, então não há dois cabeçalhos. | `seo:preview`: 23 rotas × 3 hosts de preview com exatamente um `X-Robots-Tag: noindex, nofollow` |
| Exclusão em cascata da auditoria | `ArticleDateAudit.articleId` passa a `ON DELETE SET NULL` e o slug é copiado em `articleSlug`, então a trilha sobrevive à exclusão do artigo. Gatilho torna a tabela somente inserção: UPDATE só para anular o vínculo, DELETE só após 5 anos, TRUNCATE proibido. | `test:dates` (estágio de retenção) e `test:admin` |

Política de retenção proposta: registros de datas editoriais ficam no mínimo 5 anos, prazo superior ao prescricional de reparação civil (3 anos, art. 206, §3º, V, do Código Civil) e compatível com o direito de resposta. O expurgo após 5 anos exige DELETE explícito feito por pessoa autorizada; não há expurgo automático. **O SQL (`prisma/sql/20261222_article_date_audit.sql`) não foi aplicado em produção**, como determinado.

## 2. Mudanças técnicas da Fase 4

- **Resumos vazios (6 artigos)**: sem inventar texto, o site usa, nesta ordem, o resumo, a descrição SEO (até 300 caracteres) ou o primeiro parágrafo do próprio artigo (`src/lib/article-summary.ts`). Vale para RSS, `og:description`, `twitter:description` e `NewsArticle.description`. O parágrafo de resumo vazio deixou de ser renderizado.
- **`max-image-preview:large`** em todas as páginas públicas indexáveis (`INDEXABLE_ROBOTS`), com `max-snippet:-1` e `max-video-preview:-1`. Páginas `noindex` continuam como estavam.
- **NewsArticle**: `url`, `articleSection`, `keywords` (tags do painel), `isAccessibleForFree`, imagem como `ImageObject` com legenda e crédito quando cadastrados, `description` omitida quando vazia, logo do publisher com dimensões.
- **Person e Organization**: autor declarado como `Person` com página e perfil (`src/lib/authors.ts`); sem byline, o autor é a organização. A página Sobre nós publica o `Person` com a biografia já existente. Organization com logo 512×512.
- **RSS**: resumo de reserva, categoria normalizada e `media:content` com a capa.
- **Capas com `&amp;` na URL** (2 artigos) são normalizadas na leitura; o cadastro não foi alterado.
- **`/?page=N`** redireciona (308) para `/noticias?page=N`, eliminando a canônica divergente.
- **Selo "GOOGLE NEWS" removido do rodapé**: não há comprovação de inclusão ou parceria com o Google News. Também foram removidas as manchetes fictícias de reserva do letreiro ("Google I/O 2026…", "R$ 23 bilhões…"), que apareciam quando o banco não respondia e não correspondiam a matérias publicadas.
- **News Sitemap revisado, sem mudanças**: só lista artigos com data de publicação confirmada nas últimas 48 h, com `news:publication_date` real; artigos de data desconhecida ficam de fora, como deve ser.

## 3. Comparativo do verificador de SEO (mesma semente de 39 artigos)

| Indicador | Fase 3 | Fase 4 |
| --- | ---: | ---: |
| URLs verificadas | 84 | 84 |
| Erros | 2 | 1 |
| Avisos | 47 | 44 |
| Informativos | 72 | 36 |
| `sem-max-image-preview-large` | 35 | 0 |
| `canonical-para-outra-url` | 1 | 0 |
| `urls-canonicalizadas` | 1 | 0 |
| `rss-resumo-vazio` | 3 | 1 |
| `descricao-ausente` | 2 | 1 |

Permanecem por decisão: `newsarticle-sem-imagem` e `twitter-card-sem-imagem-grande` (35, artigos sintéticos sem capa), `newsarticle-sem-datepublished` e `rss-sem-pubdate` (data desconhecida não é inventada), e um artigo cujo texto ("Oi.") não permite gerar descrição.

## 4. Pendências institucionais (aguardam aprovação, nada foi alterado)

| Página | Achado | Proposta |
| --- | --- | --- |
| Sobre nós | "Todo conteúdo publicado em nosso portal é verificado" — 50 de 69 artigos não citam nenhuma fonte com link. | Ajustar a frase ao processo real ou publicar a política editorial abaixo e cumpri-la. |
| Sobre nós | Biografia "jornalista de tecnologia e editor". | Confirmar com o autor; a biografia é usada no `Person`. |
| Anuncie aqui | "audiência mais qualificada do Brasil" e composição de público sem dados. | Remover o superlativo ou citar a fonte dos números. |
| Anuncie aqui | "Recomendação editorial em texto" na newsletter. | Identificar conteúdo patrocinado como publicidade (CONAR e diretrizes do Google News). |
| Rodapé | Selo "LGPD" pode sugerir certificação. | Trocar por link "Privacidade e LGPD". |
| Organization | `sameAs` inclui o perfil pessoal no X. | Manter só perfis da marca; o perfil pessoal já está no `Person`. |
| Conteúdo | O site gera alt genérico "Ilustração representativa do artigo: …" para imagens sem alt. | Substituir por alt descritivo cadastrado por imagem. |
| Inexistentes | Não há política de correções, política editorial nem aviso de uso de IA. | Rascunhos abaixo. |

### 4.1 Rascunho — Política de correções

> O FuturoAgora.tech corrige erros factuais assim que são confirmados. Correções que mudam o sentido da notícia são informadas no fim do texto com a data da correção e a descrição do que foi alterado. Atualizações com informações novas recebem a data de atualização. Erros de digitação são corrigidos sem nota. Para solicitar uma correção, escreva para o endereço da página Contato informando o link e o trecho.

### 4.2 Rascunho — Política editorial e uso de IA

> As notícias do FuturoAgora.tech são assinadas pelo autor responsável e citam as fontes primárias consultadas, com link sempre que disponíveis. Conteúdo patrocinado é identificado como publicidade. Ferramentas de inteligência artificial podem ser usadas como apoio à pesquisa, tradução ou revisão; todo texto é revisado por uma pessoa antes da publicação. Imagens geradas por IA são identificadas como tal na legenda.

Os rascunhos só devem ser publicados se descreverem o processo real; ajuste o texto antes de aprovar.

## 5. Plano de correção do acervo (aguarda aprovação)

1. **Fontes (P1, 50 artigos)**: incluir links para as fontes primárias e uma seção "Fontes". Começar pelos de maior risco factual: decretos, demissões, valores e afirmações sobre empresas (`doj-defende-turbinas-a-gas`, `oracle-demite-funcionarios-por-ia`, `trump-assina-decreto-ia`, cluster GPT-5.6, `modelos-ia-openai-anthropic-escapam-testes-seguranca`).
2. **Resumos (P1, 6 artigos)**: aprovar os resumos extrativos da seção 2 do relatório. Gravação por script com dry-run, evidência e reversão, no mesmo modelo da Fase 3.
3. **Descrição SEO** do `bmw-m4-alto-desempenho` e redução das 20 descrições acima de 160 caracteres.
4. **Direitos de imagem**: confirmar a origem das 29 capas no Postimages e da capa da Rockstar; corrigir os 43 créditos "Unsplash / CC0"; cadastrar alt, crédito e legenda das capas; pedir as imagens do Unsplash em 1200 px ou mais (parâmetro `w`), o que pode ser feito no código sem alterar o banco se aprovado.
5. **Títulos**: título SEO para os 28 acima de 100 caracteres e revisão dos títulos sensacionalistas.
6. **Datas e atualizações**: artigos com datas relativas ou eventos já ocorridos (`brasil-pode-votar-marco-legal…`, Elden Ring, GTA 6, Witcher 3) recebem atualização com nota e data; as 65 datas desconhecidas permanecem sem data.
7. **Temas repetidos**: interligar os grupos GPT-5.6, Swift, GTA 6, demissões e agentes da OpenAI.
8. **Institucional**: aprovar ou ajustar os itens da seção 4.

Nenhuma dessas ações foi executada.

## 6. Riscos e limites

- A descrição SEO usada como resumo técnico pode conter tom opinativo (ex.: Oracle); a correção definitiva é editorial.
- A remoção do selo Google News e das manchetes fictícias muda o visual do rodapé e do letreiro; o restante do layout está preservado.
- `max-image-preview:large` permite ao Google exibir as capas em tamanho grande: reforça a necessidade de confirmar os direitos de imagem (item 4 do plano).
- A tabela de auditoria e a data provável do BMW M4 continuam fora da produção, como determinado.
