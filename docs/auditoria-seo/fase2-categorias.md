# Fase 2: categorias e canonicals

## Inventário real (somente leitura)

Em 21/12/2026, consultas `SELECT` na branch `main` do Neon (produção) retornaram 69 matérias, todas publicadas, em 11 grafias de categoria. Nenhum registro foi alterado.

| Grafia no banco | Publicadas | Categoria permanente |
| --- | ---: | --- |
| `🤖Inteligência Artificial` | 19 | `/categoria/inteligencia-artificial` |
| `Inteligência Artificial` | 1 | `/categoria/inteligencia-artificial` |
| `💻Tecnologia ` | 12 | `/categoria/tecnologia` |
| `💻 Tecnologia ` | 1 | `/categoria/tecnologia` |
| `🌌Ciência e Espaço ` | 12 | `/categoria/ciencia-e-espaco` |
| `🌌Ciência e Espaço` | 1 | `/categoria/ciencia-e-espaco` |
| `Ciência` | 1 | `/categoria/ciencia-e-espaco` (decisão editorial, ver riscos) |
| `🎮Games` | 9 | `/categoria/games` |
| `💡Inovação ` | 7 | `/categoria/inovacao` |
| `🇧🇷Brasil ` | 5 | `/categoria/brasil` |
| `🇧🇷Brasil` | 1 | `/categoria/brasil` |

O mesmo levantamento encontrou 66 matérias publicadas sem data de publicação confirmada e 6 com resumo vazio. Esses itens ficam para as Fases 3 e 4.

## O que mudou

| Área | Alteração |
| --- | --- |
| `src/lib/categories.ts` | Lista permanente com slug, nome, emoji, descrição e grafias adicionais. A normalização remove emoji, acentos, pontuação e espaços extras, e a correspondência é exata. Não há filtro por trecho. |
| `src/lib/category-data.ts` | Lê as grafias das matérias públicas com `groupBy`, com cache marcado pela tag das listagens, e filtra por `category IN (...)` com os valores exatos do banco. |
| `/categoria/[slug]` | Título, descrição, H1, canonical, Open Graph, `BreadcrumbList` e `CollectionPage` próprios. A página N tem canonical `?page=N`, título e descrição próprios. `?page=1` faz 308 para a URL limpa. Slug com maiúsculas faz 308 para o slug minúsculo. Slug desconhecido, página inválida ou fora do intervalo respondem 404. Categoria sem matérias públicas responde 200 com `noindex, follow` e fica fora do sitemap. |
| `/?cat=` | Grafia reconhecida faz 308 para `/categoria/slug`, preservando `page`. `?cat=` vazio faz 308 para `/`. Grafia desconhecida (por exemplo `IA`) responde 404. O redirect não depende do banco. |
| Menu, faixa móvel e rodapé | Gerados a partir da lista permanente, com os mesmos rótulos e emojis. |
| Artigos | O breadcrumb visível e o `BreadcrumbList` apontam para a categoria permanente. Categoria fora da lista aponta para `/noticias`. O rótulo de categoria do artigo continua igual. |
| Sitemap | Inclui as categorias com pelo menos uma matéria pública, sem `lastmod`, para não inventar datas. Os demais itens não mudaram. |
| Painel | Campo de categoria virou seleção com as seis categorias, gravadas no formato predominante do acervo (`💻Tecnologia`). Ao editar uma matéria antiga, a grafia gravada aparece como opção "Manter a grafia atual" e é preservada byte a byte. Assim, salvar sem trocar a categoria não altera o registro nem dispara o trigger de edição editorial. O servidor recusa categorias fora da lista, exceto a grafia já gravada na própria matéria. |
| `tsconfig.json` | `allowImportingTsExtensions`, para que `admin-article-form.ts` continue importável diretamente pelos testes do Node. |

## Correções da revisão da Fase 1

1. 301 e 308 são permanentes, e 302, 303 e 307 são temporários (`redirect-temporario`). Outros códigos 3xx geram `redirect-invalido`.
2. Em modo remoto, cada destino de redirect é verificado antes da requisição. O verificador reconhece `/Artigo/`, `/%61rtigo/` e `//artigo/`. Um teste confirma, pelo log do servidor falso, que nenhuma URL de artigo é requisitada.
3. Tempo-limite configurável (`--timeout`, padrão 15 s), limite de 5 redirects, registro de `erro-de-conexao` e `link-sem-resposta` sem interromper a auditoria. Há testes para tempo esgotado, laço de redirects e conexão recusada.
4. O script de dados sintéticos exige loopback, nome de banco descartável, `SEO_SEED_CONFIRM=banco-descartavel`, ausência de configuração do Neon e banco sem matérias reais. Testado contra URLs do Neon, nomes de produção e um banco com uma matéria real.

## Resultados

Mesmos 36 artigos sintéticos, com as grafias reais de produção, auditados no build da `main` (antes) e no build da branch (depois). Inventários completos: [antes](fase2-inventario-antes.md) e [depois](fase2-inventario-depois.md).

| Indicador | Antes | Depois |
| --- | ---: | ---: |
| URLs descobertas | 187 | 83 |
| Respostas 200 / 308 / 404 | 176 / 1 / 10 | 66 / 8 / 9 |
| Páginas 200 indexáveis e autocanônicas | 45 | 51 |
| URLs no sitemap | 44 | 49 (+5 categorias) |
| `canonical-para-outra-url` | 119 | 2 |
| `soft-404` | 99 | 0 |
| Erros | 1 | 1 (resumo vazio, Fase 3/4) |

Os dois canonicals restantes são intencionais (`/?page=2` → `/` e `/noticias?page=abc` → `/noticias`). O número de URLs caiu porque a armadilha de páginas vazias e as variantes de `?cat=` deixaram de existir.

| Teste | Resultado |
| --- | --- |
| `tsc --noEmit` | Aprovado |
| `npm test` | 20/20 (segurança, categorias e verificador) |
| `npm run build` | Aprovado, sem `prisma db push` |
| `npm run test:admin` em banco novo | 9/9 etapas, incluindo categorias, redirects 308, 404, canonical, breadcrumbs, sitemap e preservação da grafia `Ciência` ao editar uma matéria antiga |
| `npm run seo:categories` | Aprovado: canonical, título, descrição e breadcrumb por página, as 28 matérias de três grafias listadas em duas páginas, página 3 com 404, categoria vazia com `noindex`, redirect com `page`, categoria antiga, slug antigo e rascunho |
| Banco indisponível | Sitemap, News Sitemap e RSS 503; `robots.txt` 200; `/?cat=` continua 308 |

## Riscos restantes

- **`Ciência` em Ciência e Espaço.** O menu antigo já agrupava as duas (`/?cat=Ciência`). Se a matéria for de outra área, basta escolher a categoria correta no painel.
- **Grafias novas fora da lista** só podem surgir por escrita direta no banco. Matérias nessa situação continuam publicadas, com breadcrumb para `/noticias`, e não aparecem em nenhuma categoria.
- **Cache de dados.** As grafias ficam em cache por até 60 segundos. Salvar no painel invalida o cache imediatamente.
- **Erro 500 com o banco fora do ar.** Páginas HTML, inclusive `/categoria/*`, continuam respondendo 500 quando o banco falha, como antes.
- **Cache compartilhado nos testes locais.** Builds locais que alternam bancos compartilham `.next/cache`. Limpe `.next/cache/fetch-cache` entre suítes com bancos diferentes. Isso não afeta a Vercel.
- **Lighthouse e Search Console** continuam pendentes de um preview.

## Como reproduzir

```sh
export DATABASE_URL=postgresql://postgres@127.0.0.1:55432/seo_e2e SEO_SEED_CONFIRM=banco-descartavel
npm run build && npm run seo:seed
npx next start --hostname 127.0.0.1 --port 3100 &
npm run seo:audit -- --origin http://127.0.0.1:3100 --out ./auditoria
SEO_ORIGIN=http://127.0.0.1:3100 npm run seo:categories
```
