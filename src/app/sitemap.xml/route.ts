import { articleTableMissing } from '../../lib/article-publication';
import { editorialDate } from '../../lib/article-editorial';
import { db } from '../../lib/db';
import { sitemapResponse } from '../../lib/sitemap-xml';
import { categoryPath } from '../../lib/categories';
import { indexableCategories } from '../../lib/category-data';

export const dynamic = 'force-dynamic';

const where = { published: true };
const orderBy = { slug: 'asc' } as const;

export function GET() {
  return sitemapResponse(async () => {
    try {
      const articles = await db.article.findMany({
        where,
        orderBy,
        select: {
          slug: true,
          publication: { select: { publishedAt: true } },
          editorialEdit: { select: { editedAt: true } },
        },
      });
      return articles.map(({ slug, publication, editorialEdit }) => {
        const publishedAt = publication?.publishedAt;
        return { slug, lastModified: editorialDate(editorialEdit?.editedAt, publishedAt) ?? publishedAt };
      });
    } catch (error) {
      if (articleTableMissing(error, 'ArticleEditorialEdit')) {
        try {
          const articles = await db.article.findMany({
            where, orderBy, select: { slug: true, publication: { select: { publishedAt: true } } },
          });
          return articles.map(({ slug, publication }) => ({ slug, lastModified: publication?.publishedAt }));
        } catch (publicationError) {
          if (!articleTableMissing(publicationError, 'ArticlePublication')) throw publicationError;
        }
      } else if (!articleTableMissing(error, 'ArticlePublication')) {
        throw error;
      }
      return db.article.findMany({ where, orderBy, select: { slug: true } });
    }
  }, async () => (await indexableCategories()).map(({ slug }) => categoryPath(slug)));
}
