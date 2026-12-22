import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  CATEGORIES, CATEGORY_VALUES, categoryBySlug, categoryForName, categoryPath, groupStoredCategories, normalizeCategory,
} from '../src/lib/categories.ts';

// Grafias encontradas no inventário de produção (somente leitura, 21/12/2026).
const production = {
  'Ciência': 'ciencia-e-espaco',
  'Inteligência Artificial': 'inteligencia-artificial',
  '🇧🇷Brasil': 'brasil',
  '🇧🇷Brasil ': 'brasil',
  '🌌Ciência e Espaço': 'ciencia-e-espaco',
  '🌌Ciência e Espaço ': 'ciencia-e-espaco',
  '🎮Games': 'games',
  '💡Inovação ': 'inovacao',
  '💻 Tecnologia ': 'tecnologia',
  '💻Tecnologia ': 'tecnologia',
  '🤖Inteligência Artificial': 'inteligencia-artificial',
};

test('associa todas as grafias de produção à categoria permanente', () => {
  for (const [value, slug] of Object.entries(production)) assert.equal(categoryForName(value)?.slug, slug, JSON.stringify(value));
  for (const value of CATEGORY_VALUES) assert.ok(categoryForName(value), value);
});

test('usa correspondência exata normalizada, sem trechos de texto', () => {
  assert.equal(normalizeCategory('  🌌Ciência   e Espaço '), 'ciencia e espaco');
  for (const value of ['IA', 'ia', 'Ciên', 'Tecnologia e Games', 'Inteligência', 'Categoria Legada', '', '🤖']) {
    assert.equal(categoryForName(value), undefined, value);
  }
  assert.equal(categoryForName('TECNOLOGIA')?.slug, 'tecnologia');
  assert.equal(categoryForName('inovacao')?.slug, 'inovacao');
});

test('gera caminhos estáveis e únicos', () => {
  assert.equal(new Set(CATEGORIES.map(({ slug }) => slug)).size, CATEGORIES.length);
  for (const { slug } of CATEGORIES) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(categoryBySlug(slug)?.slug, slug);
  }
  assert.equal(categoryBySlug('Tecnologia'), undefined);
  assert.equal(categoryPath('games'), '/categoria/games');
  assert.equal(categoryPath('games', 1), '/categoria/games');
  assert.equal(categoryPath('games', 3), '/categoria/games?page=3');
});

test('agrupa os valores do banco sem incluir categorias desconhecidas', () => {
  const groups = groupStoredCategories([...Object.keys(production), 'Categoria Legada']);
  assert.deepEqual(groups.get('tecnologia'), ['💻 Tecnologia ', '💻Tecnologia ']);
  assert.deepEqual(groups.get('ciencia-e-espaco'), ['Ciência', '🌌Ciência e Espaço', '🌌Ciência e Espaço ']);
  assert.equal([...groups.values()].flat().includes('Categoria Legada'), false);
});
