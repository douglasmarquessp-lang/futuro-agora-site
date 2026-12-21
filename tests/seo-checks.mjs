import assert from 'node:assert/strict';

const site = 'https://www.futuroagora.tech';
const sitemapNamespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const newsNamespace = 'http://www.google.com/schemas/sitemap-news/0.9';

export async function checkArticleFeeds({ page, request, origin, path, oldPath, title }) {
  const documents = await Promise.all([
    ['/sitemap.xml', 'application/xml'],
    ['/news-sitemap.xml', 'application/xml'],
    ['/rss.xml', 'application/rss+xml'],
  ].map(async ([route, contentType]) => {
    const response = await request.get(origin + route);
    assert.equal(response.status(), 200, route);
    assert.equal(response.headers()['content-type'].split(';')[0], contentType, route);
    return response.text();
  }));

  const feeds = await page.evaluate(({ documents, sitemapNamespace, newsNamespace }) => {
    const parser = new DOMParser();
    const [sitemap, news, rss] = documents.map((body) => parser.parseFromString(body, 'application/xml'));
    const sitemapEntries = (document) => Array.from(document.getElementsByTagNameNS(sitemapNamespace, 'url'), (entry) => {
      const field = (name, namespace) => entry.getElementsByTagNameNS(namespace, name)[0]?.textContent;
      return {
        loc: field('loc', sitemapNamespace),
        lastmod: field('lastmod', sitemapNamespace),
        title: field('title', newsNamespace),
        published: field('publication_date', newsNamespace),
        language: field('language', newsNamespace),
      };
    });
    return {
      parseErrors: [sitemap, news, rss].some((document) => document.querySelector('parsererror')),
      sitemap: sitemapEntries(sitemap),
      news: sitemapEntries(news),
      rssVersion: rss.documentElement.getAttribute('version'),
      rss: Array.from(rss.querySelectorAll('channel > item'), (item) => ({
        link: item.querySelector('link')?.textContent,
        title: item.querySelector('title')?.textContent,
        published: item.querySelector('pubDate')?.textContent,
      })),
    };
  }, { documents, sitemapNamespace, newsNamespace });

  const url = site + path;
  assert.equal(feeds.parseErrors, false);
  assert.ok(feeds.sitemap.some(({ loc }) => loc === site + '/noticias'));
  assert.ok(feeds.sitemap.some(({ loc }) => loc === site + '/anuncie-aqui'));
  assert.ok(feeds.sitemap.some(({ loc }) => loc === site + oldPath));
  const sitemapArticle = feeds.sitemap.find(({ loc }) => loc === url);
  assert.ok(Number.isFinite(Date.parse(sitemapArticle?.lastmod)));
  assert.equal(feeds.news.some(({ loc }) => loc === site + oldPath), false);
  const newsArticle = feeds.news.find(({ loc }) => loc === url);
  assert.equal(newsArticle?.title, title);
  assert.equal(newsArticle?.language, 'pt');
  const age = Date.now() - Date.parse(newsArticle?.published);
  assert.ok(age >= 0 && age <= 48 * 60 * 60 * 1000);
  assert.equal(feeds.rssVersion, '2.0');
  const item = feeds.rss.find(({ link }) => link === url);
  assert.equal(item?.title, title);
  assert.equal(Date.parse(item?.published), Math.floor(Date.parse(newsArticle.published) / 1000) * 1000);

  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), url);
  assert.equal(await page.locator('meta[name="twitter:card"]').getAttribute('content'), 'summary_large_image');
  const structured = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((body) => JSON.parse(body));
  assert.equal(structured.find((data) => data['@type'] === 'NewsArticle').datePublished, newsArticle.published);
  const breadcrumb = structured.find((data) => data['@type'] === 'BreadcrumbList');
  assert.equal(breadcrumb.itemListElement.at(-1).item, url);

  const robots = await request.get(origin + '/robots.txt');
  assert.equal(robots.status(), 200);
  const rules = await robots.text();
  assert.ok(rules.includes(`Sitemap: ${site}/sitemap.xml`));
  assert.ok(rules.includes(`Sitemap: ${site}/news-sitemap.xml`));
  for (const route of ['/admin', '/pesquisa?q=teste']) {
    const response = await request.get(origin + route);
    assert.equal(response.status(), 200);
    assert.match(response.headers()['x-robots-tag'], /noindex/);
  }
}

// Categorias permanentes, redirects das URLs antigas e respostas 404.
export async function checkCategoryPages({ page, request, origin, path, categorySlug, emptySlug }) {
  const categoryUrl = `${site}/categoria/${categorySlug}`;
  const redirect = async (route) => {
    const response = await request.get(origin + route, { maxRedirects: 0 });
    return { status: response.status(), location: response.headers().location };
  };

  for (const [route, target] of [
    ['/?cat=Ci%C3%AAncia', `/categoria/${categorySlug}`],
    ['/?cat=%F0%9F%8C%8CCi%C3%AAncia%20e%20Espa%C3%A7o%20', `/categoria/${categorySlug}`],
    ['/?cat=ci%C3%AAncia%20e%20espa%C3%A7o&page=2', `/categoria/${categorySlug}?page=2`],
    ['/?cat=', '/'],
    [`/categoria/${categorySlug}?page=1`, `/categoria/${categorySlug}`],
    [`/categoria/${categorySlug.toUpperCase()}`, `/categoria/${categorySlug}`],
  ]) {
    const { status, location } = await redirect(route);
    assert.equal(status, 308, route);
    assert.equal(new URL(location, origin).pathname + new URL(location, origin).search, target, route);
  }

  for (const route of ['/?cat=IA', '/?cat=Categoria%20Inexistente', '/categoria/inexistente',
    `/categoria/${categorySlug}?page=abc`, `/categoria/${categorySlug}?page=2`, `/categoria/${categorySlug}?page=0`]) {
    assert.equal((await request.get(origin + route, { maxRedirects: 0 })).status(), 404, route);
  }

  const response = await page.goto(`${origin}/categoria/${categorySlug}`);
  assert.equal(response.status(), 200);
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), categoryUrl);
  assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
  assert.match(await page.title(), /últimas notícias/);
  assert.ok(await page.locator('meta[name=description]').getAttribute('content'));
  assert.equal(await page.locator('meta[name=robots]').count(), 0);
  assert.ok(await page.locator(`a[href="${path}"]`).count() > 0, 'categoria lista a matéria');
  const structured = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((body) => JSON.parse(body));
  assert.equal(structured.find((data) => data['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, categoryUrl);
  assert.equal(structured.find((data) => data['@type'] === 'CollectionPage').url, categoryUrl);

  const empty = await page.goto(`${origin}/categoria/${emptySlug}`);
  assert.equal(empty.status(), 200);
  assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);

  const sitemap = await (await request.get(origin + '/sitemap.xml')).text();
  assert.ok(sitemap.includes(`<loc>${categoryUrl}</loc>`));
  assert.ok(!sitemap.includes(`/categoria/${emptySlug}<`));
  assert.ok(!sitemap.includes('?cat='));

  await page.goto(origin + path);
  const article = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((body) => JSON.parse(body));
  assert.equal(article.find((data) => data['@type'] === 'BreadcrumbList').itemListElement[1].item, categoryUrl);
  assert.equal(await page.locator('nav a[href^="/?cat="], footer a[href^="/?cat="]').count(), 0);
  assert.ok(await page.locator(`nav a[href="/categoria/${categorySlug}"]`).count() > 0);
}
