import { articleUrl, SITE_URL } from './site-seo';
import { databaseUnavailable } from './db-errors';
import { escapeXml, xmlResponse, xmlUnavailable } from './xml-response';

const indexablePaths = [
  '/',
  '/noticias',
  '/anuncie-aqui',
  '/sobre-nos',
  '/politica-editorial',
  '/politica-de-correcoes',
  '/transparencia-ia',
  '/contato',
  '/politica-de-privacidade',
  '/termos-de-uso',
  '/politica-de-cookies',
  '/lgpd',
];

type SitemapArticle = { slug: string; lastModified?: Date | null };

export async function sitemapResponse(
  loadPublishedArticles: () => Promise<SitemapArticle[]>,
  loadCategoryPaths: () => Promise<string[]> = async () => [],
) {
  let articles: SitemapArticle[];
  let categoryPaths: string[];
  try {
    [articles, categoryPaths] = await Promise.all([loadPublishedArticles(), loadCategoryPaths()]);
  } catch (error) {
    // Só a indisponibilidade do banco vira 503. Erros de aplicação continuam como 500.
    if (databaseUnavailable(error)) return xmlUnavailable('Sitemap temporariamente indisponível.');
    throw error;
  }

  const publicEntries: { url: string; lastModified?: Date | null }[] = [...indexablePaths, ...categoryPaths]
    .map((path) => ({ url: new URL(path, SITE_URL).href }));
  const articleEntries = articles.map(({ slug, lastModified }) => ({ url: articleUrl(slug), lastModified }));
  const entries = [...publicEntries, ...articleEntries].map(({ url, lastModified }) => {
    const date = lastModified ? `<lastmod>${lastModified.toISOString()}</lastmod>` : '';
    return `  <url><loc>${escapeXml(url)}</loc>${date}</url>`;
  }).join('\n');
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`);
}
