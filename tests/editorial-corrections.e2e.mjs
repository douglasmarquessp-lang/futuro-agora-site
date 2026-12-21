// Aplicação de correções editoriais: dry-run, hash do plano, backup selado, integridade, auditoria e reversão.
// Só em banco descartável com prisma/sql/20261224_article_correction_audit.sql aplicado.
// Uso: DATABASE_URL=postgresql://...@127.0.0.1:porta/corr_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/editorial-corrections.e2e.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import {
  applyPlan, articleState, buildReport, PLAN_FORMAT, STATE_HASH_SQL, requireConfirmation, rollbackPlan, sealBackup, stateHash, validatePlan, verifyBackup,
} from '../scripts/editorial-corrections/apply.mjs';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);
const db = new PrismaClient();
const suffix = randomUUID().slice(0, 8);
const slug = (name) => `e2e-correcao-${name}-${suffix}`;
const evidencias = 'Comunicado oficial conferido; ver fontes do lote.';
const SELECT = { id: true, slug: true, title: true, excerpt: true, content: true, metaDescription: true, imageUrl: true, cms: true };
const load = (articleSlug) => db.article.findUnique({ where: { slug: articleSlug }, select: SELECT });
const hashOf = async (articleSlug) => stateHash(articleState(await load(articleSlug)));
const plan = (entradas, lote = '01') => ({ formato: PLAN_FORMAT, lote, entradas });

try {
  // Validação do plano: campos proibidos, tamanho do lote e evidências.
  const okEntry = { slug: 'x', hashAntes: 'a'.repeat(64), evidencias, alteracoes: { title: 'Novo' } };
  for (const [entry, message] of [
    [{ ...okEntry, alteracoes: { slug: 'outro' } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { published: false } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { createdAt: '2020-01-01' } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { category: 'Games' } }, /campos não permitidos/],
    [{ ...okEntry, evidencias: '' }, /evidências obrigatórias/],
    [{ ...okEntry, hashAntes: undefined }, /hashAntes/],
    [{ ...okEntry, alteracoes: { content: '<script>x</script>' } }, /vazio após sanitização/],
    [{ ...okEntry, alteracoes: { imageUrl: 'http://inseguro.example/a.jpg' } }, /HTTPS/],
  ]) assert.throws(() => validatePlan(plan([entry])), message);
  assert.throws(() => validatePlan(plan(Array.from({ length: 11 }, (_, i) => ({ ...okEntry, slug: `s${i}` })))), /de 1 a 10/);
  assert.throws(() => validatePlan({ ...plan([okEntry]), formato: 'outro' }), /Plano inválido/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: process.env.DATABASE_URL }), /EDITORIAL_CORRECTIONS_CONFIRM/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: 'postgresql://u@db.neon.tech/neondb', EDITORIAL_CORRECTIONS_CONFIRM: 'aplicar-correcoes-aprovadas' }), /fora do loopback/);
  console.log('OK plano recusa slug, datas, categoria, publicação, conteúdo vazio, lote grande e falta de evidência');

  const created = await Promise.all(['alvo', 'mudou', 'falha', 'integridade'].map((name) => db.article.create({
    data: { slug: slug(name), title: `Título ${name}`, excerpt: 'Resumo antigo', content: '<p>Texto antigo com erro.</p>', category: '🤖IA', views: 42 },
  })));
  await db.articleCms.create({ data: { articleId: created[0].id, credit: 'Unsplash / CC0', tags: ['ia'] } });
  const publicationBefore = await db.articlePublication.findUnique({ where: { articleId: created[0].id } });
  await db.article.update({ where: { id: created[2].id }, data: { content: 'Linha 1\r\nAção “aspas” — 😀', metaDescription: null } });
  const approvedHash = await hashOf(slug('alvo'));
  // O hashAntes das propostas é gerado por consulta somente leitura no banco: precisa coincidir com o do script.
  const sqlHashes = new Map((await db.$queryRawUnsafe(`${STATE_HASH_SQL} WHERE a.slug LIKE $1`, `%${suffix}`)).map((row) => [row.slug, row.hash]));
  for (const name of ['alvo', 'mudou', 'falha', 'integridade']) assert.equal(sqlHashes.get(slug(name)), await hashOf(slug(name)), `hash SQL = hash do script (${name})`);
  const staleHash = await hashOf(slug('mudou'));
  await db.article.update({ where: { id: created[1].id }, data: { title: 'Editado depois da aprovação' } });

  const lote = validatePlan(plan([
    {
      slug: slug('alvo'), hashAntes: approvedHash, evidencias, nota: 'Correção: data e crédito corrigidos.',
      alteracoes: {
        title: 'Título corrigido', content: '<p>Texto corrigido.</p><script>alert(1)</script><p class="nota-correcao">Correção</p>',
        metaDescription: 'Descrição revisada', credit: 'Foto: NASA/JPL-Caltech', imageAlt: 'Sonda no espaço', tags: ['IA', 'Espaço'],
      },
    },
    { slug: slug('mudou'), hashAntes: staleHash, evidencias, alteracoes: { title: 'Não deve ser aplicado' } },
    { slug: slug('inexistente'), hashAntes: 'b'.repeat(64), evidencias, alteracoes: { title: 'Nada' } },
  ]));

  // Dry-run: relatório sem gravar.
  const dry = await buildReport(db, lote);
  assert.deepEqual(dry.totals, { entradas: 3, aplicar: 1, ignorar: 2 });
  assert.match(dry.items[1].reason, /mudou desde a aprovação/);
  assert.match(dry.items[2].reason, /não encontrado/);
  assert.equal(await hashOf(slug('alvo')), approvedHash, 'dry-run não grava');
  assert.equal(await db.articleCorrectionAudit.count({ where: { articleSlug: { contains: suffix } } }), 0);
  console.log('OK dry-run com hash de integridade por artigo e nada gravado');

  await assert.rejects(applyPlan(db, lote, 'c'.repeat(64)), /hash do plano mudou/);
  assert.equal(await hashOf(slug('alvo')), approvedHash);
  await assert.rejects(applyPlan(db, lote, dry.hash, { onBackup: () => { throw new Error('disco cheio'); } }), /disco cheio/);
  assert.equal(await hashOf(slug('alvo')), approvedHash, 'sem backup, nada é aplicado');
  console.log('OK hash do plano divergente e falha ao gravar o backup não alteram nada');

  let backup;
  const { report } = await applyPlan(db, lote, dry.hash, { onBackup: (content) => { backup = JSON.parse(JSON.stringify(content)); } });
  const after = await db.article.findUnique({ where: { slug: slug('alvo') }, include: { cms: true, publication: true, editorialEdit: true } });
  assert.equal(after.title, 'Título corrigido');
  assert.doesNotMatch(after.content, /<script/);
  assert.equal(after.cms.credit, 'Foto: NASA/JPL-Caltech');
  assert.deepEqual(after.cms.tags, ['ia', 'espaço']);
  assert.equal(after.slug, slug('alvo'));
  assert.equal(after.views, 42);
  assert.equal(after.category, '🤖IA');
  assert.equal(after.publication?.publishedAt?.toISOString(), publicationBefore?.publishedAt?.toISOString(), 'data de publicação intacta');
  assert.ok(after.editorialEdit?.editedAt, 'correção registra a data real de atualização');
  assert.equal((await load(slug('mudou'))).title, 'Editado depois da aprovação');
  const [audit] = await db.articleCorrectionAudit.findMany({ where: { articleSlug: slug('alvo') } });
  assert.equal(audit.planHash, report.hash);
  assert.equal(audit.previousHash, approvedHash);
  assert.equal(audit.note, 'Correção: data e crédito corrigidos.');
  assert.deepEqual([...audit.fields].sort(), ['content', 'credit', 'imageAlt', 'metaDescription', 'tags', 'title']);
  verifyBackup(backup);
  assert.equal(stateHash(backup.entries[0].previous), approvedHash);
  await assert.rejects(db.$executeRawUnsafe(`UPDATE "ArticleCorrectionAudit" SET note = 'x' WHERE id = ${audit.id}`), /somente inserção/);
  await assert.rejects(db.$executeRawUnsafe(`DELETE FROM "ArticleCorrectionAudit" WHERE id = ${audit.id}`), /somente inserção/);
  console.log('OK aplicação transacional, sanitização, slug/datas/visualizações intactos, auditoria somente inserção e backup selado');

  // Integridade: um gatilho que altera o título faz a conferência final falhar e desfaz tudo.
  const integrityHash = await hashOf(slug('integridade'));
  await db.$executeRawUnsafe(`CREATE OR REPLACE FUNCTION e2e_corrompe() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN IF NEW.slug = '${slug('integridade')}' THEN NEW.title := NEW.title || ' (alterado)'; END IF; RETURN NEW; END $$`);
  await db.$executeRawUnsafe('CREATE TRIGGER e2e_corrompe BEFORE UPDATE ON "Article" FOR EACH ROW EXECUTE FUNCTION e2e_corrompe()');
  try {
    const corrupt = validatePlan(plan([{ slug: slug('integridade'), hashAntes: integrityHash, evidencias, alteracoes: { title: 'Novo título' } }], '02'));
    await assert.rejects(applyPlan(db, corrupt, (await buildReport(db, corrupt)).hash), /integridade falhou/);
    assert.equal(await hashOf(slug('integridade')), integrityHash);
  } finally {
    await db.$executeRawUnsafe('DROP TRIGGER IF EXISTS e2e_corrompe ON "Article"');
    await db.$executeRawUnsafe('DROP FUNCTION IF EXISTS e2e_corrompe()');
  }
  console.log('OK validação de integridade pós-gravação desfaz a transação');

  // Reversão: backup adulterado ou de outro banco é recusado; o correto restaura o estado aprovado.
  assert.throws(() => verifyBackup({ ...backup, batch: '99' }), /checksum inválido/);
  const { checksum, ...content } = backup;
  await assert.rejects(rollbackPlan(db, sealBackup({ ...content, database: { ...content.database, fingerprint: 'f'.repeat(64) } })), /outro banco/);
  const reverted = await rollbackPlan(db, backup);
  assert.deepEqual(reverted, [{ slug: slug('alvo'), action: 'revertido' }]);
  assert.equal(await hashOf(slug('alvo')), approvedHash);
  assert.equal(await db.articleEditorialEdit.findUnique({ where: { articleId: created[0].id } }), null, 'data de atualização restaurada');
  assert.equal(await db.articleCorrectionAudit.count({ where: { articleSlug: slug('alvo'), source: 'reversao' } }), 1);
  assert.deepEqual(await rollbackPlan(db, backup), [{ slug: slug('alvo'), action: 'ignorar', reason: 'o artigo mudou depois da correção; revise manualmente' }]);
  assert.equal(checksum, backup.checksum);
  console.log('OK reversão confere checksum e banco, restaura o estado aprovado e é idempotente');
} finally {
  await db.article.deleteMany({ where: { slug: { contains: suffix } } });
  await db.$disconnect();
}
