import { unstable_cache } from 'next/cache';
import { ARTICLE_LIST_TAG } from './article-list';
import { CATEGORIES, groupStoredCategories } from './categories';
import { db } from './db';

// Grafias de categoria usadas por matérias públicas, com a contagem de cada uma.
export const loadPublishedCategoryValues = unstable_cache(async () => {
  const rows = await db.article.groupBy({ by: ['category'], where: { published: true }, _count: { _all: true } });
  return rows.map((row) => ({ value: row.category, count: row._count._all }));
}, ['published-category-values'], { tags: [ARTICLE_LIST_TAG], revalidate: 3600 });

// Valores exatos do banco que pertencem à categoria. Usados em um filtro "in", nunca por trecho.
export async function storedValuesForCategory(slug: string) {
  const values = await loadPublishedCategoryValues();
  return groupStoredCategories(values.map(({ value }) => value)).get(slug) ?? [];
}

// Categorias com pelo menos uma matéria pública: só essas são indexáveis e entram no sitemap.
export async function indexableCategories() {
  const values = await loadPublishedCategoryValues();
  const groups = groupStoredCategories(values.filter(({ count }) => count > 0).map(({ value }) => value));
  return CATEGORIES.filter(({ slug }) => groups.has(slug));
}
