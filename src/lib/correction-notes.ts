import { cache } from 'react';
import { articleTableMissing } from './article-publication';
import { db } from './db';

export function correctionNoteTableMissing(error: unknown) {
  return articleTableMissing(error, 'ArticleCorrectionNote');
}

/** Notas públicas de correção do artigo, da mais antiga para a mais recente; vazio sem a migração 20261225. */
export const getCorrectionNotes = cache(async (articleId: string) => {
  try {
    const notes = await db.articleCorrectionNote.findMany({
      where: { articleId }, orderBy: [{ correctedAt: 'asc' }, { id: 'asc' }], select: { id: true, note: true, correctedAt: true },
    });
    return { available: true, notes };
  } catch (error) {
    if (correctionNoteTableMissing(error)) return { available: false, notes: [] };
    throw error;
  }
});

/** Indica se a tabela de notas existe (sem cache: usado antes de gravar). */
export async function correctionNotesAvailable() {
  try {
    await db.articleCorrectionNote.findFirst({ select: { id: true } });
    return true;
  } catch (error) {
    if (correctionNoteTableMissing(error)) return false;
    throw error;
  }
}
