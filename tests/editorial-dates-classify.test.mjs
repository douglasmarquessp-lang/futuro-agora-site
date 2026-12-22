import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { classifyArticle, classifyInventory, parseTextDate } from '../scripts/editorial-dates/classify-lib.mjs';

const base = { published: true, hasPublicationRow: false, publishedAt: null, editedAt: null, textDates: [], coverDate: null };

test('datas citadas no texto', () => {
  assert.deepEqual(parseTextDate('1º de julho de 2025', 2026), { day: 1, month: 7, year: 2025, inferredYear: false });
  assert.deepEqual(parseTextDate('20 de agosto', 2026), { day: 20, month: 8, year: 2026, inferredYear: true });
  assert.equal(parseTextDate('20 de agostinho', 2026), null);
});

test('somente o gatilho de publicação confirma uma data', () => {
  const confirmed = classifyArticle({ ...base, hasPublicationRow: true, createdAt: '2026-12-13T14:36:59.232Z', publishedAt: '2026-12-13T14:36:59.408Z' });
  assert.equal(confirmed.status, 'confirmada');
  assert.equal(confirmed.publishedAt, '2026-12-13T14:36:59.408Z');
});

test('cadastro anterior aos rascunhos é provável; o resto é desconhecido, sem data inventada', () => {
  const early = classifyArticle({ ...base, createdAt: '2026-07-02T09:49:04.715Z', updatedAt: '2026-12-11T02:49:47.677Z' });
  assert.equal(early.status, 'provavel');
  assert.match(early.evidence.join(' '), /updatedAt descartado/);
  const later = classifyArticle({ ...base, createdAt: '2026-07-02T22:25:54.140Z' });
  assert.equal(later.status, 'desconhecida');
  assert.equal(later.publishedAt, null);
  assert.equal(later.lowerBound, '2026-07-02T22:25:54.140Z');
  const draftTracked = classifyArticle({ ...base, hasPublicationRow: true, createdAt: '2026-07-01T00:00:00Z' });
  assert.equal(draftTracked.status, 'desconhecida', 'linha sem data não vira provável');
});

test('alertas para datas do texto ou da capa posteriores ao cadastro', () => {
  const result = classifyArticle({ ...base, createdAt: '2026-08-15T11:49:09.156Z', textDates: ['20 de agosto', '1º de agosto'], coverDate: '2026/09' });
  assert.equal(result.flags.length, 2);
  assert.match(result.flags[0], /20 de agosto/);
  assert.match(result.flags[1], /2026\/09/);
});

test('inventário de produção: 3 confirmadas, 1 provável, 65 desconhecidas', async () => {
  const inventory = JSON.parse(await readFile(new URL('../docs/auditoria-seo/fase3-producao-datas.json', import.meta.url), 'utf8'));
  const { totals, rows } = classifyInventory(inventory.artigos);
  assert.deepEqual(totals, { confirmada: 3, provavel: 1, desconhecida: 65 });
  assert.equal(rows.find((row) => row.status === 'provavel').slug, 'bmw-m4-alto-desempenho');
});
