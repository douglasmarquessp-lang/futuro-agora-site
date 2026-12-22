import { CATEGORY_VALUES } from './categories.ts';

function field(form: FormData, name: string, max: number, required = false, trim = true) {
  const values = form.getAll(name);
  if (values.length === 0) return required ? null : '';
  const [value] = values;
  if (values.length !== 1 || typeof value !== 'string' || value.length > max || value.includes('\0')) return null;
  if (required && !value.trim()) return null;
  return trim ? value.trim() : value;
}

function checkbox(form: FormData, name: string) {
  const values = form.getAll(name);
  if (values.length === 0) return false;
  return values.length === 1 && values[0] === 'on' ? true : null;
}

export function articleId(form: FormData) {
  return field(form, 'id', 128, false, false);
}

function validCover(url: string) {
  if (!url) return true;
  if (/[\s\u0000-\u001f\u007f\\]/.test(url)) return false;
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  try {
    const parsed = new URL(url);
    return /^(https?):$/.test(parsed.protocol) && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

// Novas matérias usam uma categoria padronizada. Uma matéria existente pode manter a grafia
// gravada, byte a byte, para não alterar o registro nem a data de edição editorial.
export function validCategory(value: string, existingCategory?: string) {
  return CATEGORY_VALUES.includes(value) || (existingCategory !== undefined && value === existingCategory);
}

export function readArticleForm(form: FormData, existingSlug?: string, existingCategory?: string) {
  const title = field(form, 'title', 500, true);
  const slug = field(form, 'slug', 240, true);
  const excerpt = field(form, 'excerpt', 5000, true);
  const content = field(form, 'content', 250_000, true, false);
  const category = field(form, 'category', 120, true, false);
  const emoji = field(form, 'emoji', 64, true);
  const imageUrl = field(form, 'imageUrl', 2048);
  const authorName = field(form, 'authorName', 200);
  const metaDescription = field(form, 'metaDescription', 500);
  const readTime = field(form, 'readTime', 64, true);
  const published = checkbox(form, 'published');
  const isFeatured = checkbox(form, 'isFeatured');
  const isTrending = checkbox(form, 'isTrending');

  if (!title || !slug || !excerpt || !content || !category || !emoji || !readTime ||
      imageUrl === null || authorName === null || metaDescription === null ||
      published === null || isFeatured === null || isTrending === null) return null;

  if (slug !== existingSlug && (!/^[\p{L}\p{N}\p{M}._~-]+$/u.test(slug) || slug === '.' || slug === '..')) return null;
  if (!validCover(imageUrl)) return null;
  if (!validCategory(category, existingCategory)) return null;

  return {
    title, slug, excerpt, content, category, emoji, readTime, published, isFeatured, isTrending,
    imageUrl: imageUrl || null,
    authorName: authorName || 'Douglas Marques',
    metaDescription: metaDescription || null,
  };
}
