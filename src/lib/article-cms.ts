import { cache } from 'react';
import { articleTableMissing } from './article-publication';
import { db } from './db';

export const getArticleCms = cache(async (articleId: string) => {
  try {
    return await db.articleCms.findUnique({ where: { articleId } });
  } catch (error) {
    if (articleTableMissing(error, 'ArticleCms')) return null;
    throw error;
  }
});

export async function resolveArticleRedirect(slug: string) {
  try {
    return (await db.articleSlugRedirect.findUnique({
      where: { slug, article: { published: true } },
      select: { article: { select: { slug: true } } },
    }))?.article.slug;
  } catch (error) {
    if (articleTableMissing(error, 'ArticleSlugRedirect')) return undefined;
    throw error;
  }
}

export async function relatedArticles(article: { id: string; category: string; title: string }, tags: string[]) {
  const words = [...new Set(article.title.match(/[\p{L}\p{N}]{5,}/gu) ?? [])].slice(0, 6);
  const selected = { id: true, title: true, category: true, slug: true } as const;
  const latestOrder = [{ publication: { publishedAt: { sort: 'desc' as const, nulls: 'last' as const } } }, { createdAt: 'desc' as const }, { id: 'asc' as const }];
  const results: { id: string; title: string; category: string; slug: string }[] = [];
  const filters = [
    { category: { equals: article.category, mode: 'insensitive' as const } },
    ...(tags.length ? [{ cms: { tags: { hasSome: tags } } }] : []),
    ...(words.length ? [{ OR: words.map((word) => ({ title: { contains: word, mode: 'insensitive' as const } })) }] : []),
    {},
  ];
  for (const filter of filters) {
    const missing = 3 - results.length;
    if (!missing) break;
    const where = { ...filter, published: true, id: { notIn: [article.id, ...results.map(({ id }) => id)] } };
    try {
      results.push(...await db.article.findMany({ where, select: selected, take: missing, orderBy: latestOrder }));
    } catch (error) {
      if (!articleTableMissing(error, 'ArticlePublication')) throw error;
      results.push(...await db.article.findMany({ where, select: selected, take: missing, orderBy: [{ createdAt: 'desc' }, { id: 'asc' }] }));
    }
  }
  return results;
}
