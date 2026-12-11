import { articleUrl, SITE_URL } from './site-seo';

const indexablePaths = [
  '/',
  '/noticias',
  '/anuncie-aqui',
  '/sobre-nos',
  '/contato',
  '/politica-de-privacidade',
  '/termos-de-uso',
  '/politica-de-cookies',
  '/lgpd',
];

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export async function sitemapResponse(loadPublishedArticles: () => Promise<{ slug: string }[]>) {
  let articles: { slug: string }[];
  try {
    articles = await loadPublishedArticles();
  } catch {
    return new Response('Sitemap temporariamente indisponível.', {
      status: 503,
      headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' },
    });
  }

  const urls = [...indexablePaths.map((path) => new URL(path, SITE_URL).href), ...articles.map(({ slug }) => articleUrl(slug))];
  // O updatedAt também muda com as visualizações. O sitemap omite lastmod
  // até que haja uma data editorial confiável.
  const entries = urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' } },
  );
}
