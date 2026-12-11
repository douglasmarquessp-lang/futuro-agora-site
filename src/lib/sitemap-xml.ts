import { articleUrl, SITE_URL } from './site-seo';
import { escapeXml, xmlResponse, xmlUnavailable } from './xml-response';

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

export async function sitemapResponse(loadPublishedArticles: () => Promise<{ slug: string }[]>) {
  let articles: { slug: string }[];
  try {
    articles = await loadPublishedArticles();
  } catch {
    return xmlUnavailable('Sitemap temporariamente indisponível.');
  }

  const urls = [...indexablePaths.map((path) => new URL(path, SITE_URL).href), ...articles.map(({ slug }) => articleUrl(slug))];
  // O updatedAt também muda com as visualizações. O sitemap omite lastmod
  // até que haja uma data editorial confiável.
  const entries = urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n');
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`);
}
