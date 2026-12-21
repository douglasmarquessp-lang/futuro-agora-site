// Em hosts não oficiais (previews), toda resposta recebe exatamente um X-Robots-Tag: noindex, nofollow.
// No domínio oficial, só admin e pesquisa recebem o cabeçalho, com os valores próprios.
//   SEO_ORIGIN=http://127.0.0.1:3100 node tests/preview-noindex.e2e.mjs   (build com dados sintéticos)
import assert from 'node:assert/strict';
import { request } from 'node:http';

const origin = new URL(process.env.SEO_ORIGIN ?? 'http://127.0.0.1:3100');
assert.ok(['127.0.0.1', 'localhost'].includes(origin.hostname), 'Use um build local.');

function get(path, host) {
  return new Promise((resolve, reject) => {
    const req = request({ hostname: origin.hostname, port: origin.port, path, method: 'GET', headers: { host } }, (response) => {
      response.resume();
      const robots = [];
      for (let index = 0; index < response.rawHeaders.length; index += 2) {
        if (response.rawHeaders[index].toLowerCase() === 'x-robots-tag') robots.push(response.rawHeaders[index + 1]);
      }
      response.on('end', () => resolve({ status: response.statusCode, robots }));
    });
    req.setTimeout(15_000, () => req.destroy(new Error(`tempo esgotado em ${path}`)));
    req.on('error', reject);
    req.end();
  });
}

const paths = [
  '/', '/noticias', '/noticias?page=2', '/noticias?page=abc', '/categoria/tecnologia', '/categoria/tecnologia?page=1',
  '/artigo/seo-audit-completo', '/artigo/seo-audit-slug-antigo', '/artigo/inexistente', '/pesquisa', '/pesquisa?q=teste',
  '/admin', '/sobre-nos', '/contato', '/politica-de-privacidade', '/sitemap.xml', '/news-sitemap.xml', '/rss.xml',
  '/robots.txt', '/ads.txt', '/favicon-32x32.png', '/?cat=Tecnologia', '/nao-existe',
];
const previews = ['futuro-agora-site-git-melhorias.vercel.app', 'preview.futuroagora.tech', 'futuroagora.tech.exemplo.com'];

for (const host of previews) {
  for (const path of paths) {
    const { status, robots } = await get(path, host);
    assert.deepEqual(robots, ['noindex, nofollow'], `${host}${path} (HTTP ${status})`);
  }
}
console.log(`OK ${paths.length} rotas × ${previews.length} hosts de preview com um único noindex, nofollow`);

const official = { '/pesquisa': ['noindex, follow'], '/pesquisa?q=teste': ['noindex, follow'], '/admin': ['noindex, nofollow'] };
for (const host of ['www.futuroagora.tech', 'futuroagora.tech', `127.0.0.1:${origin.port}`]) {
  for (const path of paths) {
    const { status, robots } = await get(path, host);
    assert.deepEqual(robots, official[path] ?? [], `${host}${path} (HTTP ${status})`);
  }
}
console.log('OK domínio oficial e loopback sem noindex indevido; admin e pesquisa com os próprios valores');
