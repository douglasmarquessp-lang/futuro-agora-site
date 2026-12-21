// Script de recuperação de datas: dry-run, hash, aplicação, auditoria e reversão, só em banco descartável.
// Uso: DATABASE_URL=postgresql://...@127.0.0.1:porta/dates_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/editorial-dates-recover.e2e.mjs
import assert from 'node:assert/strict';
import { readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import { applyPlan, buildReport, CONFIRMATION, requireConfirmation, rollbackPlan, validatePlan } from '../scripts/editorial-dates/recover.mjs';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);
const db = new PrismaClient();
const suffix = randomUUID().slice(0, 8);
const slug = (name) => `e2e-datas-${name}-${suffix}`;
const rollbackFile = join(tmpdir(), `reversao-${suffix}.json`);
const now = new Date();
const hoursAgo = (hours) => new Date(now.getTime() - hours * 60 * 60 * 1000);

try {
  // Acervo sem linha de publicação (como os 66 artigos legados), um confirmado e um rascunho.
  const legacy = await db.article.create({ data: { slug: slug('legado'), title: 'Legado', excerpt: 'r', content: 'c', category: '🎮Games', createdAt: hoursAgo(500) } });
  const second = await db.article.create({ data: { slug: slug('segundo'), title: 'Segundo', excerpt: 'r', content: 'c', category: '🎮Games', createdAt: hoursAgo(400) } });
  const confirmed = await db.article.create({ data: { slug: slug('confirmado'), title: 'Confirmado', excerpt: 'r', content: 'c', category: '🎮Games' } });
  const draft = await db.article.create({ data: { slug: slug('rascunho'), title: 'Rascunho', excerpt: 'r', content: 'c', category: '🎮Games', published: false, createdAt: hoursAgo(300) } });
  await db.articlePublication.deleteMany({ where: { articleId: { in: [legacy.id, second.id] } } });
  const before = await db.article.findMany({ where: { slug: { contains: suffix } }, orderBy: { slug: 'asc' } });
  const original = (await db.articlePublication.findUnique({ where: { articleId: confirmed.id } })).publishedAt;

  const evidence = 'Campanha sintética da newsletter enviada na data indicada';
  const entries = validatePlan({ entradas: [
    { slug: slug('legado'), field: 'publishedAt', value: hoursAgo(499).toISOString(), classification: 'confirmada', evidence },
    { slug: slug('legado'), field: 'editedAt', value: hoursAgo(450).toISOString(), classification: 'confirmada', evidence },
    { slug: slug('segundo'), field: 'publishedAt', value: hoursAgo(399).toISOString(), classification: 'provavel', evidence },
    { slug: slug('confirmado'), field: 'publishedAt', value: hoursAgo(1).toISOString(), classification: 'confirmada', evidence },
    { slug: slug('rascunho'), field: 'publishedAt', value: hoursAgo(299).toISOString(), classification: 'confirmada', evidence },
    { slug: slug('inexistente'), field: 'publishedAt', value: hoursAgo(10).toISOString(), classification: 'confirmada', evidence },
  ] });
  assert.throws(() => validatePlan({ entradas: [{ slug: 'x', field: 'publishedAt', value: 'ontem', classification: 'confirmada', evidence }] }), /ISO/);
  assert.throws(() => validatePlan({ entradas: [{ slug: 'x', field: 'publishedAt', value: now.toISOString(), classification: 'confirmada', evidence: 'curta' }] }), /evidência/);

  // Dry-run: nada muda.
  const report = await buildReport(db, entries, now);
  const action = (name, field = 'publishedAt') => report.items.find((item) => item.slug === slug(name) && item.field === field);
  assert.equal(action('legado').action, 'aplicar');
  assert.equal(action('legado', 'editedAt').action, 'aplicar', 'editedAt validado contra a publicação planejada');
  assert.match(action('segundo').reason, /provavel/);
  assert.match(action('confirmado').reason, /nunca sobrescreve/);
  assert.match(action('rascunho').reason, /não publicado/);
  assert.match(action('inexistente').reason, /não encontrado/);
  assert.equal(report.totals.aplicar, 2);
  assert.deepEqual(await db.article.findMany({ where: { slug: { contains: suffix } }, orderBy: { slug: 'asc' } }), before);
  assert.equal(await db.articleDateAudit.count({ where: { articleId: legacy.id } }), 0);
  console.log('OK dry-run com relatório de evidências e sem gravação');

  // Confirmações obrigatórias.
  assert.throws(() => requireConfirmation({ DATABASE_URL: process.env.DATABASE_URL }), /EDITORIAL_DATES_CONFIRM/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: 'postgresql://u@ep-exemplo.neon.tech/neondb', EDITORIAL_DATES_CONFIRM: CONFIRMATION }), /loopback/);
  requireConfirmation({ DATABASE_URL: process.env.DATABASE_URL, EDITORIAL_DATES_CONFIRM: CONFIRMATION });
  await assert.rejects(applyPlan(db, entries, 'hash-errado', { now }), /hash do plano mudou/);
  assert.equal(await db.articlePublication.count({ where: { articleId: legacy.id } }), 0);
  console.log('OK aplicação exige confirmação, banco local ou autorização e o hash revisado');

  // Aplicação.
  const { writeFile } = await import('node:fs/promises');
  await applyPlan(db, entries, report.hash, { now, onRollback: (rollback) => writeFile(rollbackFile, JSON.stringify(rollback), { flag: 'wx' }) });
  const applied = await db.article.findUnique({ where: { id: legacy.id }, include: { publication: true, editorialEdit: true } });
  assert.equal(applied.publication.publishedAt.toISOString(), action('legado').value);
  assert.equal(applied.editorialEdit.editedAt.toISOString(), action('legado', 'editedAt').value);
  assert.equal(applied.updatedAt.toISOString(), before.find(({ id }) => id === legacy.id).updatedAt.toISOString(), 'linha do artigo intacta');
  assert.equal(await db.articlePublication.count({ where: { articleId: second.id } }), 0, 'provável não é aplicada');
  assert.equal((await db.articlePublication.findUnique({ where: { articleId: confirmed.id } })).publishedAt.toISOString(), original.toISOString());
  const audits = await db.articleDateAudit.findMany({ where: { articleId: legacy.id }, orderBy: { field: 'asc' } });
  assert.deepEqual(audits.map(({ field, source, evidence: text }) => [field, source, text]), [['editedAt', 'script', evidence], ['publishedAt', 'script', evidence]]);
  // Reaplicar o mesmo plano não faz nada: o hash mudou porque as datas já existem.
  await assert.rejects(applyPlan(db, entries, report.hash, { now }), /hash do plano mudou/);
  assert.equal((await buildReport(db, entries, now)).totals.aplicar, 0);
  console.log('OK aplicação transacional só das confirmadas, com auditoria e sem sobrescrever');

  // Reversão.
  const rollback = JSON.parse(await readFile(rollbackFile, 'utf8'));
  assert.equal(rollback.entries.length, 2);
  const results = await rollbackPlan(db, rollback);
  assert.deepEqual(results.map(({ action: done }) => done), ['revertido', 'revertido']);
  assert.equal(await db.articlePublication.count({ where: { articleId: legacy.id } }), 0, 'linha inexistente antes volta a não existir');
  assert.equal(await db.articleEditorialEdit.count({ where: { articleId: legacy.id } }), 0);
  assert.equal(await db.articleDateAudit.count({ where: { articleId: legacy.id, source: 'reversao' } }), 2);
  const again = await rollbackPlan(db, rollback);
  assert.ok(again.every(({ action: done }) => done === 'ignorar'), 'reversão repetida não altera dados');
  console.log('OK reversão restaura o estado anterior e é idempotente');
} finally {
  await db.article.deleteMany({ where: { slug: { contains: suffix } } });
  await rm(rollbackFile, { force: true });
  await db.$disconnect();
}
