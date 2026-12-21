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
