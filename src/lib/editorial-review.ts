import { cache } from 'react';
import { articleTableMissing } from './article-publication';
import { db } from './db';

export function reviewTableMissing(error: unknown) {
  return articleTableMissing(error, 'ArticleEditorialReview');
}

/** Revisão editorial do artigo; `available: false` enquanto a migração não for aplicada. */
export const getEditorialReview = cache(async (articleId: string) => {
  try {
    const review = await db.articleEditorialReview.findUnique({ where: { articleId } });
    return { available: true, review };
  } catch (error) {
    if (reviewTableMissing(error)) return { available: false, review: null };
    throw error;
  }
});

/** Indica se a tabela de revisão existe (sem cache: usado antes de gravar). */
export async function editorialReviewAvailable(client: { articleEditorialReview: { findFirst: (args: object) => Promise<unknown> } } = db) {
  try {
    await client.articleEditorialReview.findFirst({ select: { articleId: true } });
    return true;
  } catch (error) {
    if (reviewTableMissing(error)) return false;
    throw error;
  }
}
