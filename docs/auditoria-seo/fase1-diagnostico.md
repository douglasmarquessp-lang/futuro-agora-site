# Fase 1: indexação e diagnóstico SEO

Referência: `main` no commit `98cece3`, confirmado em 21/12/2026 antes da criação da branch `melhorias/indexacao-seo`. Esta fase não altera código de produção. Ela acrescenta o verificador, os dados sintéticos, as consultas de leitura e este relatório.

## Ambiente e segurança

- Build local (`npm run build`, que executa `prisma generate && next build --webpack`, sem `prisma db push`) servido em `127.0.0.1`.
- PostgreSQL 16 descartável no loopback. A tabela `Article` foi criada a partir do `schema.prisma`, e os cinco SQLs versionados foram aplicados em ordem.
- 35 matérias sintéticas com prefixo `seo-audit-` (`npm run seo:seed`), cada uma representando um caso a detectar.
- O banco de produção e o domínio `www.futuroagora.tech` não foram acessados. O verificador recusa hosts fora do loopback. Com `--allow-remote`, ele não requisita `/artigo/*`, porque cada GET incrementa `views` (`recordArticleView`). A verificação vale para cada salto de redirect e reconhece variações como `/Artigo/` e `/%61rtigo/`.

## Verificador automatizado

| Arquivo | Função |
| --- | --- |
| `tests/seo-audit-lib.mjs` | Funções puras: leitura de HTML, metadados, JSON-LD, sitemaps, RSS e validação estrutural de XML. |
| `tests/seo-audit.mjs` | Rastreador. Parte de `robots.txt`, dos sitemaps, do RSS e de sondas de casos-limite. Segue links internos, canonicals e breadcrumbs. Não segue redirects automaticamente: registra cada salto, classifica 301/308 como permanentes e 302/303/307 como temporários, aplica tempo-limite (padrão 15 s, `--timeout`) e registra falhas de conexão sem interromper a auditoria. |
| `tests/seo-audit.test.mjs` | Testes do verificador em um servidor HTTP falso (feeds 503, Content-Type errado, link quebrado, soft 404, redirect 301, canonical divergente, URL não indexável no sitemap). Incluído no `npm test`. |
| `tests/fixtures/seo-seed.mjs` e `disposable-db.mjs` | Cria e remove os dados sintéticos. Exige `DATABASE_URL` em loopback, nome de banco descartável (`seo_e2e`, `teste`…), `SEO_SEED_CONFIRM=banco-descartavel`, ausência de configuração do Neon e banco sem matérias reais. |
| `docs/auditoria-seo/consultas-somente-leitura.sql` | Consultas para o administrador rodar em conexão de leitura (categorias, datas ausentes, completude editorial, duplicidades, redirects). |

Verificações por URL: status HTTP, cadeia e tipo de redirect, `X-Robots-Tag` e meta robots, título (ausente, múltiplo, curto, longo), meta description, canonical (ausente, múltiplo, apontando para outra URL), `og:url` versus canonical, Twitter Card, quantidade de H1, JSON-LD inválido, `NewsArticle` (headline, author, publisher, datePublished, image), `BreadcrumbList`, `max-image-preview`, imagens sem `alt` e soft 404 em listagens. Verificações globais: títulos, descrições e canonicals duplicados, links internos quebrados ou que passam por redirect, URLs do sitemap que não são 200, indexáveis e autocanônicas, URLs bloqueadas no `robots.txt`, janela de 48 horas do News Sitemap, resumos vazios e itens sem `pubDate` no RSS, Content-Type e estrutura XML dos feeds.

```sh
export DATABASE_URL=postgresql://postgres@127.0.0.1:55432/seo_e2e   # banco descartável
export SEO_SEED_CONFIRM=banco-descartavel
npm run build && npm run seo:seed
npx next start --hostname 127.0.0.1 --port 3100 &
npm run seo:audit -- --origin http://127.0.0.1:3100 --out ./auditoria \
  --probe /artigo/seo-audit-rascunho --probe /artigo/seo-audit-slug-antigo \
  --probe '/?cat=Tecnologia&page=99' --probe '/?cat=Games'
npm run seo:seed -- --clean
```

A saída tem `seo-audit.json` (completo) e `seo-audit.md` (resumo e inventário). O resultado desta rodada está em [inventario-sintetico.md](inventario-sintetico.md): 176 URLs, 1 erro, 252 avisos e 67 informativos. A maior parte dos avisos vem de dois problemas estruturais descritos abaixo.

## Situação atual por componente

| Componente | Situação verificada |
| --- | --- |
| `robots.txt` | 200, `Allow: /` e os dois sitemaps. Admin e pesquisa ficam rastreáveis para que o `noindex` seja lido. Correto. |
| `sitemap.xml` | 200, `application/xml`, XML válido. Nove páginas institucionais e todos os artigos publicados. Rascunhos ausentes. `lastmod` só aparece com data confirmada (edição editorial ou publicação). Nenhuma URL não indexável ou redirecionada. Não inclui categorias. |
| `news-sitemap.xml` | 200, janela de 48 horas respeitada (o artigo de 72 horas e o artigo sem data ficaram de fora), idioma `pt`, título escapado. |
| `rss.xml` | 200, `application/rss+xml`, RSS 2.0 válido. Artigo sem data confirmada sai sem `pubDate`, como previsto. Resumo vazio vira `<description></description>`, sem sinalização. |
| Feeds com banco indisponível | Os três respondem 503 com `Retry-After: 60` e `no-store`. `robots.txt` continua 200. Páginas HTML que consultam o banco (`/noticias`, `/artigo/*`, `/?cat=`) respondem **500**. |
| Artigos | Canonical próprio, `NewsArticle` e `BreadcrumbList` válidos, Open Graph `article`, Twitter `summary_large_image` só com capa, `datePublished` e `dateModified` só com datas confirmadas. `views` não é usado como data. Rascunho responde 404 e fica fora de sitemap, News Sitemap e RSS. Slug antigo responde **308** para o novo. Barra final responde 308. Parâmetros como `utm_source` mantêm o canonical limpo. |
| Paginação de `/noticias` | Canonical próprio por página, `page=9999` responde 404, `page=abc` cai na página 1 com canonical para `/noticias`. |
| Pesquisa e admin | `noindex` por meta e por `X-Robots-Tag`. |
| Erros | Slug inexistente, rota inexistente e `/categoria/tecnologia` respondem 404. |

## Problemas encontrados

### Prioridade alta (Fase 2)

1. **Categorias não têm URL própria indexável.** Todas as variantes de `/?cat=` respondem 200 com o título, a descrição e o canonical da home (`https://www.futuroagora.tech/`). Na rodada, 113 URLs distintas foram canonicalizadas para a home. O Google tende a ignorar essas páginas e o portal não ganha páginas de categoria no índice.
2. **Filtro por substring.** `/?cat=` usa `contains` sem diferenciar maiúsculas. `?cat=IA` retornou 32 matérias, porque "tecnolog**ia**", "ciênc**ia**" e "inteligênc**ia**" contêm "ia". `?cat=Ciência` também inclui "Ciência e Espaço".
3. **Armadilha de rastreamento e soft 404.** `?cat=Tecnologia&page=99` responde 200 vazio e mostra o link "← Anterior" para a página 98, que repete o padrão até a página 3: 99 páginas vazias com HTTP 200 a partir de uma única URL. Categoria inexistente (`?cat=Categoria Inexistente`), vazia (`?cat=Games`, só com rascunho) ou em branco (`?cat=`) também responde 200.
4. **Categorias em texto livre.** O painel aceita qualquer grafia. O banco sintético já mostra `Tecnologia` e `tecnologia ` como categorias distintas. A [consulta 2](consultas-somente-leitura.sql) identifica essas variações no banco real.
5. **Breadcrumb aponta para URL canonicalizada.** O item de categoria do `BreadcrumbList` e o breadcrumb visível apontam para `/?cat=...`, que declara a home como canônica.
6. **Navegação e rodapé** ligam para `/?cat=Inteligência Artificial`, `/?cat=Ciência` e outras variantes. Esses links precisam passar a apontar para as URLs permanentes.

### Prioridade média (Fases 3 a 5)

7. **Descrição ausente.** Quando `metaDescription` e `excerpt` estão vazios, a matéria sai sem meta description e com `<description>` vazia no RSS. O painel exige resumo em novos cadastros. O caso só deve existir no acervo antigo, e a consulta 4 lista os afetados.
8. **Artigos sem capa** (32 na rodada sintética) não têm `image` no `NewsArticle`, saem com `summary` no Twitter e `max-image-preview:standard`. Isso limita o Discover. O código não mede as dimensões das capas.
9. **`alt` genérico gerado automaticamente.** `formatArticleContent` insere "Ilustração representativa do artigo: …" em imagens do corpo sem `alt`. Por isso o verificador não acusa `imagem-sem-alt` na página pública. A falta real de descrição precisa ser verificada no painel (Fase 4).
10. **Títulos.** Títulos de matéria com o sufixo " — FuturoAgora.tech" passam de 70 caracteres com facilidade (75 e 78 na rodada). Títulos duplicados entre matérias não são sinalizados no painel.
11. **Páginas HTML respondem 500 quando o banco falha.** Para indisponibilidade temporária, 503 com `Retry-After` é o sinal adequado aos robôs. Os feeds já fazem isso. As páginas não estão no escopo pedido. Posso incluir na Fase 5 se você aprovar.
12. **Listagens exibem `createdAt`** como data, e não a data de publicação confirmada. É visual e não afeta os metadados.

### Pontos de atenção editorial (sem alteração proposta nesta fase)

- O `layout.tsx` mostra três manchetes fixas no letreiro quando o banco não retorna artigos (por exemplo "Microsoft lança 3 modelos próprios de IA contra OpenAI"). São textos jornalísticos sem fonte nem data. Recomendo trocar por um texto neutro. Fica para sua decisão.
- O rodapé mostra o selo "GOOGLE NEWS" e o topo mostra "🔴 AO VIVO". Vale confirmar se o portal está aprovado no Google News Publisher Center antes de manter o selo.

## O que não foi possível verificar

- **Dados reais de produção:** categorias, artigos sem data e completude editorial. O domínio não está liberado na rede deste ambiente, e o banco de produção está fora do escopo. As consultas de leitura cobrem esse levantamento.
- **Redirects de domínio** (`http` para `https`, domínio sem `www` para `www`): ficam na configuração da Vercel, não no repositório.
- **Lighthouse:** fica para a Fase 6, com um preview adequado.

## Proposta para a Fase 2 (aguardando aprovação)

- Mapa estável de categorias em código (`slug`, nome exibido, título, descrição, H1 e aliases), sem atualizar os registros existentes. Slugs sugeridos a partir da navegação atual: `inteligencia-artificial`, `tecnologia`, `ciencia` ("Ciência e Espaço"), `inovacao`, `games` e `brasil`. Os aliases (por exemplo `IA`, `tecnologia `, `Ciência e Espaço`) serão definidos pelo resultado da consulta 2 no banco real.
- `/categoria/[slug]` e `/categoria/[slug]?page=N` com canonical próprio, filtro por igualdade sobre os aliases, 404 para slug desconhecido e página fora do intervalo.
- `/?cat=X&page=N` com redirect 308 para `/categoria/slug?page=N`. Categoria desconhecida redireciona para a home ou responde 404, conforme sua preferência.
- Navegação, rodapé, breadcrumb visível e `BreadcrumbList` apontando para as novas URLs. Categorias com matérias publicadas entram no sitemap.
