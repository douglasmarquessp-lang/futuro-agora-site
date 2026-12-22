// Ponta a ponta: plano preparado no esquema atual de produção continua válido depois das quatro migrações aditivas.
// 1. banco descartável com o esquema de produção; 2. plano gerado com o hash SQL somente leitura (como em produção);
// 3. SQL 20261222 a 20261225; 4. nenhum conflito causado pelas migrações; 5. dry-run com o mesmo hash do plano;
// 6. aplicação; 7. integridade, fontes, notas, datas e tempo de leitura; 8. edições posteriores; 9. reversão que as preserva.
// Uso: DATABASE_URL=postgresql://postgres@127.0.0.1:55432/migracao_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/editorial-migration.e2e.mjs
// O teste cria e apaga o próprio banco (migracao_e2e_<sufixo>) no mesmo servidor de loopback.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import { applyNewMigrations, createDisposableDatabase, dropDisposableDatabase } from './fixtures/disposable-schema.mjs';
import {
  applyPlan, buildReport, loadStates, PLAN_FORMAT, readingTime, rollbackPlan, STATE_HASH_SQL, STATE_HASH_SQL_LEGADO,
  stateHash, tablesPresent, validatePlan, writeBackupFile,
} from '../scripts/editorial-corrections/apply.mjs';

const confirmation = process.env.SEO_SEED_CONFIRM;
checkDisposableUrl(process.env.DATABASE_URL, confirmation);
const suffix = randomUUID().slice(0, 8);
const name = `migracao_e2e_${suffix}`;
const url = createDisposableDatabase(process.env.DATABASE_URL, name, { schema: 'producao', confirmation });
const db = new PrismaClient({ datasources: { db: { url } } });
const dir = await mkdtemp(join(tmpdir(), 'migracao-'));
const hashes = async (sql) => new Map((await db.$queryRawUnsafe(sql)).map((row) => [row.slug, row.hash]));
const stateOf = async (slug) => (await loadStates(db, { slug })).states.get(slug).state;

try {
  // 1. Esquema atual de produção: sem as quatro tabelas novas.
  const before = await tablesPresent(db);
  assert.deepEqual(before, { ArticleEditorialEdit: true, ArticleEditorialReview: false, ArticleCorrectionNote: false, ArticleCorrectionAudit: false });
  const [{ dateAudit }] = await db.$queryRaw`SELECT to_regclass('"ArticleDateAudit"')::text AS "dateAudit"`;
  assert.equal(dateAudit, null);

  // Acervo sintético com as variações reais: com e sem CMS, com e sem data de publicação, data de atualização, rascunho.
  const publishedAt = new Date('2026-12-13T14:36:59.000Z');
  const make = async (slug, extra = {}) => db.article.create({ data: {
    id: `id-${slug}`, slug, title: `Título original ${slug}`, excerpt: 'Resumo original', content: `<p>${'texto original '.repeat(300)}</p>`,
    category: '🎮Games', emoji: '🎮', readTime: '8 min', authorName: 'Douglas Marques', views: 1234, updatedAt: new Date(), ...extra,
  } });
  const a = await make('artigo-com-data');
  await db.articlePublication.upsert({ where: { articleId: a.id }, create: { articleId: a.id, publishedAt }, update: { publishedAt } });
  await db.articleCms.create({ data: { articleId: a.id, credit: 'Unsplash / CC0', tags: ['games'] } });
  const b = await make('artigo-sem-data', { category: '🤖Inteligência Artificial', metaDescription: 'Meta antiga muito longa '.repeat(10) });
  await db.articleEditorialEdit.upsert({ where: { articleId: b.id }, create: { articleId: b.id, editedAt: new Date('2026-11-01T10:00:00.000Z') }, update: { editedAt: new Date('2026-11-01T10:00:00.000Z') } });
  const c = await make('artigo-editado-depois');
  const d = await make('artigo-fora-do-plano');
  const rascunho = await make('rascunho', { published: false });
  // Acervo antigo: sem data de publicação comprovada (o gatilho de 20261211 só registra a data de publicações novas).
  await db.articlePublication.deleteMany({ where: { articleId: { not: a.id } } });

  // 2. Plano gerado com o hash lido por SQL somente leitura no esquema de produção.
  const legacy = await hashes(STATE_HASH_SQL_LEGADO);
  for (const article of [a, b, c, d, rascunho]) assert.equal(legacy.get(article.slug), stateHash(await stateOf(article.slug)), `SQL legado = JavaScript (${article.slug})`);
  const fonte = (n) => `https://exemplo.org/fonte-oficial-${n}`;
  const novoTexto = (n) => `<h2>Contexto</h2><p>Texto revisado ${n}, com fonte <a href="${fonte(n)}" target="_blank" rel="noopener noreferrer">oficial</a>.</p><p>${'conteúdo verificado '.repeat(120)}</p>`;
  const entrada = (article, n) => ({
    slug: article.slug, hashAntes: legacy.get(article.slug), evidencias: `Fonte ${n} conferida em banco descartável.`,
    fontes: [fonte(n)], nota: `Atualização: texto revisado com a fonte oficial ${n}.`,
    alteracoes: { title: `Título revisado ${n}`, excerpt: `Resumo revisado ${n}`, metaDescription: `Meta revisada ${n}`, seoTitle: `SEO ${n}`, content: novoTexto(n), tags: ['revisado'] },
  });
  const plan = validatePlan({ formato: PLAN_FORMAT, lote: 'migracao', entradas: [entrada(a, 1), entrada(b, 2), entrada(c, 3)] });
  const dryBefore = await buildReport(db, plan);
  assert.deepEqual(dryBefore.totals, { entradas: 3, aplicar: 3, conflitos: 0, excluidos: 0 });
  console.log('OK plano gerado no esquema de produção com hashes SQL somente leitura; dry-run sem conflitos');

  // 3. As quatro migrações aditivas.
  applyNewMigrations(url, confirmation);
  assert.deepEqual(await tablesPresent(db), { ArticleEditorialEdit: true, ArticleEditorialReview: true, ArticleCorrectionNote: true, ArticleCorrectionAudit: true });

  // 4. As migrações não mudam nenhum hash: tabela ausente e tabela vazia são o mesmo estado.
  const full = await hashes(STATE_HASH_SQL);
  for (const [slug, hash] of legacy) {
    assert.equal(full.get(slug), hash, `hash inalterado pela migração (${slug})`);
    assert.equal(stateHash(await stateOf(slug)), hash, `JavaScript após a migração (${slug})`);
  }
  console.log('OK as quatro migrações não alteram o hash de nenhum artigo (SQL e JavaScript)');

  // 5. Dry-run no esquema migrado: mesmo resultado e mesmo hash do plano.
  const dry = await buildReport(db, plan);
  assert.deepEqual(dry.totals, { entradas: 3, aplicar: 3, conflitos: 0, excluidos: 0 });
  assert.equal(dry.hash, dryBefore.hash, 'o hash do plano aprovado antes da migração continua válido');
  console.log('OK dry-run após a migração: nenhum conflito e o mesmo hash do plano');

  // 6. Aplicação com backup.
  const appliedAt = new Date('2026-12-23T12:00:00.000Z');
  const backupPath = join(dir, 'backup.json');
  const { report } = await applyPlan(db, plan, dry.hash, { now: appliedAt, onBackup: (content) => writeBackupFile(backupPath, content) });

  // 7. Integridade, fontes, notas, datas e tempo de leitura.
  const afterFull = await hashes(STATE_HASH_SQL);
  for (const article of [a, b, c]) {
    assert.equal(afterFull.get(article.slug), report._planned[article.slug].newHash, `integridade (${article.slug})`);
    const row = await db.article.findUnique({ where: { id: article.id }, include: { cms: true, publication: true, editorialEdit: true, editorialReview: true, correctionNotes: true } });
    const n = { [a.id]: 1, [b.id]: 2, [c.id]: 3 }[article.id];
    assert.equal(row.slug, article.slug);
    assert.equal(row.category, article.category);
    assert.equal(row.authorName, 'Douglas Marques');
    assert.equal(row.views, 1234);
    assert.equal(row.published, true);
    assert.equal(row.readTime, readingTime(row.content));
    assert.equal(row.readTime, '2 min', 'tempo de leitura recalculado (de 8 min para 2 min)');
    assert.deepEqual(row.editorialReview.sources, [fonte(n)]);
    assert.equal(row.correctionNotes.length, 1);
    assert.equal(row.correctionNotes[0].planHash, report.hash);
    assert.equal(row.editorialEdit.editedAt.toISOString(), appliedAt.toISOString());
    assert.equal(row.cms.seoTitle, `SEO ${n}`);
  }
  assert.equal((await db.articlePublication.findUnique({ where: { articleId: a.id } })).publishedAt.toISOString(), publishedAt.toISOString(), 'data de publicação preservada');
  assert.equal(await db.articlePublication.count({ where: { articleId: { in: [b.id, c.id] }, publishedAt: { not: null } } }), 0, 'nenhuma data de publicação inventada');
  assert.equal(afterFull.get(d.slug), legacy.get(d.slug), 'artigo fora do plano intacto');
  assert.equal(afterFull.get(rascunho.slug), legacy.get(rascunho.slug), 'rascunho intacto');
  assert.equal(await db.articleCorrectionAudit.count(), 3);
  assert.equal(await db.articleDateAudit.count(), 0, 'nenhuma alteração de data registrada');
  console.log('OK aplicação: integridade, fontes, nota pública, "Atualizado em", tempo de leitura e datas de publicação preservadas');

  // 8. Edições posteriores: fonte e nota acrescentadas pelo editor em B; título alterado no painel em C.
  await db.articleEditorialReview.update({ where: { articleId: b.id }, data: { sources: { push: 'https://exemplo.org/fonte-do-editor' } } });
  await db.articleCorrectionNote.create({ data: { articleId: b.id, note: 'Esclarecimento acrescentado pelo editor.', origin: 'painel', correctedAt: new Date('2026-12-24T09:00:00.000Z') } });
  await db.article.update({ where: { id: c.id }, data: { title: 'Título ajustado no painel' } });

  // 9. Reversão: interrompida por padrão; com revisão manual aceita, reverte A e B e preserva C e as edições do editor.
  const backup = JSON.parse(await readFile(backupPath, 'utf8'));
  await assert.rejects(rollbackPlan(db, backup), /Revisão manual necessária em: artigo-editado-depois/);
  const results = await rollbackPlan(db, backup, { now: new Date('2026-12-25T12:00:00.000Z'), aceitarRevisaoManual: true });
  assert.deepEqual(results.map(({ slug, action }) => [slug, action]), [['artigo-com-data', 'revertido'], ['artigo-sem-data', 'revertido'], ['artigo-editado-depois', 'revisao-manual']]);
  const ra = await stateOf(a.slug);
  assert.equal(stateHash({ ...ra, editedAt: null }), legacy.get(a.slug), 'A voltou exatamente ao estado anterior (exceto "Atualizado em")');
  assert.equal(ra.readTime, '8 min', 'tempo de leitura original restaurado');
  assert.equal(ra.publishedAt, publishedAt.toISOString());
  const rb = await stateOf(b.slug);
  assert.equal(rb.title, 'Título original artigo-sem-data');
  assert.deepEqual(rb.review.sources, ['https://exemplo.org/fonte-do-editor'], 'fonte acrescentada pelo editor preservada');
  assert.deepEqual(rb.notes.map(({ origin }) => origin), ['painel'], 'nota do editor preservada; nota do plano removida');
  const rc = await stateOf(c.slug);
  assert.equal(rc.title, 'Título ajustado no painel', 'edição posterior preservada');
  assert.equal(rc.content, (await db.article.findUnique({ where: { id: c.id } })).content);
  assert.equal(rc.notes.length, 1, 'nota pública mantida porque a correção continua no texto');
  assert.deepEqual(await rollbackPlan(db, backup, { aceitarRevisaoManual: true }).then((r) => r.map(({ action }) => action)), ['ignorar', 'ignorar', 'revisao-manual'], 'reversão idempotente');
  console.log('OK reversão após a migração preserva edições posteriores (fonte, nota e título do editor) e restaura o estado anterior');
} finally {
  await db.$disconnect();
  await rm(dir, { recursive: true, force: true });
  dropDisposableDatabase(process.env.DATABASE_URL, name, confirmation);
}
