// Verifica se o dia da semana citado no texto ("segunda-feira, 23 de junho",
// "nesta quinta-feira (10)", "quarta-feira (12/08)") corresponde ao calendário.
// Apenas sinaliza divergências: nunca corrige texto nem infere datas editoriais.

const WEEKDAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MONTHS = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

const WEEKDAY_RE = '(domingo|segunda|ter[çc]a|quarta|quinta|sexta|s[áa]bado)(?:-feira)?';
const MONTH_RE = `(${MONTHS.join('|').replace('ç', '[çc]')})`;

// "segunda-feira, 23 de junho [de 2026]" / "terça-feira, dia 4 de agosto"
const LONG_FORM = new RegExp(
  `${WEEKDAY_RE},?\\s+(?:dia\\s+)?(\\d{1,2})º?\\s+de\\s+${MONTH_RE}(?:\\s+de\\s+(\\d{4}))?`,
  'giu',
);
// "quinta-feira (10)" / "quarta-feira (12/08)" / "sexta-feira (3/7/2026)"
const SHORT_FORM = new RegExp(
  `${WEEKDAY_RE}\\s*\\((\\d{1,2})(?:/(\\d{1,2}))?(?:/(\\d{2,4}))?\\)`,
  'giu',
);

function normalizeWeekday(raw) {
  const value = raw.toLowerCase().replace('terca', 'terça').replace('sabado', 'sábado');
  return WEEKDAYS.indexOf(value);
}

function normalizeMonth(raw) {
  return MONTHS.indexOf(raw.toLowerCase().replace('marco', 'março'));
}

function validDate(year, monthIndex, day) {
  const date = new Date(Date.UTC(year, monthIndex, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== monthIndex || date.getUTCDate() !== day) {
    return null;
  }
  return date;
}

// Sem ano explícito, usa o ano da data de referência; se a data resultante
// ficar mais de 60 dias depois da referência, assume o ano anterior.
function resolveYear(monthIndex, day, reference) {
  const year = reference.getUTCFullYear();
  const candidate = validDate(year, monthIndex, day);
  if (candidate && candidate.getTime() - reference.getTime() > 60 * 86400000) return year - 1;
  return year;
}

function fullYear(raw) {
  if (!raw) return null;
  const value = Number(raw);
  return raw.length === 2 ? 2000 + value : value;
}

function toIso(date) {
  return date.toISOString().slice(0, 10);
}

/**
 * @param {string} text texto puro (sem HTML)
 * @param {Date|string} referenceDate data de referência (publicação ou cadastro)
 * @returns {Array<{trecho:string,data:string,diaCitado:string,diaCorreto:string,coerente:boolean}>}
 */
export function checkWeekdays(text, referenceDate) {
  const reference = referenceDate instanceof Date ? referenceDate : new Date(referenceDate);
  if (!text || Number.isNaN(reference.getTime())) return [];
  const results = [];

  for (const match of text.matchAll(LONG_FORM)) {
    const weekday = normalizeWeekday(match[1]);
    const day = Number(match[2]);
    const month = normalizeMonth(match[3]);
    const year = fullYear(match[4]) ?? resolveYear(month, day, reference);
    const date = validDate(year, month, day);
    if (weekday < 0 || month < 0 || !date) continue;
    results.push(describe(match, weekday, date));
  }

  for (const match of text.matchAll(SHORT_FORM)) {
    const weekday = normalizeWeekday(match[1]);
    const day = Number(match[2]);
    let month = match[3] ? Number(match[3]) - 1 : reference.getUTCMonth();
    let year = fullYear(match[4]);
    if (year === null) {
      if (!match[3] && day > reference.getUTCDate() + 7) month -= 1; // "(28)" citado no início do mês seguinte
      if (month < 0) { month = 11; year = reference.getUTCFullYear() - 1; }
      year ??= resolveYear(month, day, reference);
    }
    const date = validDate(year, month, day);
    if (weekday < 0 || !date) continue;
    results.push(describe(match, weekday, date));
  }

  return results;
}

function describe(match, weekday, date) {
  const actual = date.getUTCDay();
  return {
    trecho: match[0],
    data: toIso(date),
    diaCitado: WEEKDAYS[weekday],
    diaCorreto: WEEKDAYS[actual],
    coerente: weekday === actual,
  };
}

export function inconsistentWeekdays(text, referenceDate) {
  return checkWeekdays(text, referenceDate).filter((item) => !item.coerente);
}
