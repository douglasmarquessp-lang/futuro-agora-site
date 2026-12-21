import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { test } from 'node:test';
import {
  jsonLdTypes, parseHtml, parseRssItems, parseXmlLocs, robotsDirectives, toAuditUrl, xmlWellFormed,
} from './seo-audit-lib.mjs';
import { isArticlePath, redirectKind, runAudit } from './seo-audit.mjs';

const site = 'https://www.futuroagora.tech';

test('extrai metadados, JSON-LD e links de uma página', () => {
  const page = parseHtml(`<!DOCTYPE html><html><head><title>Título &amp; teste</title>
    <meta name="description" content="Descrição &quot;ok&quot;"/><meta name="robots" content="index, follow"/>
    <link rel="canonical" href="https://www.futuroagora.tech/artigo/a"/>
    <meta property="og:title" content="T"/><meta name="twitter:card" content="summary_large_image"/></head>
    <body><h1>Um</h1><a href="/noticias">x</a><img src="/a.png"><img src="/b.png" alt="">
    <script type="application/ld+json">{"@type":"NewsArticle","headline":"H"}</script>
    <script type="application/ld+json">{inválido}</script></body></html>`);
  assert.deepEqual(page.titles, ['Título & teste']);
  assert.deepEqual(page.descriptions, ['Descrição "ok"']);
  assert.deepEqual(page.canonicals, ['https://www.futuroagora.tech/artigo/a']);
  assert.equal(page.twitter['twitter:card'], 'summary_large_image');
  assert.deepEqual(page.h1, ['Um']);
  assert.deepEqual(page.anchors, ['/noticias']);
  assert.deepEqual(page.images.map(({ alt }) => alt), [undefined, '']);
  assert.deepEqual(jsonLdTypes(page.jsonLd), ['NewsArticle']);
  assert.ok(page.jsonLd[1].error);
  assert.ok(robotsDirectives('noindex', 'follow, max-image-preview:large').has('noindex'));
});

test('lê sitemaps e RSS e valida a estrutura XML', () => {
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="x" xmlns:news="n"><url><loc>https://www.futuroagora.tech/a?x=1&amp;y=2</loc><lastmod>2026-12-01T00:00:00.000Z</lastmod>'
    + '<news:news><news:publication_date>2026-12-01T00:00:00.000Z</news:publication_date><news:title>A &amp; B</news:title></news:news></url></urlset>';
  assert.equal(xmlWellFormed(sitemap), null);
  assert.deepEqual(parseXmlLocs(sitemap)[0], {
    loc: 'https://www.futuroagora.tech/a?x=1&y=2', lastmod: '2026-12-01T00:00:00.000Z',
    newsDate: '2026-12-01T00:00:00.000Z', newsTitle: 'A & B',
  });
  const rss = '<?xml version="1.0"?>\n<rss><channel><item><title>T</title><link>L</link><description></description></item></channel></rss>';
  assert.equal(xmlWellFormed(rss), null);
  assert.equal(parseRssItems(rss)[0].description, '');
  assert.match(xmlWellFormed('<?xml version="1.0"?><a><b></a>'), /fechamento/);
  assert.match(xmlWellFormed('<?xml version="1.0"?><a>R&D</a>'), /entidade/);
  assert.match(xmlWellFormed('<a></a>'), /declaração/);
});

test('reescreve somente URLs do domínio canônico para a origem auditada', () => {
  const origin = 'http://127.0.0.1:3100';
  assert.equal(toAuditUrl('https://www.futuroagora.tech/noticias?page=2#x', origin, site, origin), `${origin}/noticias?page=2`);
  assert.equal(toAuditUrl('https://futuroagora.tech/', origin, site, origin), `${origin}/`);
  assert.equal(toAuditUrl('/?cat=Ciência', origin, site, origin), `${origin}/?cat=Ci%C3%AAncia`);
  assert.equal(toAuditUrl('https://x.com/perfil', origin, site, origin), null);
  assert.equal(toAuditUrl('mailto:a@b.c', origin, site, origin), null);
});

test('recusa auditar um host remoto sem autorização explícita', async () => {
  await assert.rejects(runAudit({ origin: 'https://www.futuroagora.tech', site }), /build local/);
});

test('detecta canonical, redirects, soft 404, links quebrados e feeds inválidos', async () => {
  const pages = {
    '/robots.txt': ['text/plain', `User-Agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\nSitemap: ${site}/news-sitemap.xml`],
    '/sitemap.xml': ['application/xml', `<?xml version="1.0"?>\n<urlset><url><loc>${site}/</loc></url><url><loc>${site}/antigo</loc></url><url><loc>${site}/oculta</loc></url></urlset>`],
    '/news-sitemap.xml': [503, 'indisponível'],
    '/rss.xml': ['text/xml', '<?xml version="1.0"?>\n<rss><channel><item><title>T</title><link>' + site + '/</link><description></description></item></channel></rss>'],
    '/': ['text/html', `<html><head><title>Página inicial do portal de testes</title><meta name="description" content="${'d'.repeat(90)}"><link rel="canonical" href="${site}/"></head><body><h1>Início</h1><a href="/quebrado">q</a><a href="/?cat=X">c</a><a href="/antigo">a</a></body></html>`],
    '/?cat=X': ['text/html', `<html><head><title>Página inicial do portal de testes</title><meta name="description" content="${'d'.repeat(90)}"><link rel="canonical" href="${site}/"></head><body><h1>Vazio</h1></body></html>`],
    '/oculta': ['text/html', `<html><head><title>Oculta</title><meta name="robots" content="noindex"></head><body></body></html>`],
  };
  const server = createServer((request, response) => {
    if (request.url === '/antigo') return response.writeHead(302, { Location: '/' }).end();
    const entry = pages[request.url];
    if (!entry) return response.writeHead(404).end('não encontrado');
    if (entry[0] === 503) return response.writeHead(503, { 'Retry-After': '60' }).end(entry[1]);
    response.writeHead(200, { 'Content-Type': `${entry[0]}; charset=utf-8` }).end(entry[1]);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const report = await runAudit({ origin: `http://127.0.0.1:${server.address().port}`, site, max: 50 });
    const codes = new Set(report.issues.map(({ code }) => code));
    for (const code of ['feed-503', 'feed-content-type', 'rss-resumo-vazio', 'link-quebrado', 'soft-404', 'canonical-para-outra-url',
      'redirect-temporario', 'sitemap-url-nao-200', 'sitemap-url-nao-indexavel']) {
      assert.ok(codes.has(code), code);
    }
  } finally {
    server.close();
  }
});

async function withServer(handler, run) {
  const requests = [];
  const server = createServer((request, response) => {
    requests.push(request.url);
    handler(request, response);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    return await run(`http://127.0.0.1:${server.address().port}`, requests);
  } finally {
    server.closeAllConnections();
    server.close();
  }
}

const robots = `User-Agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\nSitemap: ${site}/news-sitemap.xml`;
const html = (body) => `<html><head><title>Página de teste do verificador</title><meta name="description" content="${'d'.repeat(90)}"></head><body><h1>T</h1>${body}</body></html>`;

test('classifica 301 e 308 como permanentes e 302, 303 e 307 como temporários', () => {
  assert.equal(redirectKind(301), 'permanente');
  assert.equal(redirectKind(308), 'permanente');
  assert.equal(redirectKind(302), 'temporario');
  assert.equal(redirectKind(303), 'temporario');
  assert.equal(redirectKind(307), 'temporario');
  assert.equal(redirectKind(300), 'outro');
});

test('reconhece caminhos de artigo mesmo com variações de grafia', () => {
  for (const path of ['/artigo/x', '/Artigo/x', '/%61rtigo/x', '//artigo/x', '/artigo']) {
    assert.equal(isArticlePath(`http://127.0.0.1${path}`), true, path);
  }
  for (const path of ['/artigos', '/noticias', '/categoria/artigo']) {
    assert.equal(isArticlePath(`http://127.0.0.1${path}`), false, path);
  }
});

test('em modo remoto não requisita artigos em nenhuma etapa de redirect', async () => {
  await withServer((request, response) => {
    const routes = {
      '/robots.txt': () => response.writeHead(200, { 'Content-Type': 'text/plain' }).end(robots),
      '/': () => response.writeHead(200, { 'Content-Type': 'text/html' }).end(html('<a href="/a">a</a><a href="/externo">e</a>')),
      '/a': () => response.writeHead(308, { Location: '/b' }).end(),
      '/b': () => response.writeHead(301, { Location: `${site}/%61rtigo/contador` }).end(),
      '/externo': () => response.writeHead(308, { Location: 'https://example.com/' }).end(),
      '/sitemap.xml': () => response.writeHead(200, { 'Content-Type': 'application/xml' })
        .end(`<?xml version="1.0"?>\n<urlset><url><loc>${site}/</loc></url><url><loc>${site}/artigo/direto</loc></url></urlset>`),
    };
    (routes[request.url] ?? (() => response.writeHead(404).end()))();
  }, async (origin, requests) => {
    const report = await runAudit({ origin, site, forceSkipArticles: true });
    assert.equal(requests.some((url) => isArticlePath(`http://h${url}`)), false, requests.join(' '));
    assert.ok(requests.includes('/a') && requests.includes('/b'));
    const row = report.inventory.find(({ url }) => url === `${site}/a`);
    assert.equal(row.status, 308);
    assert.match(row.skipped, /não seguido/);
    assert.ok(report.issues.some(({ code }) => code === 'cadeia-de-redirects'));
    assert.equal(report.issues.some(({ code }) => code === 'redirect-temporario'), false);
    assert.ok(report.issues.some(({ code, url }) => code === 'redirect-externo' && url === `${site}/externo`));
  });
});

test('registra tempo esgotado, laços de redirect e servidor fora do ar', async () => {
  await withServer((request, response) => {
    if (request.url === '/robots.txt') return response.writeHead(200, { 'Content-Type': 'text/plain' }).end(robots);
    if (request.url === '/') return response.writeHead(200, { 'Content-Type': 'text/html' }).end(html('<a href="/lento">l</a><a href="/laco">r</a>'));
    if (request.url === '/laco') return response.writeHead(308, { Location: '/laco?x' }).end();
    if (request.url === '/laco?x') return response.writeHead(308, { Location: '/laco' }).end();
    if (request.url === '/lento') return; // nunca responde
    response.writeHead(404).end();
  }, async (origin) => {
    const report = await runAudit({ origin, site, timeoutMs: 300 });
    const errors = report.issues.filter(({ code }) => code === 'erro-de-conexao');
    assert.ok(errors.some(({ url, detail }) => url === `${site}/lento` && /tempo esgotado/.test(detail)));
    assert.ok(errors.some(({ url, detail }) => url === `${site}/laco` && /redirects/.test(detail)));
    assert.ok(report.issues.some(({ code, detail }) => code === 'link-sem-resposta' && detail.includes('/lento')));
  });

  const probe = createServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  probe.close();
  await once(probe, 'close');
  const report = await runAudit({ origin: `http://127.0.0.1:${port}`, site, timeoutMs: 1000, max: 10 });
  assert.ok(report.issues.some(({ code, detail }) => code === 'erro-de-conexao' && /ECONNREFUSED/.test(detail)));
  assert.ok(report.issues.some(({ code }) => code === 'robots-indisponivel'));
});

test('o script de dados sintéticos recusa bancos que não sejam descartáveis', async () => {
  const { checkDisposableUrl } = await import('./fixtures/disposable-db.mjs');
  const ok = 'banco-descartavel';
  assert.equal(checkDisposableUrl('postgresql://u@127.0.0.1:5432/seo_e2e', ok), 'seo_e2e');
  for (const url of [
    'postgresql://u:p@ep-exemplo.sa-east-1.aws.neon.tech/neondb?sslmode=require',
    'postgresql://u@127.0.0.1:5432/neondb',
    'postgresql://u@127.0.0.1:5432/seo_e2e?host=ep-exemplo.neon.tech',
    'postgresql://u@localhost/futuroagora',
    'mysql://u@127.0.0.1/seo_e2e',
    undefined,
  ]) assert.throws(() => checkDisposableUrl(url, ok), undefined, String(url));
  assert.throws(() => checkDisposableUrl('postgresql://u@127.0.0.1:5432/seo_e2e', undefined), /SEO_SEED_CONFIRM/);
});
