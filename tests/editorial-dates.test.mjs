import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  EDITORIAL_DATE_MESSAGES, editorialDateError, formatEditorialDate, formatEditorialDateTime, listingDate, parseEditorialInput, toEditorialInputValue,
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

test('formulário de datas editoriais exige confirmação, evidência e regras consistentes', async () => {
  const { readEditorialDateForm } = await import('../src/lib/editorial-date-form.ts');
  const now = new Date('2026-12-21T12:00:00Z');
  const current = { createdAt: new Date('2026-07-02T09:49:04.715Z'), published: true, publishedAt: null, editedAt: null };
  const form = (fields) => {
    const data = new FormData();
    for (const [key, value] of Object.entries({ confirmDates: 'on', evidence: 'Campanha da newsletter de 02/07/2026', ...fields })) {
      if (value !== undefined) data.set(key, value);
    }
    return data;
  };
  assert.deepEqual(readEditorialDateForm(form({ confirmDates: undefined, publishedAt: '2026-07-02T08:00', editedAt: '' }), current, now), { ok: false, error: 'confirmacao' });
  assert.deepEqual(readEditorialDateForm(form({ evidence: 'curta', publishedAt: '2026-07-02T08:00', editedAt: '' }), current, now), { ok: false, error: 'evidencia' });
  assert.deepEqual(readEditorialDateForm(form({ publishedAt: '02/07/2026', editedAt: '' }), current, now), { ok: false, error: 'formato' });
  assert.deepEqual(readEditorialDateForm(form({ publishedAt: '', editedAt: '' }), current, now), { ok: false, error: 'sem-alteracao' });
  // 06:00 em São Paulo = 09:00 UTC, antes do cadastro (09:49 UTC).
  const early = readEditorialDateForm(form({ publishedAt: '2026-07-02T06:00', editedAt: '' }), current, now);
  assert.equal(early.error, 'regra');
  assert.match(EDITORIAL_DATE_MESSAGES[early.rule], /anterior ao cadastro/);
  assert.equal(readEditorialDateForm(form({ publishedAt: '2026-12-22T10:00', editedAt: '' }), current, now).error, 'regra');
  assert.deepEqual(
    readEditorialDateForm(form({ publishedAt: '2026-07-02T08:00', editedAt: '' }), { ...current, published: false }, now),
    { ok: false, error: 'rascunho' },
  );

  const ok = readEditorialDateForm(form({ publishedAt: '2026-07-02T08:00', editedAt: '' }), current, now);
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.changes, [{ field: 'publishedAt', previousValue: null, newValue: new Date('2026-07-02T11:00:00Z') }]);

  // Campo intacto mantém a precisão gravada (milissegundos) e não gera alteração.
  const confirmed = { ...current, publishedAt: new Date('2026-12-13T14:36:59.408Z'), editedAt: new Date('2026-12-13T14:42:08.727Z') };
  const removal = readEditorialDateForm(form({ publishedAt: '2026-12-13T11:36', editedAt: '2026-12-13T11:42', removeEditedAt: 'on' }), confirmed, now);
  assert.deepEqual(removal.changes, [{ field: 'editedAt', previousValue: confirmed.editedAt, newValue: null }]);
  assert.equal(removal.publishedAt, confirmed.publishedAt);
});

test('publicação já gravada e não alterada não bloqueia a correção da atualização', async () => {
  const { readEditorialDateForm } = await import('../src/lib/editorial-date-form.ts');
  const now = new Date('2026-12-21T12:00:00Z');
  const current = { createdAt: new Date('2026-12-10T12:00:00Z'), published: true, publishedAt: new Date('2026-12-09T12:00:00Z'), editedAt: null };
  const data = new FormData();
  for (const [key, value] of Object.entries({ confirmDates: 'on', evidence: 'Evidência sintética suficiente', publishedAt: '2026-12-09T09:00', editedAt: '2026-12-15T09:00' })) data.set(key, value);
  assert.equal(readEditorialDateForm(data, current, now).ok, true);
  data.set('publishedAt', '2026-12-09T08:00');
  assert.equal(readEditorialDateForm(data, current, now).error, 'regra');
});

test('data do topo: dia completo no horário de Brasília, inclusive na virada do dia e do ano', async () => {
  const { formatEditorialLongDate } = await import('../src/lib/editorial-dates.ts');
  assert.equal(formatEditorialLongDate('2026-12-29T15:00:00Z'), 'terça-feira, 29 de dezembro de 2026');
  assert.equal(formatEditorialLongDate('2027-01-01T02:59:59Z'), 'quinta-feira, 31 de dezembro de 2026');
  assert.equal(formatEditorialLongDate('2027-01-01T03:00:00Z'), 'sexta-feira, 1 de janeiro de 2027');
});
