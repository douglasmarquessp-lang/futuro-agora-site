import { publicationTableMissing } from '../../lib/article-publication';
import { db } from '../../lib/db';
import { databaseUnavailable } from '../../lib/db-errors';
import { articleUrl, SITE_NAME } from '../../lib/site-seo';
import { escapeXml, xmlResponse, xmlUnavailable } from '../../lib/xml-response';

export const dynamic = 'force-dynamic';

export async function GET() {
  const now = new Date();
  const cutoff = new Date(now.getTime() - 48 * 60 * 60 * 1000);
  try {
    const news = await db.articlePublication.findMany({
      where: { publishedAt: { gte: cutoff, lte: now }, article: { published: true } },
      select: { publishedAt: true, article: { select: { slug: true, title: true } } },
      orderBy: [{ publishedAt: 'desc' }, { articleId: 'asc' }],
      take: 1000,
    });
    const entries = news.map(({ article, publishedAt }) => `  <url>
    <loc>${escapeXml(articleUrl(article.slug))}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(SITE_NAME)}</news:name>
        <news:language>pt</news:language>
      </news:publication>
      <news:publication_date>${publishedAt.toISOString()}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`);
    return xmlResponse([
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">',
      ...entries,
      '</urlset>',
    ].join('\n'));
  } catch (error) {
    // Banco fora do ar ou SQL de publicação ainda não aplicado: indisponibilidade temporária.
    if (databaseUnavailable(error) || publicationTableMissing(error)) {
      return xmlUnavailable('Sitemap de notícias temporariamente indisponível.');
    }
    throw error;
  }
}
