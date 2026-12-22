// Decodificação de entidades HTML sem exceções, conforme as regras de referências
// numéricas do padrão HTML (WHATWG, "numeric character reference end state"):
// - zero, surrogates (U+D800–U+DFFF) e valores acima de U+10FFFF viram U+FFFD;
// - 0x80–0x9F usam o mapeamento do Windows-1252 (ex.: &#150; → "–");
// - entidades desconhecidas ou incompletas (sem ";") ficam como estão.
// Módulo puro, usado pelo site e pelo verificador de SEO.

export const REPLACEMENT_CHARACTER = '\uFFFD';

const NAMED: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0',
  ndash: '–', mdash: '—', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
  laquo: '«', raquo: '»', copy: '©', reg: '®', trade: '™', deg: '°', middot: '·', bull: '•', euro: '€',
};

const WINDOWS_1252: Record<number, number> = {
  0x80: 0x20ac, 0x82: 0x201a, 0x83: 0x0192, 0x84: 0x201e, 0x85: 0x2026, 0x86: 0x2020, 0x87: 0x2021,
  0x88: 0x02c6, 0x89: 0x2030, 0x8a: 0x0160, 0x8b: 0x2039, 0x8c: 0x0152, 0x8e: 0x017d, 0x91: 0x2018,
  0x92: 0x2019, 0x93: 0x201c, 0x94: 0x201d, 0x95: 0x2022, 0x96: 0x2013, 0x97: 0x2014, 0x98: 0x02dc,
  0x99: 0x2122, 0x9a: 0x0161, 0x9b: 0x203a, 0x9c: 0x0153, 0x9e: 0x017e, 0x9f: 0x0178,
};

// Converte um código numérico em texto sem nunca lançar RangeError.
export function codePointToText(point: number) {
  if (!Number.isSafeInteger(point) || point <= 0 || point > 0x10ffff) return REPLACEMENT_CHARACTER;
  if (point >= 0xd800 && point <= 0xdfff) return REPLACEMENT_CHARACTER;
  return String.fromCodePoint(WINDOWS_1252[point] ?? point);
}

// Limite de dígitos evita converter números gigantes; acima disso o valor já é inválido.
const ENTITY = /&(#[xX][0-9a-fA-F]{1,16}|#[0-9]{1,16}|[a-zA-Z][a-zA-Z0-9]{1,31});/g;

export function decodeHtmlEntities(value: string) {
  return String(value ?? '').replace(ENTITY, (match, entity: string) => {
    if (entity[0] === '#') {
      const hex = entity[1] === 'x' || entity[1] === 'X';
      return codePointToText(parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10));
    }
    return NAMED[entity] ?? NAMED[entity.toLowerCase()] ?? match;
  });
}

// Remove surrogates soltos que já estejam no texto (ex.: conteúdo colado corrompido),
// para que JSON-LD, RSS e metadados sejam sempre Unicode válido.
export function toWellFormed(value: string) {
  return String(value ?? '').replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, REPLACEMENT_CHARACTER);
}
