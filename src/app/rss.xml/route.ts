import { Prisma } from '@prisma/client';
import { publicationTableMissing } from '../../lib/article-publication';
import { db } from '../../lib/db';
import { databaseUnavailable } from '../../lib/db-errors';
import { articleUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL, socialImage } from '../../lib/site-seo';
import { articleSummary } from '../../lib/article-summary';
import { categoryForName } from '../../lib/categories';
import { escapeXml, xmlResponse, xmlUnavailable } from '../../lib/xml-response';

export const dynamic = 'force-dynamic';

const articleQuery = {
  where: { published: true },
  select: { id: true, slug: true, title: true, excerpt: true, metaDescription: true, content: true, authorName: true, category: true, imageUrl: true },
  take: 50,
} satisfies Prisma.ArticleFindManyArgs;

async function loadFeedArticles() {
  try {
    const articles = await db.article.findMany({
      ...articleQuery,
      select: { ...articleQuery.select, publication: { select: { publishedAt: true } } },
      orderBy: [{ publication: { publishedAt: { sort: 'desc', nulls: 'last' } } }, { createdAt: 'desc' }, { slug: 'asc' }],
    });
    return articles.map(({ publication, ...article }) => ({ ...article, publishedAt: publication?.publishedAt }));
  } catch (error) {
    if (!publicationTableMissing(error)) throw error;
    const articles = await db.article.findMany({
      ...articleQuery,
      orderBy: [{ createdAt: 'desc' }, { slug: 'asc' }],
    });
    return articles.map((article) => ({ ...article, publishedAt: null }));
  }
}

export async function GET() {
  try {
    const articles = await loadFeedArticles();
    const items = articles.map((article) => [
      '    <item>',
      `      <title>${escapeXml(article.title)}</title>`,
      `      <link>${escapeXml(articleUrl(article.slug))}</link>`,
      `      <guid isPermaLink="false">${escapeXml(`${SITE_URL}/#article-${encodeURIComponent(article.id)}`)}</guid>`,
      `      <description>${escapeXml(articleSummary(article).text)}</description>`,
      `      <category>${escapeXml(categoryForName(article.category)?.name ?? article.category.trim())}</category>`,
      ...(socialImage(article.imageUrl) ? [`      <media:content url="${escapeXml(socialImage(article.imageUrl))}" medium="image" />`] : []),
      ...(article.authorName?.trim() ? [`      <dc:creator>${escapeXml(article.authorName.trim())}</dc:creator>`] : []),
      ...(article.publishedAt ? [`      <pubDate>${article.publishedAt.toUTCString()}</pubDate>`] : []),
      '    </item>',
    ].join('\n'));

    return xmlResponse([
      '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">',
      '  <channel>',
      `    <title>${escapeXml(SITE_NAME)}</title>`,
      `    <link>${SITE_URL}/</link>`,
      `    <description>${escapeXml(SITE_DESCRIPTION)}</description>`,
      '    <language>pt-BR</language>',
      `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
      ...items,
      '  </channel>',
      '</rss>',
    ].join('\n'), 'application/rss+xml');
  } catch (error) {
    if (databaseUnavailable(error)) return xmlUnavailable('Feed RSS temporariamente indisponível.');
    throw error;
  }
}
