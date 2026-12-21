import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  editorialDateError, formatEditorialDate, formatEditorialDateTime, listingDate, parseEditorialInput, toEditorialInputValue,
} from '../src/lib/editorial-dates.ts';
import { pageHref, pageNumber, pageParam } from '../src/lib/pagination.ts';

test('datas editoriais são exibidas no fuso de São Paulo', () => {
  // 02:30 UTC de 14/12 ainda é 13/12 em São Paulo (UTC-3).
  assert.equal(formatEditorialDate('2026-12-14T02:30:00Z'), '13/12/2026');
  assert.equal(formatEditorialDateTime('2026-12-13T14:36:59.408Z'), '13/12/2026 às 11:36');
  assert.equal(toEditorialInputValue(new Date('2026-12-13T14:36:59.408Z')), '2026-12-13T11:36');
  assert.equal(toEditorialInputValue(null), '');
});

test('entrada do painel é interpretada como horário de São Paulo, inclusive com horário de verão antigo', () => {
  assert.equal(parseEditorialInput('2026-12-13T11:36')?.toISOString(), '2026-12-13T14:36:00.000Z');
  // Janeiro de 2018 tinha horário de verão (UTC-2).
  assert.equal(parseEditorialInput('2018-01-15T12:00')?.toISOString(), '2018-01-15T14:00:00.000Z');
  // 04/11/2018 00:30 não existiu: o relógio saltou de 00:00 para 01:00.
  assert.equal(parseEditorialInput('2018-11-04T00:30'), null);
  for (const invalid of ['', '2026-02-30T10:00', '2026-12-13 11:36', '2026-12-13T24:00', 'amanhã']) {
    assert.equal(parseEditorialInput(invalid), null, invalid);
  }
  const value = '2026-07-02T06:49';
  assert.equal(toEditorialInputValue(parseEditorialInput(value)), value);
});

test('validação rejeita datas futuras, inconsistentes ou anteriores ao cadastro', () => {
  const now = new Date('2026-12-21T12:00:00Z');
  const createdAt = new Date('2026-07-02T09:49:04Z');
  const check = (publishedAt, editedAt = null) => editorialDateError({ publishedAt, editedAt, createdAt, now });
  assert.equal(check(new Date('2026-07-02T10:00:00Z')), null);
  assert.equal(check(new Date('2026-07-02T10:00:00Z'), new Date('2026-07-03T10:00:00Z')), null);
  assert.match(check(new Date('2026-12-21T12:10:00Z')), /futuro/);
  assert.equal(check(new Date('2026-12-21T12:04:00Z')), null, 'tolerância de relógio de 5 minutos');
  assert.match(check(new Date('2026-07-01T10:00:00Z')), /anterior ao cadastro/);
  assert.match(check(new Date('1999-12-31T10:00:00Z')), /anterior a 2000|anterior ao cadastro/);
  assert.match(check(new Date('invalid')), /inválida/);
  assert.match(check(null, new Date('2026-07-03T10:00:00Z')), /publicação antes/);
  assert.match(check(new Date('2026-07-03T10:00:00Z'), new Date('2026-07-03T10:00:00Z')), /posterior/);
  assert.match(check(new Date('2026-07-03T10:00:00Z'), new Date('2026-12-22T10:00:00Z')), /futuro/);
});

test('listagens distinguem publicação confirmada de data de cadastro', () => {
  const createdAt = '2026-07-02T09:49:04Z';
  assert.deepEqual(listingDate({ createdAt, publication: null }), { label: 'Cadastrado em', date: new Date(createdAt) });
  assert.deepEqual(listingDate({ createdAt }), { label: 'Cadastrado em', date: new Date(createdAt) });
  assert.deepEqual(
    listingDate({ createdAt, publication: { publishedAt: '2026-12-13T14:36:59Z' } }),
    { label: 'Publicado em', date: new Date('2026-12-13T14:36:59Z') },
  );
});

test('paginação estrita para páginas indexáveis', () => {
  assert.equal(pageParam(undefined), 1);
  assert.equal(pageParam('1'), 'canonical');
  assert.equal(pageParam('2'), 2);
  for (const invalid of ['0', '-1', 'abc', '01', '2.5', '', '9999999', ['2', '3']]) {
    assert.equal(pageParam(invalid), 'invalid', String(invalid));
  }
  assert.equal(pageNumber('abc'), 1);
  assert.equal(pageNumber('3'), 3);
  assert.equal(pageHref('/categoria/games', 1), '/categoria/games');
  assert.equal(pageHref('/categoria/games', 2), '/categoria/games?page=2');
  assert.equal(pageHref('/pesquisa', 2, { q: 'ia' }), '/pesquisa?q=ia&page=2');
});
