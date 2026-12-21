// Aplicação futura das correções editoriais aprovadas (lotes da Fase 5.1), formato 2.
//
// Dry-run (padrão, não grava nada): confere cada artigo contra o hash do estado aprovado e imprime o hash do plano.
// Funciona também no esquema atual de produção, sem as tabelas de revisão e de notas.
//   node scripts/editorial-corrections/apply.mjs --plan lote-01.plano.json [--report relatorio.json]
// Aplicação (numa única transação; backup selado gravado antes de qualquer alteração):
//   EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas node scripts/editorial-corrections/apply.mjs \
//     --plan lote-01.plano.json --apply --plan-hash <hash do dry-run> --backup backup-lote-01.json
// Reversão (confere checksum, banco de origem e auditoria; desfaz só o que ainda está como o plano deixou):
//   EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas node scripts/editorial-corrections/apply.mjs --rollback backup-lote-01.json
//
// O que o plano grava: texto e SEO do artigo, campos de capa, tags, as fontes verificadas na revisão
// editorial (ArticleEditorialReview.sources e evidenceNotes) e a nota pública de correção (ArticleCorrectionNote).
// Nunca altera slug, categoria, autor, datas de publicação, visualizações ou status de publicação.
// Bancos fora do loopback exigem também EDITORIAL_CORRECTIONS_TARGET=producao-autorizada.
// Gravar exige os SQL 20261223 (revisão), 20261224 (auditoria) e 20261225 (notas).
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { PrismaClient } from '@prisma/client';
import { sanitizeArticleHtml } from '../../src/lib/article-html.ts';
import { databaseIdentity } from '../editorial-dates/recover.mjs';

export const CONFIRMATION = 'aplicar-correcoes-aprovadas';
export const REMOTE_CONFIRMATION = 'producao-autorizada';
export const PLAN_FORMAT = 'futuroagora/correcoes@2';
export const BACKUP_FORMAT = 'futuroagora/correcoes-backup@2';
export const STATE_VERSION = 'estado@2';

const ARTICLE_FIELDS = ['title', 'excerpt', 'content', 'metaDescription', 'imageUrl'];
const CMS_FIELDS = ['seoTitle', 'imageAlt', 'credit', 'caption', 'tags'];
const EDITABLE = [...ARTICLE_FIELDS, ...CMS_FIELDS];
const LIMITS = { title: 200, excerpt: 1000, content: 250_000, metaDescription: 300, imageUrl: 2000, seoTitle: 500, imageAlt: 500, credit: 500, caption: 500 };
const MAX_SOURCES = 30;
const MAX_EVIDENCE = 5000;

function sha256(value) {
  return createHash('sha256').update(typeof value === 'string' ? value : JSON.stringify(value)).digest('hex');
}
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const clone = (value) => JSON.parse(JSON.stringify(value));

/**
 * Estado editorial de um artigo. Além do texto e do SEO, inclui o que não pode mudar sem nova aprovação:
 * slug, categoria, status e data de publicação, autor, patrocínio, fontes, identificação de imagem sintética
 * e notas públicas de correção. `review` e `notes` são null quando não há linha (ou tabela).
 */
export function articleState(article, review = null, notes = []) {
  const cms = article.cms ?? {};
  return {
    title: article.title, excerpt: article.excerpt, content: article.content,
    metaDescription: article.metaDescription ?? null, imageUrl: article.imageUrl ?? null,
    seoTitle: cms.seoTitle ?? null, imageAlt: cms.imageAlt ?? null, credit: cms.credit ?? null, caption: cms.caption ?? null,
    tags: [...(cms.tags ?? [])],
    slug: article.slug, category: article.category, published: Boolean(article.published), authorName: article.authorName ?? null,
    publishedAt: article.publication?.publishedAt ? new Date(article.publication.publishedAt).toISOString() : null,
    review: review ? {
      sponsored: Boolean(review.sponsored), sponsorName: review.sponsorName ?? null, imageAiGenerated: Boolean(review.imageAiGenerated),
      sources: [...(review.sources ?? [])], evidenceNotes: review.evidenceNotes ?? null,
    } : null,
    notes: notes.map((note) => note.note),
  };
}

// Hash canônico, reproduzível em SQL somente leitura (STATE_HASH_SQL e STATE_HASH_SQL_LEGADO).
// Partes separadas por \x1e; listas por \x1f; campos da revisão por \x1d; nulos viram \x01.
// As evidências internas (evidenceNotes) ficam fora do hash: não aparecem ao leitor.
const NULL_MARK = '\u0001';
export function stateHash(state) {
  const review = state.review
    ? [state.review.sponsored ? '1' : '0', state.review.sponsorName ?? NULL_MARK, state.review.imageAiGenerated ? '1' : '0',
      state.review.sources.join('\u001f')].join('\u001d')
    : NULL_MARK;
  const parts = [STATE_VERSION, ...['title', 'excerpt', 'content', 'metaDescription', 'imageUrl', 'seoTitle', 'imageAlt', 'credit', 'caption']
    .map((field) => state[field] ?? NULL_MARK)];
  parts.push((state.tags ?? []).join('\u001f'), state.slug, state.category, state.published ? '1' : '0',
    state.authorName ?? NULL_MARK, state.publishedAt ?? NULL_MARK, review,
    state.notes?.length ? state.notes.join('\u001f') : NULL_MARK);
  return createHash('sha256').update(parts.join('\u001e'), 'utf8').digest('hex');
}

const HASH_SELECT = (review, notes) => `SELECT a.slug, encode(sha256(convert_to(concat_ws(E'\\x1e', '${STATE_VERSION}',
  coalesce(a.title, E'\\x01'), coalesce(a.excerpt, E'\\x01'), coalesce(a.content, E'\\x01'), coalesce(a."metaDescription", E'\\x01'),
  coalesce(a."imageUrl", E'\\x01'), coalesce(c."seoTitle", E'\\x01'), coalesce(c."imageAlt", E'\\x01'), coalesce(c.credit, E'\\x01'),
  coalesce(c.caption, E'\\x01'), coalesce(array_to_string(c.tags, E'\\x1f'), ''),
  a.slug, a.category, CASE WHEN a.published THEN '1' ELSE '0' END, coalesce(a."authorName", E'\\x01'),
  coalesce(to_char(p."publishedAt", 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), E'\\x01'),
  ${review}, ${notes}), 'UTF8')), 'hex') AS hash
FROM "Article" a LEFT JOIN "ArticleCms" c ON c."articleId" = a.id LEFT JOIN "ArticlePublication" p ON p."articleId" = a.id`;

/** Hash no banco com as tabelas de revisão e de notas (ambiente de teste ou produção após as migrações). */
export const STATE_HASH_SQL = HASH_SELECT(
  `coalesce((SELECT concat_ws(E'\\x1d', CASE WHEN r.sponsored THEN '1' ELSE '0' END, coalesce(r."sponsorName", E'\\x01'),
    CASE WHEN r."imageAiGenerated" THEN '1' ELSE '0' END, array_to_string(r.sources, E'\\x1f'))
    FROM "ArticleEditorialReview" r WHERE r."articleId" = a.id), E'\\x01')`,
  `coalesce((SELECT string_agg(n.note, E'\\x1f' ORDER BY n."correctedAt", n.id) FROM "ArticleCorrectionNote" n WHERE n."articleId" = a.id), E'\\x01')`,
);
/** Mesmo hash no esquema atual de produção, sem as tabelas de revisão e de notas (equivale a "sem revisão" e "sem notas"). */
export const STATE_HASH_SQL_LEGADO = HASH_SELECT(`E'\\x01'`, `E'\\x01'`);

const ARTICLE_SELECT = {
  id: true, slug: true, title: true, excerpt: true, content: true, metaDescription: true, imageUrl: true,
  category: true, published: true, authorName: true, cms: true, publication: { select: { publishedAt: true } },
};

/** Lê os estados editoriais; tolera a ausência das tabelas de revisão e de notas (esquema atual de produção). */
export async function loadStates(client, where) {
  const articles = await client.article.findMany({ where, select: ARTICLE_SELECT });
  const ids = articles.map(({ id }) => id);
  // Consulta ao catálogo (e não try/catch): um erro dentro da transação a abortaria.
  const [tables] = await client.$queryRawUnsafe(`SELECT to_regclass('"ArticleEditorialReview"') IS NOT NULL AS revisao,
    to_regclass('"ArticleCorrectionNote"') IS NOT NULL AS notas`);
  const reviews = tables.revisao ? await client.articleEditorialReview.findMany({ where: { articleId: { in: ids } } }) : [];
  const notes = tables.notas
    ? await client.articleCorrectionNote.findMany({ where: { articleId: { in: ids } }, orderBy: [{ correctedAt: 'asc' }, { id: 'asc' }] })
    : [];
  const reviewBy = new Map(reviews.map((review) => [review.articleId, review]));
  return {
    tables: { revisao: Boolean(tables.revisao), notas: Boolean(tables.notas) },
    states: new Map(articles.map((article) => [article.slug, {
      articleId: article.id,
      state: articleState(article, reviewBy.get(article.id) ?? null, notes.filter((note) => note.articleId === article.id)),
    }])),
  };
}

function validText(field, value, where) {
  if (field === 'tags') {
    if (!Array.isArray(value) || value.length > 12 || value.some((tag) => typeof tag !== 'string' || !tag.trim() || tag.length > 50)) {
      throw new Error(`${where}: tags deve ser uma lista de até 12 textos curtos.`);
    }
    return [...new Set(value.map((tag) => tag.trim().toLocaleLowerCase('pt-BR')))];
  }
  if (value === null && !['title', 'excerpt', 'content'].includes(field)) return null;
  if (typeof value !== 'string' || value.includes('\0') || value.length > LIMITS[field]) throw new Error(`${where}: ${field} inválido.`);
  const trimmed = value.trim();
  if (!trimmed && ['title', 'content'].includes(field)) throw new Error(`${where}: ${field} não pode ficar vazio.`);
  if (field === 'imageUrl' && trimmed && !/^(https:\/\/|\/)/.test(trimmed)) throw new Error(`${where}: imageUrl deve ser HTTPS ou caminho do site.`);
  if (field === 'content') {
    const clean = sanitizeArticleHtml(trimmed).replace(/>\s*\n\s*</g, '><');
    if (!clean.trim()) throw new Error(`${where}: conteúdo vazio após sanitização.`);
    return clean;
  }
  return trimmed;
}

function validSources(value, where) {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_SOURCES) throw new Error(`${where}: fontes deve listar de 1 a ${MAX_SOURCES} URLs verificadas.`);
  return [...new Set(value.map((source) => {
    let url;
    try { url = new URL(String(source).trim()); } catch { throw new Error(`${where}: fonte inválida (${source}).`); }
    if (!['https:', 'http:'].includes(url.protocol) || String(source).length > 2000) throw new Error(`${where}: fonte deve ser URL HTTP(S) (${source}).`);
    return url.href;
  }))];
}

/** Valida o plano aprovado. Campos fora da lista (slug, datas, categoria, publicação) são recusados. */
export function validatePlan(plan) {
  if (!plan || plan.formato !== PLAN_FORMAT || !Array.isArray(plan.entradas)) throw new Error(`Plano inválido: esperado { "formato": "${PLAN_FORMAT}", "lote", "entradas": [...] }.`);
  if (typeof plan.lote !== 'string' || !/^[\w-]{1,40}$/.test(plan.lote)) throw new Error('Plano sem identificação de lote.');
  if (plan.entradas.length === 0 || plan.entradas.length > 10) throw new Error('Cada lote deve ter de 1 a 10 artigos.');
  const seen = new Set();
  const entries = plan.entradas.map((entry, index) => {
    const where = `entrada ${index + 1} (${entry?.slug ?? 'sem slug'})`;
    if (typeof entry.slug !== 'string' || !entry.slug) throw new Error(`${where}: slug ausente.`);
    if (seen.has(entry.slug)) throw new Error(`${where}: slug repetido no lote.`);
    seen.add(entry.slug);
    if (!/^[a-f0-9]{64}$/.test(entry.hashAntes ?? '')) throw new Error(`${where}: hashAntes (estado aprovado) ausente.`);
    if (typeof entry.evidencias !== 'string' || entry.evidencias.trim().length < 10) throw new Error(`${where}: evidências obrigatórias.`);
    if (entry.evidencias.length > 4000) throw new Error(`${where}: evidências com mais de 4000 caracteres.`);
    if (entry.nota !== undefined && entry.nota !== null && (typeof entry.nota !== 'string' || entry.nota.trim().length < 10 || entry.nota.length > 2000)) {
      throw new Error(`${where}: nota de correção deve ter de 10 a 2000 caracteres.`);
    }
    const changes = entry.alteracoes;
    if (!changes || typeof changes !== 'object') throw new Error(`${where}: alteracoes ausente.`);
    const unknown = Object.keys(changes).filter((field) => !EDITABLE.includes(field));
    if (unknown.length) throw new Error(`${where}: campos não permitidos (${unknown.join(', ')}). Slug, datas, categoria e publicação nunca são alterados.`);
    const normalized = Object.fromEntries(Object.entries(changes).map(([field, value]) => [field, validText(field, value, where)]));
    if (!Object.keys(normalized).length) throw new Error(`${where}: nenhuma alteração.`);
    return {
      slug: entry.slug, hashAntes: entry.hashAntes, changes: normalized, sources: validSources(entry.fontes, where),
      note: entry.nota?.trim() || null, evidence: entry.evidencias.trim(),
    };
  });
  return { batch: plan.lote, entries };
}

function mergedReview(previous, sources, evidence, batch) {
  const base = previous ?? { sponsored: false, sponsorName: null, imageAiGenerated: false, sources: [], evidenceNotes: null };
  const merged = [...new Set([...base.sources, ...sources])];
  const tag = `[Correções, lote ${batch}] ${evidence}`;
  const evidenceNotes = base.evidenceNotes?.includes(tag) ? base.evidenceNotes : base.evidenceNotes ? `${base.evidenceNotes}\n\n${tag}` : tag;
  return { ...base, sources: merged, evidenceNotes, problem: merged.length > MAX_SOURCES ? 'fontes acima do limite' : evidenceNotes.length > MAX_EVIDENCE ? 'evidências acima do limite' : null };
}

/** Decide o que será aplicado. Não altera nada. */
export async function buildReport(client, { batch, entries }, now = new Date()) {
  const identity = await databaseIdentity(client);
  const { tables, states } = await loadStates(client, { slug: { in: entries.map(({ slug }) => slug) } });
  const items = entries.map((entry) => {
    const found = states.get(entry.slug);
    if (!found) return { ...entry, action: 'ignorar', reason: 'artigo não encontrado' };
    const before = found.state;
    const currentHash = stateHash(before);
    if (currentHash !== entry.hashAntes) {
      return { ...entry, articleId: found.articleId, currentHash, action: 'ignorar', reason: 'o artigo mudou desde a aprovação (hash diferente): gere a proposta de novo' };
    }
    const { problem, ...review } = mergedReview(before.review, entry.sources, entry.evidence, batch);
    if (problem) return { ...entry, articleId: found.articleId, action: 'ignorar', reason: problem };
    const after = { ...before, ...entry.changes, review, notes: entry.note ? [...before.notes, entry.note] : before.notes };
    const fields = EDITABLE.filter((field) => field in entry.changes && !same(before[field], after[field]));
    if (!same(before.review?.sources ?? [], review.sources)) fields.push('fontes');
    if (entry.note) fields.push('nota');
    if (!fields.length) return { ...entry, articleId: found.articleId, action: 'ignorar', reason: 'sem diferença em relação ao banco' };
    return { ...entry, articleId: found.articleId, before, after, fields, previousHash: currentHash, newHash: stateHash(after), action: 'aplicar' };
  });
  const applicable = items.filter(({ action }) => action === 'aplicar');
  const hash = sha256({
    format: PLAN_FORMAT, database: identity.fingerprint, batch,
    entries: applicable.map(({ articleId, slug, previousHash, newHash, note, sources, evidence }) => ({ articleId, slug, previousHash, newHash, note, sources, evidence })),
  });
  return {
    generatedAt: now.toISOString(), database: identity, batch, hash, tables,
    totals: { entradas: items.length, aplicar: applicable.length, ignorar: items.length - applicable.length },
    items: items.map(({ before, after, ...item }) => ({
      ...item,
      diff: item.fields?.map((field) => ({
        field,
        antes: field === 'fontes' ? before.review?.sources ?? [] : field === 'nota' ? before.notes : before[field],
        depois: field === 'fontes' ? after.review.sources : field === 'nota' ? after.notes : after[field],
      })),
    })),
    _states: Object.fromEntries(applicable.map(({ slug, before, after }) => [slug, { before, after }])),
  };
}

async function writeFields(tx, articleId, state, fields) {
  const article = Object.fromEntries(ARTICLE_FIELDS.filter((field) => fields.includes(field)).map((field) => [field, state[field]]));
  if (Object.keys(article).length) await tx.article.update({ where: { id: articleId }, data: article });
  const cms = Object.fromEntries(CMS_FIELDS.filter((field) => fields.includes(field)).map((field) => [field, state[field]]));
  if (Object.keys(cms).length) await tx.articleCms.upsert({ where: { articleId }, create: { articleId, ...cms }, update: cms });
}

async function setEditedAt(tx, articleId, editedAt) {
  if (editedAt) await tx.articleEditorialEdit.upsert({ where: { articleId }, create: { articleId, editedAt }, update: { editedAt } });
  else await tx.articleEditorialEdit.deleteMany({ where: { articleId } });
}

export function sealBackup(content) {
  return { ...content, checksum: sha256(content) };
}

export function verifyBackup(file) {
  if (!file || typeof file !== 'object' || file.format !== BACKUP_FORMAT) throw new Error('Backup em formato desconhecido.');
  const { checksum, ...content } = file;
  if (typeof checksum !== 'string' || checksum !== sha256(content)) throw new Error('Backup corrompido ou alterado (checksum inválido).');
  if (!Array.isArray(content.entries) || typeof content.database?.fingerprint !== 'string') throw new Error('Backup incompleto.');
  return content;
}

export async function applyPlan(client, plan, expectedHash, { now = new Date(), onBackup } = {}) {
  return client.$transaction(async (tx) => {
    const report = await buildReport(tx, plan, now);
    if (report.hash !== expectedHash) throw new Error(`O hash do plano mudou (esperado ${expectedHash}, atual ${report.hash}). Rode o dry-run de novo e revise.`);
    if (!report.tables.revisao || !report.tables.notas) {
      throw new Error('Gravar exige as tabelas ArticleEditorialReview e ArticleCorrectionNote (SQL 20261223 e 20261225). Nada foi aplicado.');
    }
    const applied = report.items.filter(({ action }) => action === 'aplicar');
    const appliedEditedAt = now.toISOString();
    const backup = sealBackup({
      format: BACKUP_FORMAT, createdAt: now.toISOString(), batch: plan.batch, planHash: report.hash, database: report.database,
      entries: await Promise.all(applied.map(async ({ articleId, slug, fields, previousHash, newHash }) => ({
        articleId, slug, fields, previousHash, newHash,
        previous: report._states[slug].before,
        applied: report._states[slug].after,
        previousEditedAt: (await tx.articleEditorialEdit.findUnique({ where: { articleId } }))?.editedAt?.toISOString() ?? null,
        appliedEditedAt,
        hadCms: Boolean(await tx.articleCms.findUnique({ where: { articleId } })),
        hadReview: report._states[slug].before.review !== null,
      }))),
    });
    // O backup é gravado antes de qualquer alteração: se a escrita falhar, nada é aplicado.
    if (onBackup) await onBackup(backup);
    for (const item of applied) {
      const after = report._states[item.slug].after;
      await writeFields(tx, item.articleId, after, item.fields);
      // Fontes verificadas e evidências entram na revisão editorial (seção pública "Fontes e referências").
      const reviewData = { sources: after.review.sources, evidenceNotes: after.review.evidenceNotes };
      await tx.articleEditorialReview.upsert({ where: { articleId: item.articleId }, create: { articleId: item.articleId, ...reviewData }, update: reviewData });
      if (item.note) await tx.articleCorrectionNote.create({ data: { articleId: item.articleId, note: item.note, origin: 'script', planHash: report.hash, correctedAt: now } });
      // Data real da correção ("Atualizado em"); nunca altera a data de publicação.
      await setEditedAt(tx, item.articleId, now);
      await tx.articleCorrectionAudit.create({
        data: {
          articleId: item.articleId, articleSlug: item.slug, batch: plan.batch, planHash: report.hash, fields: item.fields,
          previousHash: item.previousHash, newHash: item.newHash, note: item.note, source: 'script',
        },
      });
    }
    // Integridade: relê o banco e confere o hash final de cada artigo.
    const { states } = await loadStates(tx, { id: { in: applied.map(({ articleId }) => articleId) } });
    for (const item of applied) {
      if (stateHash(states.get(item.slug)?.state ?? {}) !== item.newHash) throw new Error(`Validação de integridade falhou em ${item.slug}; nada foi aplicado.`);
    }
    return { report, backup };
  }, { isolationLevel: 'Serializable', timeout: 60_000 });
}

/**
 * Reversão campo a campo: cada campo só volta ao valor anterior se ainda estiver exatamente como o plano deixou.
 * Alterações editoriais feitas depois da aplicação são preservadas e listadas em "preservados".
 * Fontes: remove apenas as que o plano acrescentou; as incluídas depois pelo editor ficam.
 * Notas: remove só a nota gravada por este plano. Data de atualização: só volta se não houve edição posterior.
 */
export async function rollbackPlan(client, file) {
  const backup = verifyBackup(file);
  return client.$transaction(async (tx) => {
    const identity = await databaseIdentity(tx);
    if (identity.fingerprint !== backup.database.fingerprint) throw new Error(`Este backup pertence a outro banco (${backup.database.database}); nada foi alterado.`);
    const results = [];
    for (const entry of backup.entries) {
      const audit = await tx.articleCorrectionAudit.findFirst({ where: { articleId: entry.articleId, planHash: backup.planHash, source: 'script', newHash: entry.newHash } });
      if (!audit) { results.push({ slug: entry.slug, action: 'ignorar', reason: 'sem auditoria deste plano para o artigo' }); continue; }
      if (await tx.articleCorrectionAudit.findFirst({ where: { articleId: entry.articleId, planHash: backup.planHash, source: 'reversao' } })) {
        results.push({ slug: entry.slug, action: 'ignorar', reason: 'já revertido' });
        continue;
      }
      if (stateHash(entry.previous) !== entry.previousHash || stateHash(entry.applied) !== entry.newHash) throw new Error(`Backup inconsistente em ${entry.slug}.`);
      const { states } = await loadStates(tx, { id: entry.articleId });
      const current = [...states.values()][0]?.state;
      if (!current) { results.push({ slug: entry.slug, action: 'ignorar', reason: 'artigo não encontrado' }); continue; }

      // Lida antes de gravar: o gatilho de 20261212 atualiza editedAt a cada alteração do artigo.
      const editedAt = (await tx.articleEditorialEdit.findUnique({ where: { articleId: entry.articleId } }))?.editedAt?.toISOString() ?? null;
      const reverted = [];
      const preserved = [];
      const restore = {};
      for (const field of entry.fields.filter((name) => EDITABLE.includes(name))) {
        if (same(current[field], entry.applied[field])) { restore[field] = entry.previous[field]; reverted.push(field); } else preserved.push(field);
      }
      await writeFields(tx, entry.articleId, restore, Object.keys(restore));

      if (current.review) {
        const added = entry.applied.review.sources.filter((source) => !(entry.previous.review?.sources ?? []).includes(source));
        const sources = current.review.sources.filter((source) => !added.includes(source));
        const evidenceReverted = current.review.evidenceNotes === entry.applied.review.evidenceNotes;
        if (!evidenceReverted) preserved.push('evidencias');
        const evidenceNotes = evidenceReverted ? entry.previous.review?.evidenceNotes ?? null : current.review.evidenceNotes;
        if (!same(sources, current.review.sources)) reverted.push('fontes');
        if (current.review.sources.some((source) => !entry.applied.review.sources.includes(source))) preserved.push('fontes-posteriores');
        const row = await tx.articleEditorialReview.findUnique({ where: { articleId: entry.articleId } });
        const untouched = !entry.hadReview && evidenceReverted && sources.length === 0 && !row.sponsored && !row.sponsorName
          && !row.imageAiGenerated && !row.imageAuthor && !row.imageLicense && !row.imageSourceUrl && row.checklist.length === 0;
        if (untouched) await tx.articleEditorialReview.delete({ where: { articleId: entry.articleId } });
        else await tx.articleEditorialReview.update({ where: { articleId: entry.articleId }, data: { sources, evidenceNotes } });
      }
      const { count } = await tx.articleCorrectionNote.deleteMany({ where: { articleId: entry.articleId, origin: 'script', planHash: backup.planHash } });
      if (count) reverted.push('nota');

      if (editedAt === entry.appliedEditedAt) await setEditedAt(tx, entry.articleId, entry.previousEditedAt ? new Date(entry.previousEditedAt) : null);
      else {
        preserved.push('dataAtualizacao');
        await setEditedAt(tx, entry.articleId, editedAt ? new Date(editedAt) : null);
      }
      if (!entry.hadCms) {
        const cms = await tx.articleCms.findUnique({ where: { articleId: entry.articleId } });
        if (cms && !cms.seoTitle && !cms.imageAlt && !cms.credit && !cms.caption && cms.tags.length === 0) await tx.articleCms.delete({ where: { articleId: entry.articleId } });
      }

      const { states: after } = await loadStates(tx, { id: entry.articleId });
      const resultHash = stateHash([...after.values()][0].state);
      await tx.articleCorrectionAudit.create({
        data: {
          articleId: entry.articleId, articleSlug: entry.slug, batch: backup.batch, planHash: backup.planHash,
          fields: reverted.length ? reverted : ['nenhum'], previousHash: stateHash(current), newHash: resultHash,
          note: `Reversão do plano ${backup.planHash}${preserved.length ? `; preservados: ${preserved.join(', ')}` : ''}`, source: 'reversao',
        },
      });
      results.push(preserved.length
        ? { slug: entry.slug, action: 'revertido-parcial', revertidos: reverted, preservados: preserved }
        : { slug: entry.slug, action: 'revertido', estadoAnteriorRestaurado: resultHash === entry.previousHash });
    }
    return results;
  }, { isolationLevel: 'Serializable', timeout: 60_000 });
}

export function requireConfirmation(env) {
  if (env.EDITORIAL_CORRECTIONS_CONFIRM !== CONFIRMATION) throw new Error(`Defina EDITORIAL_CORRECTIONS_CONFIRM=${CONFIRMATION} para gravar.`);
  const url = new URL(env.DATABASE_URL ?? 'postgresql://invalid');
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)
    && ![...url.searchParams.keys()].some((key) => ['host', 'hostaddr', 'service'].includes(key.toLowerCase()));
  if (!loopback && env.EDITORIAL_CORRECTIONS_TARGET !== REMOTE_CONFIRMATION) {
    throw new Error(`Banco fora do loopback: defina EDITORIAL_CORRECTIONS_TARGET=${REMOTE_CONFIRMATION} somente com autorização expressa.`);
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    plan: { type: 'string' }, report: { type: 'string' }, apply: { type: 'boolean' }, 'plan-hash': { type: 'string' },
    backup: { type: 'string' }, rollback: { type: 'string' },
  } });
  const client = new PrismaClient();
  try {
    if (values.rollback) {
      requireConfirmation(process.env);
      const results = await rollbackPlan(client, JSON.parse(await readFile(values.rollback, 'utf8')));
      console.log(JSON.stringify(results, null, 2));
      return;
    }
    if (!values.plan) throw new Error('Informe --plan <arquivo.json>.');
    const plan = validatePlan(JSON.parse(await readFile(values.plan, 'utf8')));
    if (!values.apply) {
      const { _states, ...report } = await buildReport(client, plan);
      if (values.report) await writeFile(values.report, JSON.stringify(report, null, 2));
      console.log(`Lote ${report.batch}: ${report.totals.aplicar} a aplicar, ${report.totals.ignorar} ignorados. Banco: ${report.database.database}.`);
      if (!report.tables.revisao || !report.tables.notas) console.log('Aviso: sem as tabelas de revisão e de notas, este banco aceita só o dry-run.');
      for (const item of report.items) console.log(`- ${item.slug}: ${item.action}${item.reason ? ` (${item.reason})` : ` [${item.fields.join(', ')}]`}`);
      console.log(`Hash do plano: ${report.hash}\nDry-run: nada foi gravado.`);
      return;
    }
    requireConfirmation(process.env);
    if (!values['plan-hash'] || !values.backup) throw new Error('Aplicação exige --plan-hash (do dry-run) e --backup <arquivo>.');
    const { report } = await applyPlan(client, plan, values['plan-hash'], {
      onBackup: (backup) => writeFile(values.backup, JSON.stringify(backup, null, 2), { flag: 'wx' }),
    });
    console.log(`Aplicado: ${report.totals.aplicar} artigo(s). Backup: ${values.backup}`);
  } finally {
    await client.$disconnect();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
