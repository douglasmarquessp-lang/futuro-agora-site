import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import { sanitizeArticleHtml } from './article-html';

export async function cmsHtml(source: string, format: 'html' | 'markdown' | 'legacy') {
  if (format === 'markdown') return sanitizeArticleHtml(await marked.parse(source));
  if (format === 'legacy' && !/<\/?[a-z][^>]*>/i.test(source)) {
    const escaped = source.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    return escaped.split(/\n\s*\n/).map((paragraph) => `<p>${paragraph.replaceAll('\n', '<br>')}</p>`).join('');
  }
  return sanitizeArticleHtml(source);
}

export function wordCount(html: string) {
  const text = sanitizeHtml(html.replace(/<\/?(?:p|h[1-6]|li|td|th|div|br|blockquote)\b[^>]*>/gi, ' '), {
    allowedTags: [], allowedAttributes: {},
  }).replace(/&(?:[a-z]+|#\d+|#x[\da-f]+);/gi, ' ');
  return Array.from(new Intl.Segmenter('pt-BR', { granularity: 'word' }).segment(text)).filter((part) => part.isWordLike).length;
}
