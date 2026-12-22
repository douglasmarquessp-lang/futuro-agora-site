// Aplicação de correções editoriais (formato 4): codificação canônica sem colisões, paridade SQL × JavaScript,
// hash ampliado (imagem, checklist, evidências, notas, datas e identidade), tabelas obrigatórias, backup obrigatório,
// lote sem aplicação parcial silenciosa, integridade, e reversão segura, idempotente e com data real.
// Só em banco descartável com todos os SQL de prisma/sql aplicados (inclusive 20261223 a 20261225).
// Uso: DATABASE_URL=postgresql://...@127.0.0.1:porta/corr_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/editorial-corrections.e2e.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import {
  applyPlan, buildReport, canonicalState, loadStates, PLAN_FORMAT, STATE_HASH_SQL, STATE_HASH_SQL_LEGADO, requireConfirmation, rollbackPlan,
  sealBackup, stateHash, validatePlan, verifyBackup, writeBackupFile,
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
const auditCount = () => db.articleCorrectionAudit.count({ where: { articleSlug: { contains: suffix } } });
const dir = await mkdtemp(join(tmpdir(), 'correcoes-'));

try {
  // 1. Validação do plano.
  const okEntry = { slug: 'x', hashAntes: 'a'.repeat(64), evidencias, fontes, alteracoes: { title: 'Novo' } };
  for (const [entry, message] of [
    [{ ...okEntry, alteracoes: { slug: 'outro' } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { published: false } }, /campos não permitidos/],
    [{ ...okEntry, alteracoes: { authorName: 'Outra' } }, /campos não permitidos/],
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
    [{ ...okEntry, alteracoes: { readTime: '9 min' } }, /campos não permitidos/],
    [{ ...okEntry, nota: 'Correção: texto revisado.', alteracoes: { content: '<p>Novo texto.</p>' } }, /revisar também title, excerpt, metaDescription/],
    [{ ...okEntry, alteracoes: { title: 'T', excerpt: 'R', metaDescription: 'M', content: '<p>Novo texto.</p>' } }, /exige nota pública/],
    [{ ...okEntry, nota: 'Correção: texto revisado.', alteracoes: { title: 'T', excerpt: 'R', metaDescription: 'M', content: '<p><a href="https://example.com/nao-listada">x</a></p>' } }, /ausentes das fontes/],
    [{ ...okEntry, alteracoes: { excerpt: '   ' } }, /excerpt não pode ficar vazio/],
  ]) assert.throws(() => validatePlan(plan([entry])), message);
  const texto = `<p>${'palavra '.repeat(401)}</p>`;
  const coerente = validatePlan(plan([{ ...okEntry, nota: 'Correção: texto revisado.', alteracoes: { title: 'T', excerpt: 'R', metaDescription: 'M', content: texto } }]));
  assert.equal(coerente.entries[0].changes.readTime, '3 min', 'tempo de leitura recalculado (401 palavras, 200 por minuto)');
  assert.equal(validatePlan(plan([okEntry])).entries[0].changes.readTime, undefined, 'sem troca de corpo, o tempo de leitura não muda');
  assert.throws(() => validatePlan(plan(Array.from({ length: 11 }, (_, i) => ({ ...okEntry, slug: `s${i}` })))), /de 1 a 10/);
  assert.throws(() => validatePlan({ ...plan([okEntry]), formato: 'futuroagora/correcoes@2' }), /Plano inválido/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: process.env.DATABASE_URL }), /EDITORIAL_CORRECTIONS_CONFIRM/);
  assert.throws(() => requireConfirmation({ DATABASE_URL: 'postgresql://u@db.neon.tech/neondb', EDITORIAL_CORRECTIONS_CONFIRM: 'aplicar-correcoes-aprovadas' }), /fora do loopback/);
  console.log('OK plano recusa identidade, slug, autor, datas, categoria, publicação, conteúdo vazio, lote grande, falta de evidência, fontes inválidas e incoerência entre corpo, título, resumo, SEO, fontes e nota; recalcula o tempo de leitura');

  // 2. Codificação canônica: conteúdos que colidiriam com separadores geram representações diferentes.
  const base = {
    id: 'i', slug: 's', title: 'a', excerpt: '', content: 'c', metaDescription: null, imageUrl: null, seoTitle: null, imageAlt: null,
    credit: null, caption: null, tags: [], category: 'k', emoji: null, readTime: null, published: true, authorName: null,
    publishedAt: null, editedAt: null, review: null, notes: null,
  };
  const pairs = [
    [{ ...base, title: 'a\u001eb', excerpt: '' }, { ...base, title: 'a', excerpt: '\u001eb' }],
    [{ ...base, title: 'aS1:b' }, { ...base, title: 'a', excerpt: 'b' }],
    [{ ...base, tags: ['a\u001fb'] }, { ...base, tags: ['a', 'b'] }],
    [{ ...base, tags: ['ab'] }, { ...base, tags: ['a', 'b'] }],
    [{ ...base, metaDescription: null }, { ...base, metaDescription: '' }],
    [{ ...base, metaDescription: '\u0001' }, { ...base, metaDescription: null }],
    [{ ...base, title: 'N' }, { ...base, title: null }],
  ];
  for (const [left, right] of pairs) {
    assert.notEqual(canonicalState(left), canonicalState(right));
    assert.notEqual(stateHash(left), stateHash(right));
  }
  // Sem tabela de notas e tabela sem notas do artigo são o mesmo estado: as migrações não invalidam os planos.
  assert.equal(stateHash({ ...base, notes: null }), stateHash({ ...base, notes: [] }));
  console.log('OK codificação canônica com prefixo de tamanho: separadores, nulos, listas e textos vazios não colidem');

  // 3. Artigos de teste.
  const names = ['alvo', 'posterior', 'fonte-editor', 'limpo', 'conflito', 'integridade', 'excluido', 'tabela'];
  const created = Object.fromEntries(await Promise.all(names.map(async (name) => [name, await db.article.create({
    data: { slug: slug(name), title: `Título ${name}`, excerpt: 'Resumo antigo', content: '<p>Texto antigo com erro.</p>', category: '🤖IA', views: 42 },
  })])));
  await db.articleCms.create({ data: { articleId: created.alvo.id, credit: 'Unsplash / CC0', tags: ['ia', 'a\u001fb'] } });
  await db.articleEditorialReview.create({ data: {
    articleId: created.alvo.id, sources: ['https://example.com/fonte-anterior'], checklist: ['fontes'], evidenceNotes: 'Apuração original.',
    imageAuthor: 'Fotógrafa X', imageLicense: 'Unsplash License', imageSourceUrl: 'https://unsplash.com/photos/abc',
  } });
  await db.articlePublication.upsert({ where: { articleId: created.alvo.id }, create: { articleId: created.alvo.id, publishedAt: new Date('2026-06-02T13:45:10.123Z') }, update: { publishedAt: new Date('2026-06-02T13:45:10.123Z') } });
  await db.articleCorrectionNote.create({ data: { articleId: created.alvo.id, note: 'Esclarecimento: nota anterior do painel.', origin: 'painel', correctedAt: new Date('2026-07-01T10:00:00Z') } });
  await db.article.update({ where: { id: created.posterior.id }, data: { content: '<p>Linha 1\r\nAção “aspas” — 😀 𝔘 \u001e fim</p>', metaDescription: null } });

  // 4. Paridade SQL × JavaScript (esquema completo e esquema atual de produção).
  const full = await sqlHashes(STATE_HASH_SQL);
  const legacy = await sqlHashes(STATE_HASH_SQL_LEGADO);
  for (const name of names) {
    const state = await stateOf(slug(name));
    assert.equal(full.get(slug(name)), stateHash(state), `hash SQL = hash do script (${name})`);
    assert.equal(legacy.get(slug(name)), stateHash({ ...state, review: null, notes: [] }), `SQL legado = script sem revisão e sem notas (${name})`);
  }
  console.log('OK hash idêntico no PostgreSQL e no JavaScript, com Unicode, CRLF, emoji, separadores, nulos, revisão completa e notas');

  // 5. O hash detecta cada alteração relevante entre a aprovação e a aplicação.
  const probe = created.conflito;
  const changes = [
    ['crédito da imagem', () => db.articleCms.upsert({ where: { articleId: probe.id }, create: { articleId: probe.id, credit: 'Foto: A' }, update: { credit: 'Foto: B' } })],
    ['autor da imagem', () => db.articleEditorialReview.upsert({ where: { articleId: probe.id }, create: { articleId: probe.id, imageAuthor: 'A' }, update: { imageAuthor: 'B' } })],
    ['licença da imagem', () => db.articleEditorialReview.update({ where: { articleId: probe.id }, data: { imageLicense: 'CC BY 4.0' } })],
    ['origem da imagem', () => db.articleEditorialReview.update({ where: { articleId: probe.id }, data: { imageSourceUrl: 'https://example.com/img' } })],
    ['imagem sintética', () => db.articleEditorialReview.update({ where: { articleId: probe.id }, data: { imageAiGenerated: true } })],
    ['checklist', () => db.articleEditorialReview.update({ where: { articleId: probe.id }, data: { checklist: ['fontes'] } })],
    ['evidências internas', () => db.articleEditorialReview.update({ where: { articleId: probe.id }, data: { evidenceNotes: 'Nova apuração.' } })],
    ['patrocínio', () => db.articleEditorialReview.update({ where: { articleId: probe.id }, data: { sponsored: true, sponsorName: 'Marca' } })],
    ['fontes', () => db.articleEditorialReview.update({ where: { articleId: probe.id }, data: { sources: ['https://example.com/f'] } })],
    ['nota pública', () => db.articleCorrectionNote.create({ data: { articleId: probe.id, note: 'Nota criada depois da aprovação.', origin: 'painel', correctedAt: new Date('2026-08-01T00:00:00Z') } })],
    ['data da nota', () => db.articleCorrectionNote.updateMany({ where: { articleId: probe.id }, data: { correctedAt: new Date('2026-08-02T00:00:00Z') } })],
    ['origem da nota', () => db.articleCorrectionNote.updateMany({ where: { articleId: probe.id }, data: { origin: 'script', planHash: 'd'.repeat(64) } })],
    ['data de atualização', () => db.articleEditorialEdit.upsert({ where: { articleId: probe.id }, create: { articleId: probe.id, editedAt: new Date('2030-01-01T00:00:00Z') }, update: { editedAt: new Date('2030-01-02T00:00:00Z') } })],
    ['data de publicação', () => db.articlePublication.upsert({ where: { articleId: probe.id }, create: { articleId: probe.id, publishedAt: new Date('2026-01-01T00:00:00Z') }, update: { publishedAt: new Date('2026-01-02T00:00:00Z') } })],
    ['categoria', () => db.article.update({ where: { id: probe.id }, data: { category: '🎮Games' } })],
    ['status', () => db.article.update({ where: { id: probe.id }, data: { published: false } })],
    ['autor', () => db.article.update({ where: { id: probe.id }, data: { authorName: 'Outra Pessoa' } })],
    ['emoji', () => db.article.update({ where: { id: probe.id }, data: { emoji: '🚀' } })],
  ];
  for (const [label, change] of changes) {
    const before = await hashOf(slug('conflito'));
    await change();
    assert.notEqual(await hashOf(slug('conflito')), before, `hash detecta: ${label}`);
    assert.equal((await sqlHashes(STATE_HASH_SQL)).get(slug('conflito')), await hashOf(slug('conflito')), `paridade SQL após: ${label}`);
  }
  const alvoState = await stateOf(slug('alvo'));
  assert.notEqual(stateHash(alvoState), stateHash({ ...alvoState, id: 'outro-id' }), 'identidade permanente entra no hash');
  console.log(`OK hash detecta ${changes.length} tipos de alteração (imagem, checklist, evidências, patrocínio, fontes, notas e seus metadados, datas, categoria, status, autor) e a identidade`);

  const approved = Object.fromEntries(await Promise.all(names.map(async (name) => [name, await hashOf(slug(name))])));
  approved.conflito = 'e'.repeat(64); // aprovado antes das alterações acima
  const entry = (name, extra = {}) => ({ slug: slug(name), hashAntes: approved[name], evidencias, fontes, alteracoes: { title: `Título ${name} corrigido` }, ...extra });

  // 6. Tabelas obrigatórias, backup obrigatório e lote sem aplicação parcial silenciosa.
  const solo = validatePlan(plan([entry('tabela', { nota: 'Correção: título corrigido no teste.' })], '00'));
  const soloHash = (await buildReport(db, solo)).hash;
  await assert.rejects(applyPlan(db, solo, soloHash), /Backup obrigatório/);
  await db.$executeRawUnsafe('ALTER TABLE "ArticleCorrectionAudit" RENAME TO "ArticleCorrectionAudit_e2e"');
  try {
    await assert.rejects(applyPlan(db, solo, soloHash, { onBackup: () => {} }), /exige as tabelas ArticleCorrectionAudit/);
    assert.equal((await buildReport(db, solo)).tables.ArticleCorrectionAudit, false, 'dry-run informa a tabela ausente');
  } finally {
    await db.$executeRawUnsafe('ALTER TABLE "ArticleCorrectionAudit_e2e" RENAME TO "ArticleCorrectionAudit"');
  }
  assert.equal(await hashOf(slug('tabela')), approved.tabela);
  console.log('OK aplicação recusada sem backup e sem a tabela de auditoria; dry-run informa as tabelas ausentes');

  // O texto anterior de "alvo" passa a citar uma das fontes que o plano também lista.
  await db.article.update({ where: { id: created.alvo.id }, data: { content: '<p>Texto antigo com erro. <a href="https://example.com/citada-no-texto-antigo">fonte</a></p>' } });
  approved.alvo = await hashOf(slug('alvo'));
  const lote = validatePlan(plan([
    entry('alvo', {
      nota: 'Correção: data e crédito corrigidos.',
      fontes: ['https://example.com/comunicado-oficial', 'https://example.com/fonte-anterior', 'https://example.com/citada-no-texto-antigo'],
      alteracoes: {
        title: 'Título corrigido', excerpt: 'Resumo antigo', content: '<p>Texto corrigido.</p><script>alert(1)</script>',
        metaDescription: 'Descrição revisada', credit: 'Foto: NASA/JPL-Caltech', imageAlt: 'Sonda no espaço', tags: ['IA', 'Espaço'],
      },
    }),
    entry('posterior', { nota: 'Correção: texto atualizado com a fonte oficial.', alteracoes: { title: 'Posterior corrigido', excerpt: 'Resumo corrigido' } }),
    entry('fonte-editor', { nota: 'Correção: título revisado com a fonte oficial.' }),
    entry('limpo', { nota: 'Correção: crédito da imagem incluído.', alteracoes: { credit: 'Foto: Divulgação' } }),
    entry('excluido'),
    entry('conflito'),
  ]));

  const dry = await buildReport(db, lote);
  assert.deepEqual(dry.totals, { entradas: 6, aplicar: 5, conflitos: 1, excluidos: 0 });
  assert.match(dry.items[5].reason, /mudou desde a aprovação/);
  assert.equal((await buildReport(db, lote, new Date('2031-01-01T00:00:00Z'))).hash, dry.hash, 'hash do plano não depende do horário');
  await assert.rejects(applyPlan(db, lote, dry.hash, { onBackup: () => {} }), /Conflitos impedem a aplicação do lote/);
  assert.equal(await hashOf(slug('alvo')), approved.alvo, 'nenhum artigo do lote foi aplicado');
  assert.equal(await auditCount(), 0);
  await assert.rejects(buildReport(db, lote, new Date(), { excluir: ['nao-existe'] }), /fora do plano/);
  console.log('OK um conflito impede a aplicação de todo o lote; hash do plano independe do horário');

  // Exclusão explícita do artigo em conflito e de outro artigo: o hash muda e precisa de novo dry-run.
  const excluir = [slug('conflito'), slug('excluido')];
  const dryExcl = await buildReport(db, lote, new Date(), { excluir });
  assert.notEqual(dryExcl.hash, dry.hash);
  assert.deepEqual(dryExcl.totals, { entradas: 6, aplicar: 4, conflitos: 0, excluidos: 2 });
  await assert.rejects(applyPlan(db, lote, dry.hash, { excluir, onBackup: () => {} }), /hash do plano mudou/);
  await assert.rejects(applyPlan(db, lote, dryExcl.hash, { excluir, onBackup: () => { throw new Error('disco cheio'); } }), /disco cheio/);
  assert.equal(await hashOf(slug('alvo')), approved.alvo, 'falha no backup: nada aplicado');
  const backupPath = join(dir, 'backup.json');
  await writeFile(backupPath, '{}');
  await assert.rejects(applyPlan(db, lote, dryExcl.hash, { excluir, onBackup: (content) => writeBackupFile(backupPath, content) }), /EEXIST/);
  assert.equal(await hashOf(slug('alvo')), approved.alvo, 'backup existente não é sobrescrito e nada é aplicado');
  await rm(backupPath);

  const appliedAt = new Date('2026-12-22T12:00:00.000Z');
  const { report } = await applyPlan(db, lote, dryExcl.hash, { excluir, now: appliedAt, onBackup: (content) => writeBackupFile(backupPath, content) });
  const backup = JSON.parse(await readFile(backupPath, 'utf8'));
  verifyBackup(backup);
  const after = await db.article.findUnique({ where: { slug: slug('alvo') }, include: { cms: true, publication: true, editorialEdit: true, editorialReview: true, correctionNotes: true } });
  assert.equal(after.title, 'Título corrigido');
  assert.equal(after.readTime, '1 min', 'tempo de leitura recalculado a partir do novo corpo');
  assert.doesNotMatch(after.content, /<script/);
  assert.equal(after.cms.credit, 'Foto: NASA/JPL-Caltech');
  assert.deepEqual(after.cms.tags, ['ia', 'espaço']);
  assert.equal(after.slug, slug('alvo'));
  assert.equal(after.views, 42);
  assert.equal(after.category, '🤖IA');
  assert.equal(after.publication.publishedAt.toISOString(), '2026-06-02T13:45:10.123Z', 'data de publicação intacta');
  assert.deepEqual(after.editorialReview.sources, ['https://example.com/fonte-anterior', 'https://example.com/comunicado-oficial', 'https://example.com/citada-no-texto-antigo']);
  assert.deepEqual(after.editorialReview.checklist, ['fontes'], 'checklist do editor preservado');
  assert.equal(after.editorialReview.imageLicense, 'Unsplash License', 'licença da imagem preservada');
  assert.match(after.editorialReview.evidenceNotes, /^Apuração original\.\n\n\[Correções, lote 01\] Comunicado oficial/);
  const scriptNote = after.correctionNotes.find((note) => note.origin === 'script');
  assert.equal(scriptNote.planHash, report.hash);
  assert.equal(scriptNote.correctedAt.toISOString(), appliedAt.toISOString());
  assert.equal(after.editorialEdit.editedAt.toISOString(), appliedAt.toISOString(), '"Atualizado em" com a data da correção');
  assert.equal(await db.article.count({ where: { slug: slug('excluido'), title: 'Título excluido' } }), 1, 'artigo excluído não foi tocado');
  const audits = await db.articleCorrectionAudit.findMany({ where: { articleSlug: { contains: suffix } } });
  assert.equal(audits.length, 4);
  for (const audit of audits) assert.equal(audit.newHash, await hashOf(audit.articleSlug), `auditoria com o hash final (${audit.articleSlug})`);
  const auditAlvo = audits.find(({ articleSlug }) => articleSlug === slug('alvo'));
  assert.equal(auditAlvo.previousHash, approved.alvo);
  assert.equal(backup.entries.find(({ slug: s }) => s === slug('alvo')).previousHash, approved.alvo);
  await assert.rejects(db.$executeRawUnsafe(`UPDATE "ArticleCorrectionAudit" SET note = 'x' WHERE id = ${auditAlvo.id}`), /somente inserção/);
  console.log('OK exclusão explícita exige novo dry-run; backup gravado sem sobrescrever e conferido em disco; aplicação com fontes, nota, data real e auditoria');

  // 7. Integridade: um gatilho que altera o título faz a conferência final falhar e desfaz tudo.
  await db.$executeRawUnsafe(`CREATE OR REPLACE FUNCTION e2e_corrompe() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN IF NEW.slug = '${slug('integridade')}' THEN NEW.title := NEW.title || ' (alterado)'; END IF; RETURN NEW; END $$`);
  await db.$executeRawUnsafe('CREATE TRIGGER e2e_corrompe BEFORE UPDATE ON "Article" FOR EACH ROW EXECUTE FUNCTION e2e_corrompe()');
  try {
    const corrupt = validatePlan(plan([entry('integridade', { nota: 'Correção: título corrigido no teste.' })], '02'));
    await assert.rejects(applyPlan(db, corrupt, (await buildReport(db, corrupt)).hash, { onBackup: () => {} }), /integridade falhou/);
    assert.equal(await hashOf(slug('integridade')), approved.integridade);
    assert.equal(await db.articleCorrectionNote.count({ where: { articleId: created.integridade.id } }), 0);
    assert.equal(await db.articleEditorialReview.count({ where: { articleId: created.integridade.id } }), 0);
  } finally {
    await db.$executeRawUnsafe('DROP TRIGGER IF EXISTS e2e_corrompe ON "Article"');
    await db.$executeRawUnsafe('DROP FUNCTION IF EXISTS e2e_corrompe()');
  }
  console.log('OK validação de integridade pós-gravação desfaz artigo, revisão e nota');

  // 8. Reversão.
  assert.throws(() => verifyBackup({ ...backup, batch: '99' }), /checksum inválido/);
  const { checksum, ...content } = backup;
  await assert.rejects(rollbackPlan(db, sealBackup({ ...content, database: { ...content.database, fingerprint: 'f'.repeat(64) } })), /outro banco/);
  const tampered = sealBackup({ ...content, entries: content.entries.map((item) => ({ ...item, previous: { ...item.previous, title: 'adulterado' } })) });
  assert.throws(() => verifyBackup(tampered), /inconsistente/);

  // Edições posteriores no painel: "posterior" teve o título reescrito; "fonte-editor" ganhou só uma fonte nova.
  await db.article.update({ where: { id: created.posterior.id }, data: { title: 'Título ajustado pelo editor depois' } });
  const editorSource = 'https://example.com/fonte-do-editor';
  await db.articleEditorialReview.update({ where: { articleId: created['fonte-editor'].id }, data: { sources: [...fontes, editorSource] } });
  const snapshot = async () => Promise.all(['alvo', 'posterior', 'fonte-editor', 'limpo'].map((name) => hashOf(slug(name))));
  const beforeRollback = await snapshot();

  // Com um artigo exigindo revisão manual, a reversão é interrompida por inteiro.
  await assert.rejects(rollbackPlan(db, backup), /Revisão manual necessária em: .*posterior.*title/);
  assert.deepEqual(await snapshot(), beforeRollback, 'nada foi alterado');

  const rollbackAt = new Date('2026-12-23T09:30:00.000Z');
  const results = await rollbackPlan(db, backup, { now: rollbackAt, aceitarRevisaoManual: true });
  const bySlug = Object.fromEntries(results.map((item) => [item.slug, item]));
  assert.equal(bySlug[slug('alvo')].action, 'revertido');
  assert.equal(bySlug[slug('alvo')].estadoAnteriorRestaurado, false, 'a fonte citada pelo texto restaurado permanece; o estado não é idêntico ao anterior');
  assert.deepEqual(bySlug[slug('alvo')].preservados, ['fontes-citadas-no-texto']);
  const restored = await db.article.findUnique({ where: { id: created.alvo.id }, include: { cms: true, editorialReview: true, editorialEdit: true, correctionNotes: true } });
  assert.equal(restored.title, 'Título alvo');
  assert.equal(restored.cms.credit, 'Unsplash / CC0');
  assert.deepEqual(restored.editorialReview.sources, ['https://example.com/fonte-anterior', 'https://example.com/citada-no-texto-antigo'],
    'fonte do plano citada no texto restaurado é mantida; as demais fontes do plano saem');
  assert.equal(restored.editorialReview.evidenceNotes, 'Apuração original.');
  assert.deepEqual(restored.correctionNotes.map(({ origin }) => origin), ['painel'], 'sai só a nota do plano revertido');
  assert.equal(restored.editorialEdit.editedAt.toISOString(), rollbackAt.toISOString(), 'data real da reversão registrada como atualização');

  assert.equal(bySlug[slug('posterior')].action, 'revisao-manual');
  assert.match(bySlug[slug('posterior')].reason, /title/);
  const manual = await db.article.findUnique({ where: { id: created.posterior.id }, include: { editorialReview: true, correctionNotes: true } });
  assert.equal(manual.title, 'Título ajustado pelo editor depois', 'edição posterior preservada');
  assert.equal(manual.excerpt, 'Resumo corrigido', 'correção do plano mantida junto com a edição posterior (sem mistura de versões)');
  assert.deepEqual(manual.editorialReview.sources, fontes, 'fontes mantidas enquanto a correção permanece no texto');
  assert.equal(manual.correctionNotes.length, 1, 'nota pública mantida enquanto a correção permanece no texto');

  assert.equal(bySlug[slug('fonte-editor')].action, 'revertido');
  assert.equal(bySlug[slug('fonte-editor')].estadoAnteriorRestaurado, false);
  assert.deepEqual(bySlug[slug('fonte-editor')].preservados, ['fontes-posteriores']);
  const editorReview = await db.articleEditorialReview.findUnique({ where: { articleId: created['fonte-editor'].id } });
  assert.deepEqual(editorReview.sources, [editorSource], 'fonte do editor mantida');
  assert.equal((await stateOf(slug('fonte-editor'))).title, 'Título fonte-editor');

  // Sem revisão e sem CMS antes do plano: as linhas criadas pelo plano saem e o estado anterior volta por inteiro (salvo a data real).
  assert.equal(bySlug[slug('limpo')].estadoAnteriorRestaurado, true);
  assert.equal(await db.articleEditorialReview.count({ where: { articleId: created.limpo.id } }), 0);
  assert.equal(await db.articleCms.count({ where: { articleId: created.limpo.id } }), 0);
  assert.equal(await db.articleCorrectionNote.count({ where: { articleId: created.limpo.id } }), 0);

  const reversals = await db.articleCorrectionAudit.findMany({ where: { articleSlug: { contains: suffix }, source: 'reversao' } });
  assert.equal(reversals.length, 3);
  for (const audit of reversals) assert.match(audit.note, /2026-12-23T09:30:00.000Z/);

  // Idempotência: repetir não altera nada.
  const afterFirst = await snapshot();
  const again = await rollbackPlan(db, backup, { aceitarRevisaoManual: true });
  assert.deepEqual(again.map(({ slug: s, action }) => [s, action]), [
    [slug('alvo'), 'ignorar'], [slug('posterior'), 'revisao-manual'], [slug('fonte-editor'), 'ignorar'], [slug('limpo'), 'ignorar'],
  ]);
  assert.deepEqual(await snapshot(), afterFirst);
  assert.equal(await db.articleCorrectionAudit.count({ where: { articleSlug: { contains: suffix }, source: 'reversao' } }), 3);
  assert.equal(checksum, backup.checksum);
  console.log('OK reversão: interrompida com conflito, revisão manual sem mistura de versões, fontes citadas e do editor mantidas, nota preservada quando a correção permanece, data real e idempotência');
} finally {
  await db.article.deleteMany({ where: { slug: { contains: suffix } } });
  await db.$disconnect();
  await rm(dir, { recursive: true, force: true });
}
