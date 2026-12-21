// Resumo de reserva para matérias sem "excerpt". Nunca cria texto: usa a descrição SEO
// escrita pelo autor ou, na falta dela, o primeiro parágrafo da própria matéria.
// Módulo sem dependências, importável pelos testes do Node.

export type SummarySource = 'resumo' | 'descricao-seo' | 'primeiro-paragrafo' | 'vazio';
export const SUMMARY_MAX = 300;
export const META_DESCRIPTION_MAX = 160;

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };

function decodeEntities(text: string) {
  return text.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (match, entity: string) => {
    const key = entity.toLowerCase();
    if (key.startsWith('#x')) return String.fromCodePoint(parseInt(key.slice(2), 16));
    if (key.startsWith('#')) return key === '#39' ? "'" : String.fromCodePoint(Number(key.slice(1)));
    return ENTITIES[key] ?? match;
  });
}

const clean = (text: string) => decodeEntities(text).replace(/\s+/g, ' ').trim();

// Parágrafos de texto corrido, em HTML ou Markdown, sem títulos, listas, tabelas e imagens.
export function contentParagraphs(content: string) {
  if (/<p[\s>]/i.test(content)) {
    return [...content.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi)]
      .map(([, inner]) => clean(inner.replace(/<[^>]+>/g, ' ')));
  }
  return content.split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block && !/^(#{1,6}\s|[-*+]\s|\d+\.\s|\||>|!\[|<)/.test(block))
    .map((block) => clean(block
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/(\*\*|__|\*|_|`)/g, '')));
}

// Corta no limite de palavras, sem quebrar palavra, com reticências quando encurta.
export function truncateWords(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const boundary = cut.lastIndexOf(' ');
  return `${(boundary > max * 0.6 ? cut.slice(0, boundary) : cut).replace(/[\s,;:.—–-]+$/, '')}…`;
}

export function articleSummary(article: { excerpt?: string | null; metaDescription?: string | null; content?: string | null }) {
  const excerpt = clean(article.excerpt ?? '');
  if (excerpt) return { text: excerpt, source: 'resumo' as SummarySource };
  const description = clean(article.metaDescription ?? '');
  if (description) return { text: truncateWords(description, SUMMARY_MAX), source: 'descricao-seo' as SummarySource };
  const paragraph = contentParagraphs(article.content ?? '').find((text) => text.length >= 60);
  if (paragraph) return { text: truncateWords(paragraph, SUMMARY_MAX), source: 'primeiro-paragrafo' as SummarySource };
  return { text: '', source: 'vazio' as SummarySource };
}

// Descrição para <meta name="description">, Open Graph e JSON-LD: a descrição SEO do autor
// tem prioridade; o resumo vem em seguida; o primeiro parágrafo é o último recurso.
export function articleDescription(article: { excerpt?: string | null; metaDescription?: string | null; content?: string | null }) {
  const description = clean(article.metaDescription ?? '');
  if (description) return description;
  const summary = articleSummary({ ...article, metaDescription: null });
  return summary.source === 'primeiro-paragrafo' ? truncateWords(summary.text, META_DESCRIPTION_MAX) : summary.text;
}
