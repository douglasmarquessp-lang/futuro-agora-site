// Leitura e validação do formulário "Datas editoriais" do painel. Sem dependências do Next,
// para que as regras sejam testadas diretamente com node --test.
import { EDITORIAL_DATE_MESSAGES, editorialDateError, parseEditorialInput, toEditorialInputValue } from './editorial-dates.ts';

export type EditorialDateField = 'publishedAt' | 'editedAt';
export type EditorialDateChange = { field: EditorialDateField; previousValue: Date | null; newValue: Date | null };

export type CurrentEditorialDates = {
  createdAt: Date;
  published: boolean;
  publishedAt: Date | null;
  editedAt: Date | null;
};

export type EditorialDateFormResult =
  | { ok: true; changes: EditorialDateChange[]; evidence: string; publishedAt: Date | null; editedAt: Date | null }
  | { ok: false; error: EditorialDateFormError; rule?: number };

export type EditorialDateFormError = 'confirmacao' | 'evidencia' | 'formato' | 'sem-alteracao' | 'rascunho' | 'regra';

export const EVIDENCE_MIN = 10;
export const EVIDENCE_MAX = 2000;

function readField(form: FormData, name: string, current: Date | null): Date | null | undefined {
  const values = form.getAll(name);
  if (values.length !== 1 || typeof values[0] !== 'string') return undefined;
  const value = values[0].trim();
  if (!value) return null;
  // Campo intacto (mesmo minuto exibido): mantém o valor gravado com a precisão original.
  if (current && value === toEditorialInputValue(current)) return current;
  return parseEditorialInput(value) ?? undefined;
}

export function readEditorialDateForm(form: FormData, current: CurrentEditorialDates, now = new Date()): EditorialDateFormResult {
  if (form.get('confirmDates') !== 'on') return { ok: false, error: 'confirmacao' };
  const evidence = form.get('evidence');
  if (typeof evidence !== 'string' || evidence.includes('\0')) return { ok: false, error: 'evidencia' };
  const trimmedEvidence = evidence.trim();
  if (trimmedEvidence.length < EVIDENCE_MIN || trimmedEvidence.length > EVIDENCE_MAX) return { ok: false, error: 'evidencia' };

  const publishedAt = readField(form, 'publishedAt', current.publishedAt);
  const editedAt = form.get('removeEditedAt') === 'on' ? null : readField(form, 'editedAt', current.editedAt);
  if (publishedAt === undefined || editedAt === undefined) return { ok: false, error: 'formato' };

  const changes: EditorialDateChange[] = [];
  if (publishedAt?.getTime() !== current.publishedAt?.getTime()) {
    changes.push({ field: 'publishedAt', previousValue: current.publishedAt, newValue: publishedAt });
  }
  if (editedAt?.getTime() !== current.editedAt?.getTime()) {
    changes.push({ field: 'editedAt', previousValue: current.editedAt, newValue: editedAt });
  }
  if (!changes.length) return { ok: false, error: 'sem-alteracao' };
  // Rascunhos nunca publicados não recebem data de publicação manual.
  if (!current.published && publishedAt && !current.publishedAt) return { ok: false, error: 'rascunho' };

  const publishedChanged = changes.some(({ field }) => field === 'publishedAt');
  const message = editorialDateError({ publishedAt, editedAt, createdAt: current.createdAt, now, checkPublishedAgainstCreation: publishedChanged });
  if (message) return { ok: false, error: 'regra', rule: EDITORIAL_DATE_MESSAGES.indexOf(message) };
  return { ok: true, changes, evidence: trimmedEvidence, publishedAt, editedAt };
}
