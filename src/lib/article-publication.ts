import { Prisma } from '@prisma/client';
import { cache } from 'react';
import { db } from './db';

export function publicationTableMissing(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError
    && error.code === 'P2021'
    && String(error.meta?.table).endsWith('.ArticlePublication');
}

export const getArticlePublicationDate = cache(async (articleId: string) => {
  try {
    const publication = await db.articlePublication.findUnique({
      where: { articleId },
      select: { publishedAt: true },
    });
    return publication?.publishedAt ?? null;
  } catch (error) {
    // O Preview pode usar o schema anterior enquanto o SQL aditivo é revisado.
    if (publicationTableMissing(error)) return null;
    throw error;
  }
});
