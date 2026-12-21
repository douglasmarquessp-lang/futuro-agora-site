// Script de recuperação de datas: dry-run, validação conjunta, hash, aplicação, auditoria,
// reversão vinculada ao banco e retenção da trilha. Só em banco descartável.
// Uso: DATABASE_URL=postgresql://...@127.0.0.1:porta/dates_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/editorial-dates-recover.e2e.mjs
import assert from 'node:assert/strict';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import {
  applyPlan, buildReport, CONFIRMATION, databaseIdentity, requireConfirmation, rollbackPlan, sealRollback, validatePlan, verifyRollback,
} from '../scripts/editorial-dates/recover.mjs';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);
const db = new PrismaClient();
const suffix = randomUUID().slice(0, 8);
const slug = (name) => `e2e-datas-${name}-${suffix}`;
const rollbackFile = join(tmpdir(), `reversao-${suffix}.json`);
const now = new Date();
const hoursAgo = (hours) => new Date(now.getTime() - hours * 60 * 60 * 1000);
const iso = (hours) => hoursAgo(hours).toISOString();
const evidence = 'Campanha sintética da newsletter enviada na data indicada';
const create = async (name, data = {}, keepPublication = false) => {
  const article = await db.article.create({ data: { slug: slug(name), title: name, excerpt: 'r', content: 'c', category: '🎮Games', createdAt: hoursAgo(500), ...data } });
  if (!keepPublication) await db.articlePublication.deleteMany({ where: { articleId: article.id } });
  return article;
};
const entry = (name, field, value, classification = 'confirmada') => ({ slug: slug(name), field, value, classification, evidence });

try {
  const legacy = await create('legado');
  await create('segundo');
  const confirmed = await create('confirmado', { createdAt: now }, true);
  await create('rascunho', { published: false });
  await create('pub-futura');
  await create('pub-provavel');
  await create('edit-antes');
  const editedFirst = await create('edit-existente');
  await db.articleEditorialEdit.create({ data: { articleId: editedFirst.id, editedAt: hoursAgo(480) } });
  const before = await db.article.findMany({ where: { slug: { contains: suffix } }, orderBy: { slug: 'asc' } });
  const original = (await db.articlePublication.findUnique({ where: { articleId: confirmed.id } })).publishedAt;

  const entries = validatePlan({ entradas: [
    entry('legado', 'publishedAt', iso(499)),
    entry('legado', 'editedAt', iso(450)),
    entry('segundo', 'publishedAt', iso(399), 'provavel'),
    entry('confirmado', 'publishedAt', iso(1)),
    entry('confirmado', 'editedAt', new Date(now.getTime() + 60_000).toISOString()),
    entry('rascunho', 'publishedAt', iso(299)),
    entry('inexistente', 'publishedAt', iso(10)),
    // Publicação rejeitada (futura) não pode arrastar a atualização.
    entry('pub-futura', 'publishedAt', new Date(now.getTime() + 48 * 3600_000).toISOString()),
    entry('pub-futura', 'editedAt', iso(10)),
    // Publicação só provável: a atualização confirmada fica sem base.
    entry('pub-provavel', 'publishedAt', iso(490), 'provavel'),
    entry('pub-provavel', 'editedAt', iso(10)),
    // Atualização anterior à publicação planejada.
    entry('edit-antes', 'publishedAt', iso(300)),
    entry('edit-antes', 'editedAt', iso(400)),
    // Publicação posterior à atualização já gravada.
    entry('edit-existente', 'publishedAt', iso(470)),
  ] });
  assert.throws(() => validatePlan({ entradas: [{ slug: 'x', field: 'publishedAt', value: 'ontem', classification: 'confirmada', evidence }] }), /ISO/);
  assert.throws(() => validatePlan({ entradas: [{ slug: 'x', field: 'publishedAt', value: now.toISOString(), classification: 'confirmada', evidence: 'curta' }] }), /evidência/);

  // Dry-run: nada muda.
  const report = await buildReport(db, entries, now);
  const decision = (name, field = 'publishedAt') => report.items.find((item) => item.slug === slug(name) && item.field === field);
  assert.equal(decision('legado').action, 'aplicar');
  assert.equal(decision('legado', 'editedAt').action, 'aplicar', 'atualização validada contra a publicação aceita');
  assert.match(decision('segundo').reason, /provavel/);
  assert.match(decision('confirmado').reason, /nunca sobrescreve/);
  assert.equal(decision('confirmado', 'editedAt').action, 'aplicar', 'publicação já gravada sustenta a atualização');
  assert.match(decision('rascunho').reason, /não publicado/);
  assert.match(decision('inexistente').reason, /não encontrado/);
  assert.match(decision('pub-futura').reason, /futuro/);
  assert.match(decision('pub-futura', 'editedAt').reason, /depende da publicação rejeitada/);
  assert.match(decision('pub-provavel', 'editedAt').reason, /depende da publicação rejeitada/);
  assert.equal(decision('edit-antes').action, 'aplicar');
  assert.match(decision('edit-antes', 'editedAt').reason, /posterior à publicação/);
  assert.match(decision('edit-existente').reason, /posterior à publicação/);
  assert.equal(report.totals.aplicar, 4);
  assert.equal(report.database.fingerprint, (await databaseIdentity(db)).fingerprint);
  assert.deepEqual(await db.article.findMany({ where: { slug: { contains: suffix } }, orderBy: { slug: 'asc' } }), before);
  assert.equal(await db.articleDateAudit.count({ where: { articleSlug: { contains: suffix } } }), 0);
  console.log('OK dry-run com validação conjunta de publicação e atualização, sem gravação');

  // Confirmações obrigatórias.
  assert.throws(() => requireConfirmation({ DATABASE_URL: process.env.DATABASE_URL }), /EDITORIAL_DATES_CONFIRM/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: 'postgresql://u@ep-exemplo.neon.tech/neondb', EDITORIAL_DATES_CONFIRM: CONFIRMATION }), /loopback/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: 'postgresql://u@127.0.0.1/x?host=/tmp', EDITORIAL_DATES_CONFIRM: CONFIRMATION }), /loopback/);
  requireConfirmation({ DATABASE_URL: process.env.DATABASE_URL, EDITORIAL_DATES_CONFIRM: CONFIRMATION });
  await assert.rejects(applyPlan(db, entries, 'hash-errado', { now }), /hash do plano mudou/);
  assert.equal(await db.articlePublication.count({ where: { articleId: legacy.id } }), 0);
  console.log('OK aplicação exige confirmação, banco local ou autorização e o hash revisado');

  // Aplicação.
  await applyPlan(db, entries, report.hash, { now, onRollback: (rollback) => writeFile(rollbackFile, JSON.stringify(rollback), { flag: 'wx' }) });
  const applied = await db.article.findUnique({ where: { id: legacy.id }, include: { publication: true, editorialEdit: true } });
  assert.equal(applied.publication.publishedAt.toISOString(), decision('legado').value);
  assert.equal(applied.editorialEdit.editedAt.toISOString(), decision('legado', 'editedAt').value);
  assert.equal(applied.updatedAt.toISOString(), before.find(({ id }) => id === legacy.id).updatedAt.toISOString(), 'linha do artigo intacta');
  assert.equal(await db.articleEditorialEdit.count({ where: { article: { slug: { in: [slug('pub-futura'), slug('pub-provavel'), slug('edit-antes')] } } } }), 0, 'atualizações rejeitadas não gravadas');
  assert.equal(await db.articlePublication.count({ where: { article: { slug: { in: [slug('segundo'), slug('pub-futura'), slug('edit-existente')] } } } }), 0);
  assert.equal((await db.articlePublication.findUnique({ where: { articleId: confirmed.id } })).publishedAt.toISOString(), original.toISOString());
  const audits = await db.articleDateAudit.findMany({ where: { articleId: legacy.id }, orderBy: { field: 'asc' } });
  assert.deepEqual(audits.map(({ field, source, articleSlug }) => [field, source, articleSlug]), [['editedAt', 'script', slug('legado')], ['publishedAt', 'script', slug('legado')]]);
  assert.ok(audits.every(({ evidence: text }) => text.startsWith(evidence) && text.includes(report.hash.slice(0, 16))));
  await assert.rejects(applyPlan(db, entries, report.hash, { now }), /hash do plano mudou/);
  assert.equal((await buildReport(db, entries, now)).totals.aplicar, 0);
  console.log('OK aplicação transacional só das confirmadas e coerentes, com auditoria e sem sobrescrever');

  // Arquivo de reversão: integridade e identidade do banco.
  const file = JSON.parse(await readFile(rollbackFile, 'utf8'));
  assert.equal(verifyRollback(file).entries.length, 4);
  const tampered = structuredClone(file);
  tampered.entries[0].previousValue = iso(1000);
  await assert.rejects(rollbackPlan(db, tampered), /checksum/);
  await assert.rejects(rollbackPlan(db, { ...file, format: 'outro' }), /formato/);
  const { checksum, ...content } = file;
  await assert.rejects(rollbackPlan(db, sealRollback({ ...content, database: { ...content.database, fingerprint: 'f'.repeat(64) } })), /outro banco/);
  const forged = sealRollback({ ...content, entries: [...content.entries, {
    articleId: confirmed.id, slug: slug('confirmado'), field: 'publishedAt', appliedValue: original.toISOString(), previousValue: null, rowExisted: false,
  }] });
  assert.equal(checksum.length, 64);
  console.log('OK reversão recusa arquivo alterado, de formato desconhecido ou de outro banco');

  // Reversão (o item forjado, sem auditoria do plano, é ignorado).
  const results = await rollbackPlan(db, forged);
  assert.deepEqual(results.map(({ action }) => action), ['revertido', 'revertido', 'revertido', 'revertido', 'ignorar']);
  assert.match(results.at(-1).reason, /sem registro de auditoria/);
  assert.equal((await db.articlePublication.findUnique({ where: { articleId: confirmed.id } })).publishedAt.toISOString(), original.toISOString());
  assert.equal(await db.articlePublication.count({ where: { articleId: legacy.id } }), 0, 'linha inexistente antes volta a não existir');
  assert.equal(await db.articleEditorialEdit.count({ where: { articleId: legacy.id } }), 0);
  assert.equal(await db.articleDateAudit.count({ where: { articleId: legacy.id, source: 'reversao' } }), 2);
  const again = await rollbackPlan(db, file);
  assert.ok(again.every(({ action }) => action === 'ignorar'), 'reversão repetida não altera dados');
  console.log('OK reversão confere a auditoria do plano, restaura o estado anterior e é idempotente');

  // Retenção: trilha somente inserção e preservada após excluir o artigo.
  const auditId = audits[0].id;
  await assert.rejects(db.$executeRawUnsafe(`UPDATE "ArticleDateAudit" SET "evidence" = 'evidência trocada depois' WHERE "id" = ${auditId}`), /somente inserção/);
  await assert.rejects(db.$executeRawUnsafe(`DELETE FROM "ArticleDateAudit" WHERE "id" = ${auditId}`), /5 anos/);
  await assert.rejects(db.$executeRawUnsafe('TRUNCATE "ArticleDateAudit"'), /truncada/);
  await db.article.delete({ where: { id: legacy.id } });
  const kept = await db.articleDateAudit.findMany({ where: { articleSlug: slug('legado') } });
  assert.equal(kept.length, 4);
  assert.ok(kept.every(({ articleId }) => articleId === null));
  console.log('OK trilha de auditoria somente inserção, retida por 5 anos e preservada após excluir o artigo');
} finally {
  await db.article.deleteMany({ where: { slug: { contains: suffix } } });
  await rm(rollbackFile, { force: true });
  await db.$disconnect();
}
