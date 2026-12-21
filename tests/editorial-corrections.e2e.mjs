// Aplicação de correções editoriais (formato 2): dry-run, hash do plano, hash de estado ampliado, backup selado,
// fontes na revisão editorial, nota pública, integridade, auditoria e reversão que preserva edições posteriores.
// Só em banco descartável com todos os SQL de prisma/sql aplicados (inclusive 20261223 a 20261225).
// Uso: DATABASE_URL=postgresql://...@127.0.0.1:porta/corr_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/editorial-corrections.e2e.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import {
  applyPlan, buildReport, loadStates, PLAN_FORMAT, STATE_HASH_SQL, STATE_HASH_SQL_LEGADO, requireConfirmation, rollbackPlan, sealBackup,
  stateHash, validatePlan, verifyBackup,
} from '../scripts/editorial-corrections/apply.mjs';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);
const db = new PrismaClient();
const suffix = randomUUID().slice(0, 8);
const slug = (name) => `e2e-correcao-${name}-${suffix}`;
const evidencias = 'Comunicado oficial conferido; ver fontes do lote.';
const fontes = ['https://example.com/comunicado-oficial'];
const stateOf = async (articleSlug) => (await loadStates(db, { slug: articleSlug })).states.get(articleSlug).state;
const hashOf = async (articleSlug) => stateHash(await stateOf(articleSlug));
const plan = (entradas, lote = '01') => ({ formato: PLAN_FORMAT, lote, entradas });
const sqlHashes = async (sql) => new Map((await db.$queryRawUnsafe(`${sql} WHERE a.slug LIKE $1`, `%${suffix}`)).map((row) => [row.slug, row.hash]));

try {
  // Validação do plano: campos proibidos, tamanho do lote, evidências, fontes e nota.
  const okEntry = { slug: 'x', hashAntes: 'a'.repeat(64), evidencias, fontes, alteracoes: { title: 'Novo' } };
  for (const [entry, message] of [
    [{ ...okEntry, alteracoes: { slug: 'outro' } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { published: false } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { createdAt: '2020-01-01' } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { category: 'Games' } }, /campos não permitidos/],
    [{ ...okEntry, evidencias: '' }, /evidências obrigatórias/],
    [{ ...okEntry, hashAntes: undefined }, /hashAntes/],
    [{ ...okEntry, fontes: [] }, /fontes deve listar/],
    [{ ...okEntry, fontes: ['javascript:alert(1)'] }, /HTTP\(S\)/],
    [{ ...okEntry, fontes: ['não é url'] }, /fonte inválida/],
    [{ ...okEntry, nota: 'curta' }, /nota de correção/],
    [{ ...okEntry, alteracoes: { content: '<script>x</script>' } }, /vazio após sanitização/],
    [{ ...okEntry, alteracoes: { imageUrl: 'http://inseguro.example/a.jpg' } }, /HTTPS/],
  ]) assert.throws(() => validatePlan(plan([entry])), message);
  assert.throws(() => validatePlan(plan(Array.from({ length: 11 }, (_, i) => ({ ...okEntry, slug: `s${i}` })))), /de 1 a 10/);
  assert.throws(() => validatePlan({ ...plan([okEntry]), formato: 'futuroagora/correcoes@1' }), /Plano inválido/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: process.env.DATABASE_URL }), /EDITORIAL_CORRECTIONS_CONFIRM/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: 'postgresql://u@db.neon.tech/neondb', EDITORIAL_CORRECTIONS_CONFIRM: 'aplicar-correcoes-aprovadas' }), /fora do loopback/);
  console.log('OK plano recusa slug, datas, categoria, publicação, conteúdo vazio, lote grande, falta de evidência e fontes inválidas');

  const names = ['alvo', 'posterior', 'mudou', 'integridade', 'categoria', 'publicacao', 'data', 'autor', 'patrocinio', 'fontes', 'nota'];
  const created = Object.fromEntries(await Promise.all(names.map(async (name) => [name, await db.article.create({
    data: { slug: slug(name), title: `Título ${name}`, excerpt: 'Resumo antigo', content: '<p>Texto antigo com erro.</p>', category: '🤖IA', views: 42 },
  })])));
  await db.articleCms.create({ data: { articleId: created.alvo.id, credit: 'Unsplash / CC0', tags: ['ia'] } });
  await db.articleEditorialReview.create({ data: { articleId: created.alvo.id, sources: ['https://example.com/fonte-anterior'], checklist: ['fontes'], evidenceNotes: 'Apuração original.' } });
  await db.articlePublication.upsert({ where: { articleId: created.alvo.id }, create: { articleId: created.alvo.id, publishedAt: new Date('2026-06-02T13:45:10.123Z') }, update: { publishedAt: new Date('2026-06-02T13:45:10.123Z') } });
  await db.articleCorrectionNote.create({ data: { articleId: created.alvo.id, note: 'Esclarecimento: nota anterior do painel.', origin: 'painel', correctedAt: new Date('2026-07-01T10:00:00Z') } });
  await db.article.update({ where: { id: created.posterior.id }, data: { content: 'Linha 1\r\nAção “aspas” — 😀', metaDescription: null } });

  // O hashAntes é gerado por consulta somente leitura: o SQL completo e o legado (produção sem as tabelas novas) batem com o script.
  const full = await sqlHashes(STATE_HASH_SQL);
  const legacy = await sqlHashes(STATE_HASH_SQL_LEGADO);
  for (const name of names) {
    assert.equal(full.get(slug(name)), await hashOf(slug(name)), `hash SQL = hash do script (${name})`);
    if (name !== 'alvo') assert.equal(legacy.get(slug(name)), full.get(slug(name)), `sem revisão e sem notas, o SQL legado coincide (${name})`);
  }
  assert.notEqual(legacy.get(slug('alvo')), full.get(slug('alvo')), 'revisão e notas entram no hash completo');
  console.log('OK hash de estado reproduzível em SQL, com e sem as tabelas de revisão e de notas');

  const approved = Object.fromEntries(await Promise.all(names.map(async (name) => [name, await hashOf(slug(name))])));
  // Alterações relevantes entre a aprovação e a aplicação, fora do texto, também invalidam a proposta.
  await db.article.update({ where: { id: created.mudou.id }, data: { title: 'Editado depois da aprovação' } });
  await db.article.update({ where: { id: created.categoria.id }, data: { category: '🎮Games' } });
  await db.article.update({ where: { id: created.publicacao.id }, data: { published: false } });
  await db.articlePublication.upsert({ where: { articleId: created.data.id }, create: { articleId: created.data.id, publishedAt: new Date('2026-01-01T00:00:00Z') }, update: { publishedAt: new Date('2026-01-01T00:00:00Z') } });
  await db.article.update({ where: { id: created.autor.id }, data: { authorName: 'Outra Pessoa' } });
  await db.articleEditorialReview.create({ data: { articleId: created.patrocinio.id, sponsored: true, sponsorName: 'Marca X' } });
  await db.articleEditorialReview.create({ data: { articleId: created.fontes.id, sources: ['https://example.com/outra'] } });
  await db.articleCorrectionNote.create({ data: { articleId: created.nota.id, note: 'Correção feita no painel depois da aprovação.', origin: 'painel' } });

  const entry = (name, extra = {}) => ({ slug: slug(name), hashAntes: approved[name], evidencias, fontes, alteracoes: { title: `Título ${name} corrigido` }, ...extra });
  const relevant = ['mudou', 'categoria', 'publicacao', 'data', 'autor', 'patrocinio', 'fontes', 'nota'];
  const check = await buildReport(db, validatePlan(plan(relevant.map((name) => entry(name)))));
  assert.deepEqual(check.items.map(({ slug: s, action }) => [s, action]), relevant.map((name) => [slug(name), 'ignorar']));
  for (const item of check.items) assert.match(item.reason, /mudou desde a aprovação/);
  console.log('OK hash detecta mudança de texto, categoria, status, data de publicação, autor, patrocínio, fontes e notas após a aprovação');

  const lote = validatePlan(plan([
    entry('alvo', {
      nota: 'Correção: data e crédito corrigidos.',
      fontes: ['https://example.com/comunicado-oficial', 'https://example.com/fonte-anterior'],
      alteracoes: {
        title: 'Título corrigido', content: '<p>Texto corrigido.</p><script>alert(1)</script>',
        metaDescription: 'Descrição revisada', credit: 'Foto: NASA/JPL-Caltech', imageAlt: 'Sonda no espaço', tags: ['IA', 'Espaço'],
      },
    }),
    entry('posterior', { nota: 'Correção: texto atualizado com a fonte oficial.', alteracoes: { title: 'Posterior corrigido', excerpt: 'Resumo corrigido' } }),
    entry('mudou'),
    { slug: slug('inexistente'), hashAntes: 'b'.repeat(64), evidencias, fontes, alteracoes: { title: 'Nada' } },
  ]));

  // Dry-run: relatório sem gravar.
  const dry = await buildReport(db, lote);
  assert.deepEqual(dry.totals, { entradas: 4, aplicar: 2, ignorar: 2 });
  assert.deepEqual(dry.tables, { revisao: true, notas: true });
  assert.deepEqual(dry.items[0].fields, ['title', 'content', 'metaDescription', 'imageAlt', 'credit', 'tags', 'fontes', 'nota']);
  assert.match(dry.items[2].reason, /mudou desde a aprovação/);
  assert.match(dry.items[3].reason, /não encontrado/);
  assert.equal(await hashOf(slug('alvo')), approved.alvo, 'dry-run não grava');
  assert.equal(await db.articleCorrectionAudit.count({ where: { articleSlug: { contains: suffix } } }), 0);
  console.log('OK dry-run com hash de integridade por artigo e nada gravado');

  await assert.rejects(applyPlan(db, lote, 'c'.repeat(64)), /hash do plano mudou/);
  await assert.rejects(applyPlan(db, lote, dry.hash, { onBackup: () => { throw new Error('disco cheio'); } }), /disco cheio/);
  assert.equal(await hashOf(slug('alvo')), approved.alvo, 'sem backup, nada é aplicado');
  console.log('OK hash do plano divergente e falha ao gravar o backup não alteram nada');

  let backup;
  const { report } = await applyPlan(db, lote, dry.hash, { onBackup: (content) => { backup = JSON.parse(JSON.stringify(content)); } });
  const after = await db.article.findUnique({ where: { slug: slug('alvo') }, include: { cms: true, publication: true, editorialEdit: true, editorialReview: true, correctionNotes: true } });
  assert.equal(after.title, 'Título corrigido');
  assert.doesNotMatch(after.content, /<script/);
  assert.equal(after.cms.credit, 'Foto: NASA/JPL-Caltech');
  assert.deepEqual(after.cms.tags, ['ia', 'espaço']);
  assert.equal(after.slug, slug('alvo'));
  assert.equal(after.views, 42);
  assert.equal(after.category, '🤖IA');
  assert.equal(after.publication.publishedAt.toISOString(), '2026-06-02T13:45:10.123Z', 'data de publicação intacta');
  assert.deepEqual(after.editorialReview.sources, ['https://example.com/fonte-anterior', 'https://example.com/comunicado-oficial'], 'fontes verificadas entram na revisão sem perder as anteriores');
  assert.deepEqual(after.editorialReview.checklist, ['fontes'], 'checklist do editor preservado');
  assert.match(after.editorialReview.evidenceNotes, /^Apuração original\.\n\n\[Correções, lote 01\] Comunicado oficial/);
  const scriptNote = after.correctionNotes.find((note) => note.origin === 'script');
  assert.equal(scriptNote.note, 'Correção: data e crédito corrigidos.');
  assert.equal(scriptNote.planHash, report.hash);
  assert.equal(after.editorialEdit.editedAt.toISOString(), scriptNote.correctedAt.toISOString(), 'nota e "Atualizado em" com a data real');
  const posteriorReview = await db.articleEditorialReview.findUnique({ where: { articleId: created.posterior.id } });
  assert.deepEqual(posteriorReview.sources, fontes, 'revisão criada com as fontes do plano');
  assert.equal((await stateOf(slug('mudou'))).title, 'Editado depois da aprovação');
  const [audit] = await db.articleCorrectionAudit.findMany({ where: { articleSlug: slug('alvo') } });
  assert.equal(audit.planHash, report.hash);
  assert.equal(audit.previousHash, approved.alvo);
  assert.equal(audit.newHash, await hashOf(slug('alvo')));
  assert.deepEqual([...audit.fields].sort(), ['content', 'credit', 'fontes', 'imageAlt', 'metaDescription', 'nota', 'tags', 'title']);
  verifyBackup(backup);
  assert.equal(stateHash(backup.entries[0].previous), approved.alvo);
  assert.equal(stateHash(backup.entries[0].applied), audit.newHash);
  await assert.rejects(db.$executeRawUnsafe(`UPDATE "ArticleCorrectionAudit" SET note = 'x' WHERE id = ${audit.id}`), /somente inserção/);
  await assert.rejects(db.$executeRawUnsafe(`DELETE FROM "ArticleCorrectionAudit" WHERE id = ${audit.id}`), /somente inserção/);
  console.log('OK aplicação transacional: fontes na revisão, nota pública, slug/datas/visualizações intactos, auditoria e backup selado');

  // Integridade: um gatilho que altera o título faz a conferência final falhar e desfaz tudo.
  await db.$executeRawUnsafe(`CREATE OR REPLACE FUNCTION e2e_corrompe() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN IF NEW.slug = '${slug('integridade')}' THEN NEW.title := NEW.title || ' (alterado)'; END IF; RETURN NEW; END $$`);
  await db.$executeRawUnsafe('CREATE TRIGGER e2e_corrompe BEFORE UPDATE ON "Article" FOR EACH ROW EXECUTE FUNCTION e2e_corrompe()');
  try {
    const corrupt = validatePlan(plan([entry('integridade', { nota: 'Correção: título corrigido no teste.' })], '02'));
    await assert.rejects(applyPlan(db, corrupt, (await buildReport(db, corrupt)).hash), /integridade falhou/);
    assert.equal(await hashOf(slug('integridade')), approved.integridade);
    assert.equal(await db.articleCorrectionNote.count({ where: { articleId: created.integridade.id } }), 0);
    assert.equal(await db.articleEditorialReview.count({ where: { articleId: created.integridade.id } }), 0);
  } finally {
    await db.$executeRawUnsafe('DROP TRIGGER IF EXISTS e2e_corrompe ON "Article"');
    await db.$executeRawUnsafe('DROP FUNCTION IF EXISTS e2e_corrompe()');
  }
  console.log('OK validação de integridade pós-gravação desfaz artigo, revisão e nota');

  // Edições editoriais feitas depois da aplicação (no artigo "posterior"): título, nova fonte e nova data de atualização.
  const laterEdit = new Date(Date.now() + 60_000);
  await db.article.update({ where: { id: created.posterior.id }, data: { title: 'Título ajustado pelo editor depois' } });
  await db.articleEditorialReview.update({ where: { articleId: created.posterior.id }, data: { sources: [...fontes, 'https://example.com/fonte-do-editor'] } });
  await db.articleEditorialEdit.update({ where: { articleId: created.posterior.id }, data: { editedAt: laterEdit } });

  // Reversão: backup adulterado ou de outro banco é recusado.
  assert.throws(() => verifyBackup({ ...backup, batch: '99' }), /checksum inválido/);
  const { checksum, ...content } = backup;
  await assert.rejects(rollbackPlan(db, sealBackup({ ...content, database: { ...content.database, fingerprint: 'f'.repeat(64) } })), /outro banco/);
  const reverted = await rollbackPlan(db, backup);
  assert.deepEqual(reverted[0], { slug: slug('alvo'), action: 'revertido', estadoAnteriorRestaurado: true });
  assert.equal(await hashOf(slug('alvo')), approved.alvo, 'sem edição posterior, o estado aprovado volta por inteiro');
  const restored = await db.article.findUnique({ where: { id: created.alvo.id }, include: { editorialReview: true, editorialEdit: true, correctionNotes: true } });
  assert.equal(restored.editorialEdit, null, 'data de atualização restaurada');
  assert.deepEqual(restored.editorialReview.sources, ['https://example.com/fonte-anterior']);
  assert.equal(restored.editorialReview.evidenceNotes, 'Apuração original.');
  assert.deepEqual(restored.correctionNotes.map(({ origin }) => origin), ['painel'], 'só a nota do plano é removida');

  assert.equal(reverted[1].slug, slug('posterior'));
  assert.equal(reverted[1].action, 'revertido-parcial');
  assert.deepEqual(reverted[1].preservados, ['title', 'fontes-posteriores', 'dataAtualizacao']);
  const partial = await db.article.findUnique({ where: { id: created.posterior.id }, include: { editorialReview: true, editorialEdit: true, correctionNotes: true } });
  assert.equal(partial.title, 'Título ajustado pelo editor depois', 'edição posterior preservada');
  assert.equal(partial.excerpt, 'Resumo antigo', 'campo não editado depois volta ao valor anterior');
  assert.deepEqual(partial.editorialReview.sources, ['https://example.com/fonte-do-editor'], 'fonte do plano removida, fonte do editor mantida');
  assert.equal(partial.editorialEdit.editedAt.toISOString(), laterEdit.toISOString());
  assert.equal(partial.correctionNotes.length, 0);
  assert.equal(await db.articleCorrectionAudit.count({ where: { articleSlug: { in: [slug('alvo'), slug('posterior')] }, source: 'reversao' } }), 2);
  assert.deepEqual(await rollbackPlan(db, backup), [
    { slug: slug('alvo'), action: 'ignorar', reason: 'já revertido' },
    { slug: slug('posterior'), action: 'ignorar', reason: 'já revertido' },
  ]);
  assert.equal(checksum, backup.checksum);
  console.log('OK reversão campo a campo preserva edições posteriores, remove só fontes e nota do plano e é idempotente');
} finally {
  await db.article.deleteMany({ where: { slug: { contains: suffix } } });
  await db.$disconnect();
}
