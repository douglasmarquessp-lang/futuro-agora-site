// Fase 4: metadados editoriais em um build local com dados sintéticos (npm run seo:seed).
//   SEO_ORIGIN=http://127.0.0.1:3100 node tests/seo-editorial.e2e.mjs
import assert from 'node:assert/strict';
import { parseHtml, robotsDirectives } from './seo-audit-lib.mjs';

const origin = process.env.SEO_ORIGIN ?? 'http://127.0.0.1:3100';
assert.ok(['127.0.0.1', 'localhost'].includes(new URL(origin).hostname), 'Use um build local.');
const site = 'https://www.futuroagora.tech';

async function get(path) {
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(15_000) });
  const body = await response.text();
  return { status: response.status, location: response.headers.get('location'), body, page: parseHtml(body) };
}
const newsArticle = (page) => page.jsonLd.map(({ data }) => data).find((data) => data?.['@type'] === 'NewsArticle');

// max-image-preview:large em todas as páginas públicas indexáveis; noindex continua noindex.
for (const path of ['/', '/noticias', '/categoria/tecnologia', '/artigo/seo-audit-completo', '/artigo/seo-audit-resumo-vazio', '/sobre-nos', '/contato']) {
  const { status, page } = await get(path);
  assert.equal(status, 200, path);
  const directives = robotsDirectives(page.robots);
  assert.ok(directives.has('max-image-preview:large') && directives.has('index'), `${path}: ${page.robots}`);
}
for (const path of ['/pesquisa?q=ia', '/categoria/games', '/admin']) {
  const directives = robotsDirectives((await get(path)).page.robots);
  assert.ok(directives.has('noindex') && !directives.has('index'), path);
}
console.log('OK max-image-preview:large nas páginas indexáveis, noindex preservado');

// NewsArticle, Person, Organization.
const complete = await get('/artigo/seo-audit-completo');
const article = newsArticle(complete.page);
assert.equal(article.url, `${site}/artigo/seo-audit-completo`);
assert.equal(article.articleSection, 'Inteligência Artificial');
assert.equal(article.isAccessibleForFree, true);
assert.deepEqual(article.keywords, ['IA', 'Teste']);
assert.equal(article.image[0]['@type'], 'ImageObject');
assert.equal(article.image[0].creditText, 'Acervo sintético');
assert.equal(article.author['@type'], 'Person');
assert.equal(article.author.url, `${site}/sobre-nos#douglas-marques`);
assert.deepEqual([article.publisher.logo.width, article.publisher.logo.height], [512, 512]);
assert.equal(complete.page.twitter['twitter:card'], 'summary_large_image');
const person = (await get('/sobre-nos')).page.jsonLd.map(({ data }) => data).find((data) => data?.['@type'] === 'Person');
assert.equal(person['@id'], `${site}/sobre-nos#douglas-marques`);
assert.equal(person.worksFor['@id'], `${site}/#organization`);
const home = await get('/');
const organization = home.page.jsonLd.map(({ data }) => data).find((data) => data?.['@type'] === 'Organization');
assert.equal(organization.logo.width, 512);
console.log('OK NewsArticle, Person e Organization completos, sem campos inventados');

// Resumo vazio: reserva com texto do próprio autor; sem texto suficiente, nada é inventado.
const withSeo = await get('/artigo/seo-audit-resumo-vazio-com-seo');
assert.equal(withSeo.page.descriptions[0], 'Descrição sintética de busca escrita pelo autor, usada como resumo de reserva no RSS.');
assert.doesNotMatch(withSeo.body, /class="article-excerpt"/, 'bloco de resumo vazio não é exibido');
const onlyText = await get('/artigo/seo-audit-resumo-vazio-so-texto');
assert.match(onlyText.page.descriptions[0], /^Texto sintético usado apenas.*…$/);
assert.ok(onlyText.page.descriptions[0].length <= 160);
assert.equal(newsArticle(onlyText.page).description, onlyText.page.descriptions[0]);
const empty = await get('/artigo/seo-audit-resumo-vazio');
assert.equal(empty.page.descriptions[0] ?? '', '');
assert.equal(newsArticle(empty.page).description, undefined);
const rss = (await get('/rss.xml')).body;
const item = (slug) => new RegExp(`<item>(?:(?!</item>)[\\s\\S])*?/artigo/${slug}</link>[\\s\\S]*?</item>`).exec(rss)?.[0] ?? '';
assert.match(item('seo-audit-resumo-vazio-com-seo'), /<description>Descrição sintética de busca escrita pelo autor/);
assert.match(item('seo-audit-resumo-vazio-so-texto'), /<description>Texto sintético usado apenas/);
assert.match(item('seo-audit-completo'), /<category>Inteligência Artificial<\/category>/);
assert.match(item('seo-audit-completo'), /<media:content url="https:\/\/www\.futuroagora\.tech\/android-chrome-512x512\.png" medium="image" \/>/);
assert.doesNotMatch(rss, /<category>[^<]*(?:🤖|💻|🌌| <\/category>)/u, 'categorias do RSS sem emoji nem espaço final');
console.log('OK resumo de reserva a partir da descrição SEO ou do primeiro parágrafo, sem invenção');

// Capa gravada com &amp;.
const amp = await get('/artigo/seo-audit-capa-amp');
assert.equal(amp.page.og['og:image'], `${site}/android-chrome-512x512.png?q=80&w=800`);
assert.equal(newsArticle(amp.page).image[0].url, `${site}/android-chrome-512x512.png?q=80&w=800`);
assert.doesNotMatch(amp.body, /(?:src|content)="[^"]*&amp;amp;/, 'nenhuma URL com &amp; duplicado');
console.log('OK URL de capa com &amp; normalizada na página, no Open Graph e no JSON-LD');

// Transparência: sem selo do Google News e sem manchetes de reserva fictícias.
assert.doesNotMatch(home.body, /GOOGLE NEWS/i);
for (const fake of ['Google I/O 2026', 'Microsoft lança 3 modelos', 'R$ 23 bilhões']) assert.ok(!home.body.includes(fake), fake);
// A home não pagina.
assert.equal((await get('/?page=2')).location.replace(/^https?:\/\/[^/]+/, ''), '/noticias?page=2');
assert.equal((await get('/?page=1')).location.replace(/^https?:\/\/[^/]+/, ''), '/');
console.log('OK sem selo do Google News, sem manchetes fictícias e /?page redirecionado');
