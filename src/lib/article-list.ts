import type { Prisma } from '@prisma/client';
import { unstable_cache } from 'next/cache';
import { articleTableMissing } from './article-publication';
import { db } from './db';

export const ARTICLE_LIST_TAG = 'article-lists';
export const ARTICLE_PAGE_SIZE = 24;

const baseCardFields = {
  id: true, slug: true, title: true, category: true, emoji: true, imageUrl: true,
  createdAt: true, readTime: true, views: true,
} satisfies Prisma.ArticleSelect;
// A data de publicação confirmada acompanha os cartões para separar publicação e cadastro.
const cardFields = { ...baseCardFields, publication: { select: { publishedAt: true } } } satisfies Prisma.ArticleSelect;
type CardFields = typeof cardFields | typeof baseCardFields;

// Ambientes com o schema anterior (sem ArticlePublication) continuam funcionando, só com a data de cadastro.
async function withPublication<T>(query: (fields: CardFields) => Promise<T>) {
  try {
    return await query(cardFields);
  } catch (error) {
    if (!articleTableMissing(error, 'ArticlePublication')) throw error;
    return query(baseCardFields);
  }
}

const recentOrder = [{ createdAt: 'desc' }, { id: 'asc' }] satisfies Prisma.ArticleOrderByWithRelationInput[];
const published = { published: true };

export { pageHref, pageNumber, pageParam } from './pagination';

export async function loadArticlePage(where: Prisma.ArticleWhereInput, page: number) {
  const [articles, total] = await withPublication((select) => db.$transaction([
    db.article.findMany({
      where: { ...where, ...published }, select, orderBy: recentOrder,
      skip: (page - 1) * ARTICLE_PAGE_SIZE, take: ARTICLE_PAGE_SIZE,
    }),
    db.article.count({ where: { ...where, ...published } }),
  ], { isolationLevel: 'RepeatableRead' }));

  return { articles, total };
}

export const loadHomeArticles = unstable_cache(async () => {
  const [[highlight, recent], trending] = await Promise.all([
    withPublication((fields) => Promise.all([
      db.article.findFirst({
        where: { ...published, isFeatured: true },
        orderBy: recentOrder,
        select: { ...fields, excerpt: true },
      }),
      db.article.findMany({
        where: published, orderBy: recentOrder, take: 10,
        select: { ...fields, excerpt: true },
      }),
    ])),
    db.article.findMany({
      where: published, orderBy: [{ isTrending: 'desc' }, { views: 'desc' }, ...recentOrder], take: 5,
      select: { id: true, slug: true, title: true, category: true, views: true },
    }),
  ]);

  return { featured: highlight ?? recent[0], recent, trending };
}, ['homepage-articles-v2'], { tags: [ARTICLE_LIST_TAG], revalidate: 3600 });

export const loadTickerArticles = unstable_cache(() => db.article.findMany({
  where: published, take: 5, orderBy: recentOrder, select: { title: true },
}), ['ticker-articles'], { tags: [ARTICLE_LIST_TAG], revalidate: 86400 });
