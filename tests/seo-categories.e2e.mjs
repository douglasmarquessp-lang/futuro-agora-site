// Verifica paginação, canonical e compatibilidade de categorias em um build local
// carregado com os dados sintéticos (npm run seo:seed).
//   SEO_ORIGIN=http://127.0.0.1:3100 node tests/seo-categories.e2e.mjs
import assert from 'node:assert/strict';
import { parseHtml } from './seo-audit-lib.mjs';

const origin = process.env.SEO_ORIGIN ?? 'http://127.0.0.1:3100';
assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(origin).hostname), 'Use um build local.');
const site = 'https://www.futuroagora.tech';

async function get(path) {
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(15_000) });
  const body = await response.text();
  return { status: response.status, location: response.headers.get('location'), page: parseHtml(body) };
}

const first = await get('/categoria/tecnologia');
const second = await get('/categoria/tecnologia?page=2');
assert.equal(first.status, 200);
assert.equal(second.status, 200);
assert.deepEqual(first.page.canonicals, [`${site}/categoria/tecnologia`]);
assert.deepEqual(second.page.canonicals, [`${site}/categoria/tecnologia?page=2`]);
assert.notEqual(first.page.titles[0], second.page.titles[0]);
assert.notEqual(first.page.descriptions[0], second.page.descriptions[0]);
assert.match(second.page.h1[0], /Página 2/);
assert.ok(first.page.anchors.includes('/categoria/tecnologia?page=2'), 'página 1 aponta para a 2');
assert.ok(second.page.anchors.includes('/categoria/tecnologia'), 'página 2 volta para a 1 sem ?page=1');
const crumbs = second.page.jsonLd.map(({ data }) => data).find((data) => data['@type'] === 'BreadcrumbList');
assert.equal(crumbs.itemListElement.at(-1).item, `${site}/categoria/tecnologia?page=2`);
console.log('OK canonical, título, descrição e breadcrumb próprios por página');

// 28 matérias públicas de tecnologia em três grafias: duas páginas de 24.
const listed = [...first.page.anchors, ...second.page.anchors].filter((href) => href.startsWith('/artigo/'));
for (const slug of ['seo-audit-resumo-curto', 'seo-audit-titulo-duplicado', 'seo-audit-paginacao-26']) {
  assert.ok(listed.includes(`/artigo/${slug}`), slug);
}
assert.equal(new Set(listed).size, 28);
assert.equal((await get('/categoria/tecnologia?page=3')).status, 404);
assert.equal((await get('/categoria/games')).page.robots, 'noindex, follow');
assert.equal((await get('/?cat=Tecnologia&page=2')).location.replace(/^https?:\/\/[^/]+/, ''), '/categoria/tecnologia?page=2');
assert.equal((await get('/categoria/TECNOLOGIA?page=2')).location.replace(/^https?:\/\/[^/]+/, ''), '/categoria/tecnologia?page=2');
assert.equal((await get('/categoria/tecnologia?page=02')).status, 404);
// ?page=1 responde 200 com canonical na URL limpa (redirect entraria em laço na Netlify).
{
  const pagina1 = await get('/noticias?page=1');
  assert.equal(pagina1.status, 200);
  assert.deepEqual(pagina1.page.canonicals.map((url) => new URL(url).pathname), ['/noticias']);
}
assert.equal((await get('/noticias?page=abc')).status, 404);
console.log('OK grafias equivalentes, intervalo de páginas, categoria vazia e redirect com paginação');

const legacy = await get('/artigo/seo-audit-categoria-legada');
assert.equal(legacy.status, 200);
const legacyCrumbs = legacy.page.jsonLd.map(({ data }) => data).find((data) => data['@type'] === 'BreadcrumbList');
assert.equal(legacyCrumbs.itemListElement[1].item, `${site}/noticias`);
const mapped = await get('/artigo/seo-audit-titulo-duplicado');
const mappedCrumbs = mapped.page.jsonLd.map(({ data }) => data).find((data) => data['@type'] === 'BreadcrumbList');
assert.equal(mappedCrumbs.itemListElement[1].item, `${site}/categoria/tecnologia`);
const old = await get('/artigo/seo-audit-slug-antigo');
assert.equal(old.status, 308);
assert.equal((await get('/artigo/seo-audit-rascunho')).status, 404);
console.log('OK compatibilidade com categorias antigas, slugs antigos e rascunhos');
