// Datas editoriais: formatação no fuso America/Sao_Paulo e validação de correções.
// Módulo sem dependências, importável pelos testes do Node.

export const EDITORIAL_TIME_ZONE = 'America/Sao_Paulo';
const EARLIEST_EDITORIAL_DATE = Date.UTC(2000, 0, 1);
const FUTURE_TOLERANCE_MS = 5 * 60 * 1000;

type DateInput = Date | string | number;

function toDate(value: DateInput) {
  return value instanceof Date ? value : new Date(value);
}

export function formatEditorialDate(value: DateInput) {
  return toDate(value).toLocaleDateString('pt-BR', { timeZone: EDITORIAL_TIME_ZONE });
}

// Ex.: "terça-feira, 29 de dezembro de 2026".
export function formatEditorialLongDate(value: DateInput) {
  return toDate(value).toLocaleDateString('pt-BR', {
    timeZone: EDITORIAL_TIME_ZONE, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

export function formatEditorialDateTime(value: DateInput) {
  const date = toDate(value);
  const time = date.toLocaleTimeString('pt-BR', { timeZone: EDITORIAL_TIME_ZONE, hour: '2-digit', minute: '2-digit' });
  return `${formatEditorialDate(date)} às ${time}`;
}

function zonedParts(date: Date) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: EDITORIAL_TIME_ZONE, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(date).map(({ type, value }) => [type, Number(value)]));
  return parts as Record<'year' | 'month' | 'day' | 'hour' | 'minute' | 'second', number>;
}

// Valor para <input type="datetime-local"> no horário de São Paulo.
export function toEditorialInputValue(value?: DateInput | null) {
  if (value === undefined || value === null) return '';
  const { year, month, day, hour, minute } = zonedParts(toDate(value));
  const pad = (number: number) => String(number).padStart(2, '0');
  return `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}`;
}

// Interpreta "AAAA-MM-DDTHH:mm" como horário de São Paulo, inclusive em períodos de horário de verão.
export function parseEditorialInput(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const [year, month, day, hour, minute] = match.slice(1).map(Number);
  const target = Date.UTC(year, month - 1, day, hour, minute);
  const check = new Date(target);
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day
    || check.getUTCHours() !== hour || check.getUTCMinutes() !== minute) return null;
  let guess = target;
  for (let attempt = 0; attempt < 3; attempt++) {
    const parts = zonedParts(new Date(guess));
    const shown = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
    if (shown === target) return new Date(guess);
    guess += target - shown;
  }
  return null; // horário inexistente (início do horário de verão)
}

export type EditorialDateCheck = {
  publishedAt: Date | null;
  editedAt: Date | null;
  createdAt: Date;
  now?: Date;
  // Falso quando a publicação já gravada não está sendo alterada: não bloqueia a correção de outra data.
  checkPublishedAgainstCreation?: boolean;
};

// Mensagens fixas: o painel transmite apenas o índice na URL, nunca texto livre.
export const EDITORIAL_DATE_MESSAGES = [
  'A data de publicação é inválida.',
  'A data de publicação não pode estar no futuro.',
  'A data de publicação é anterior a 2000.',
  'A data de atualização é inválida.',
  'A data de atualização não pode estar no futuro.',
  'A data de atualização é anterior a 2000.',
  'A publicação não pode ser anterior ao cadastro da matéria neste sistema.',
  'Registre a data de publicação antes da data de atualização.',
  'A atualização editorial precisa ser posterior à publicação.',
] as const;
export type EditorialDateMessage = typeof EDITORIAL_DATE_MESSAGES[number];

// Regras para registrar ou corrigir datas comprovadas.
export function editorialDateError({ publishedAt, editedAt, createdAt, now = new Date(), checkPublishedAgainstCreation = true }: EditorialDateCheck): EditorialDateMessage | null {
  const latest = now.getTime() + FUTURE_TOLERANCE_MS;
  for (const [offset, date] of [[0, publishedAt], [3, editedAt]] as const) {
    if (!date) continue;
    if (Number.isNaN(date.getTime())) return EDITORIAL_DATE_MESSAGES[offset];
    if (date.getTime() > latest) return EDITORIAL_DATE_MESSAGES[offset + 1];
    if (date.getTime() < EARLIEST_EDITORIAL_DATE) return EDITORIAL_DATE_MESSAGES[offset + 2];
  }
  if (checkPublishedAgainstCreation && publishedAt && publishedAt < createdAt) return EDITORIAL_DATE_MESSAGES[6];
  if (editedAt && !publishedAt) return EDITORIAL_DATE_MESSAGES[7];
  if (editedAt && publishedAt && editedAt <= publishedAt) return EDITORIAL_DATE_MESSAGES[8];
  return null;
}

export type ListingDate = { label: 'Publicado em' | 'Cadastrado em'; date: Date };

// Listagens mostram a publicação confirmada; sem ela, a data de cadastro com rótulo próprio.
export function listingDate(article: { createdAt: DateInput; publication?: { publishedAt: DateInput | null } | null }): ListingDate {
  const published = article.publication?.publishedAt;
  return published
    ? { label: 'Publicado em', date: toDate(published) }
    : { label: 'Cadastrado em', date: toDate(article.createdAt) };
}
