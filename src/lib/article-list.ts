import type { Prisma } from '@prisma/client';
import { unstable_cache } from 'next/cache';
import { db } from './db';

export const ARTICLE_LIST_TAG = 'article-lists';
export const ARTICLE_PAGE_SIZE = 24;

const cardFields = {
  id: true, slug: true, title: true, category: true, emoji: true, imageUrl: true,
  createdAt: true, readTime: true, views: true,
} satisfies Prisma.ArticleSelect;

const recentOrder = [{ createdAt: 'desc' }, { id: 'asc' }] satisfies Prisma.ArticleOrderByWithRelationInput[];
const published = { published: true };

export function pageNumber(value?: string | string[]) {
  if (typeof value !== 'string' || !/^[1-9][0-9]{0,5}$/.test(value)) return 1;
  return Number(value);
}

export function pageHref(path: string, page: number, filters: Record<string, string> = {}) {
  const query = new URLSearchParams(filters);
  if (page > 1) query.set('page', String(page));
  return query.size ? `${path}?${query}` : path;
}

export async function loadArticlePage(where: Prisma.ArticleWhereInput, page: number) {
  const [articles, total] = await db.$transaction([
    db.article.findMany({
      where: { ...where, ...published }, select: cardFields, orderBy: recentOrder,
      skip: (page - 1) * ARTICLE_PAGE_SIZE, take: ARTICLE_PAGE_SIZE,
    }),
    db.article.count({ where: { ...where, ...published } }),
  ], { isolationLevel: 'RepeatableRead' });

  return { articles, total };
}

export const loadHomeArticles = unstable_cache(async () => {
  const [highlight, recent, trending] = await Promise.all([
    db.article.findFirst({
      where: { ...published, isFeatured: true },
      orderBy: recentOrder,
      select: { ...cardFields, excerpt: true },
    }),
    db.article.findMany({
      where: published, orderBy: recentOrder, take: 10,
      select: { ...cardFields, excerpt: true },
    }),
    db.article.findMany({
      where: published, orderBy: [{ isTrending: 'desc' }, { views: 'desc' }, ...recentOrder], take: 5,
      select: { id: true, slug: true, title: true, category: true, views: true },
    }),
  ]);

  return { featured: highlight ?? recent[0], recent, trending };
}, ['homepage-articles'], { tags: [ARTICLE_LIST_TAG], revalidate: 20 });

export const loadTickerArticles = unstable_cache(() => db.article.findMany({
  where: published, take: 5, orderBy: recentOrder, select: { title: true },
}), ['ticker-articles'], { tags: [ARTICLE_LIST_TAG], revalidate: 20 });
