import { cache } from 'react';
import { articleTableMissing, getArticlePublicationDate } from './article-publication';
import { db } from './db';

export function editorialDate(editedAt?: Date | null, publishedAt?: Date | null) {
  return editedAt && (!publishedAt || editedAt > publishedAt) ? editedAt : null;
}

export const getArticleEditorialDates = cache(async (articleId: string) => {
  const [publishedAt, edit] = await Promise.all([
    getArticlePublicationDate(articleId),
    db.articleEditorialEdit.findUnique({ where: { articleId }, select: { editedAt: true } })
      .catch((error: unknown) => {
        if (articleTableMissing(error, 'ArticleEditorialEdit')) return null;
        throw error;
      }),
  ]);
  return { publishedAt, editedAt: editorialDate(edit?.editedAt, publishedAt) };
});

export async function recordArticleView(articleId: string) {
  // Prisma atualiza updatedAt em um update. O contador usa uma atualização atômica independente.
  const [row] = await db.$queryRaw<{ views: number }[]>`
    UPDATE "Article" SET "views" = "views" + 1
    WHERE "id" = ${articleId} AND "published" = true
    RETURNING "views"
  `;
  return row?.views;
}
