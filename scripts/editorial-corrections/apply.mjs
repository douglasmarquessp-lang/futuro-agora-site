// Aplicação futura das correções editoriais aprovadas (lotes da Fase 5.1).
//
// Dry-run (padrão, não grava nada): confere cada artigo contra o hash do estado aprovado e imprime o hash do plano.
//   node scripts/editorial-corrections/apply.mjs --plan lote-01.json [--report relatorio.json]
// Aplicação (numa única transação; backup selado gravado antes de qualquer alteração):
//   EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas node scripts/editorial-corrections/apply.mjs \
//     --plan lote-01.json --apply --plan-hash <hash do dry-run> --backup backup-lote-01.json
// Reversão (confere checksum, banco de origem, auditoria e se o artigo não mudou desde a aplicação):
//   EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas node scripts/editorial-corrections/apply.mjs --rollback backup-lote-01.json
//
// Nunca altera slug, categoria, datas de publicação, visualizações ou status de publicação.
// Bancos fora do loopback exigem também EDITORIAL_CORRECTIONS_TARGET=producao-autorizada.
// A tabela ArticleCorrectionAudit (prisma/sql/20261224_article_correction_audit.sql) precisa existir para gravar.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { PrismaClient } from '@prisma/client';
import { sanitizeArticleHtml } from '../../src/lib/article-html.ts';
import { databaseIdentity } from '../editorial-dates/recover.mjs';

export const CONFIRMATION = 'aplicar-correcoes-aprovadas';
export const REMOTE_CONFIRMATION = 'producao-autorizada';
export const PLAN_FORMAT = 'futuroagora/correcoes@1';
export const BACKUP_FORMAT = 'futuroagora/correcoes-backup@1';

const ARTICLE_FIELDS = ['title', 'excerpt', 'content', 'metaDescription', 'imageUrl'];
const CMS_FIELDS = ['seoTitle', 'imageAlt', 'credit', 'caption', 'tags'];
const LIMITS = { title: 200, excerpt: 1000, content: 250_000, metaDescription: 300, imageUrl: 2000, seoTitle: 500, imageAlt: 500, credit: 500, caption: 500 };

function sha256(value) {
  return createHash('sha256').update(typeof value === 'string' ? value : JSON.stringify(value)).digest('hex');
}

/** Estado editorial de um artigo, na forma usada pelos hashes de integridade. */
export function articleState(article) {
  const cms = article.cms ?? {};
  return {
    title: article.title, excerpt: article.excerpt, content: article.content,
    metaDescription: article.metaDescription ?? null, imageUrl: article.imageUrl ?? null,
    seoTitle: cms.seoTitle ?? null, imageAlt: cms.imageAlt ?? null, credit: cms.credit ?? null, caption: cms.caption ?? null,
    tags: [...(cms.tags ?? [])],
  };
}

// Hash canônico reproduzível em SQL (read-only) para gerar o hashAntes das propostas:
//   encode(sha256(convert_to(concat_ws(E'\x1e', coalesce(title, E'\x01'), ..., coalesce(array_to_string(tags, E'\x1f'), '')), 'UTF8')), 'hex')
// Campos nulos viram \x01; tags ausentes viram texto vazio. Ver STATE_HASH_SQL.
const NULL_MARK = '\u0001';
export function stateHash(state) {
  const parts = ['title', 'excerpt', 'content', 'metaDescription', 'imageUrl', 'seoTitle', 'imageAlt', 'credit', 'caption']
    .map((field) => state[field] ?? NULL_MARK);
  parts.push((state.tags ?? []).join('\u001f'));
  return createHash('sha256').update(parts.join('\u001e'), 'utf8').digest('hex');
}

/** Consulta somente leitura que calcula, no banco, o mesmo hash de stateHash para cada slug. */
export const STATE_HASH_SQL = `SELECT a.slug, encode(sha256(convert_to(concat_ws(E'\\x1e',
  coalesce(a.title, E'\\x01'), coalesce(a.excerpt, E'\\x01'), coalesce(a.content, E'\\x01'), coalesce(a."metaDescription", E'\\x01'),
  coalesce(a."imageUrl", E'\\x01'), coalesce(c."seoTitle", E'\\x01'), coalesce(c."imageAlt", E'\\x01'), coalesce(c.credit, E'\\x01'),
  coalesce(c.caption, E'\\x01'), coalesce(array_to_string(c.tags, E'\\x1f'), '')), 'UTF8')), 'hex') AS hash
FROM "Article" a LEFT JOIN "ArticleCms" c ON c."articleId" = a.id`;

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
    if (entry.nota !== undefined && entry.nota !== null && (typeof entry.nota !== 'string' || entry.nota.length > 2000)) throw new Error(`${where}: nota inválida.`);
    const changes = entry.alteracoes;
    if (!changes || typeof changes !== 'object') throw new Error(`${where}: alteracoes ausente.`);
    const unknown = Object.keys(changes).filter((field) => ![...ARTICLE_FIELDS, ...CMS_FIELDS].includes(field));
    if (unknown.length) throw new Error(`${where}: campos não permitidos (${unknown.join(', ')}). Slug, datas, categoria e publicação nunca são alterados.`);
    const normalized = Object.fromEntries(Object.entries(changes).map(([field, value]) => [field, validText(field, value, where)]));
    if (!Object.keys(normalized).length) throw new Error(`${where}: nenhuma alteração.`);
    return { slug: entry.slug, hashAntes: entry.hashAntes, changes: normalized, note: entry.nota?.trim() || null, evidence: entry.evidencias.trim() };
  });
  return { batch: plan.lote, entries };
}

const SELECT = { id: true, slug: true, title: true, excerpt: true, content: true, metaDescription: true, imageUrl: true, cms: true };

/** Decide o que será aplicado. Não altera nada. */
export async function buildReport(client, { batch, entries }, now = new Date()) {
  const identity = await databaseIdentity(client);
  const articles = await client.article.findMany({ where: { slug: { in: entries.map(({ slug }) => slug) } }, select: SELECT });
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const items = entries.map((entry) => {
    const article = bySlug.get(entry.slug);
    if (!article) return { ...entry, action: 'ignorar', reason: 'artigo não encontrado' };
    const before = articleState(article);
    const currentHash = stateHash(before);
    if (currentHash !== entry.hashAntes) {
      return { ...entry, articleId: article.id, currentHash, action: 'ignorar', reason: 'o artigo mudou desde a aprovação (hash diferente): gere a proposta de novo' };
    }
    const after = { ...before, ...entry.changes };
    const fields = Object.keys(entry.changes).filter((field) => JSON.stringify(before[field]) !== JSON.stringify(after[field]));
    if (!fields.length) return { ...entry, articleId: article.id, action: 'ignorar', reason: 'sem diferença em relação ao banco' };
    return { ...entry, articleId: article.id, before, after, fields, previousHash: currentHash, newHash: stateHash(after), action: 'aplicar' };
  });
  const applicable = items.filter(({ action }) => action === 'aplicar');
  const hash = sha256({
    database: identity.fingerprint, batch,
    entries: applicable.map(({ articleId, slug, previousHash, newHash, note }) => ({ articleId, slug, previousHash, newHash, note })),
  });
  return {
    generatedAt: now.toISOString(), database: identity, batch, hash,
    totals: { entradas: items.length, aplicar: applicable.length, ignorar: items.length - applicable.length },
    items: items.map(({ before, after, ...item }) => ({ ...item, diff: item.fields?.map((field) => ({ field, antes: before[field], depois: after[field] })) })),
    _states: Object.fromEntries(applicable.map(({ slug, before, after }) => [slug, { before, after }])),
  };
}

async function writeState(tx, articleId, state, editedAt) {
  await tx.article.update({
    where: { id: articleId },
    data: { title: state.title, excerpt: state.excerpt, content: state.content, metaDescription: state.metaDescription, imageUrl: state.imageUrl },
  });
  const cms = { seoTitle: state.seoTitle, imageAlt: state.imageAlt, credit: state.credit, caption: state.caption, tags: state.tags };
  await tx.articleCms.upsert({ where: { articleId }, create: { articleId, ...cms }, update: cms });
  // Data real da correção ("Atualizado em"); nunca altera a data de publicação.
  if (editedAt) await tx.articleEditorialEdit.upsert({ where: { articleId }, create: { articleId, editedAt }, update: { editedAt } });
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
    const applied = report.items.filter(({ action }) => action === 'aplicar');
    const backup = sealBackup({
      format: BACKUP_FORMAT, createdAt: now.toISOString(), batch: plan.batch, planHash: report.hash, database: report.database,
      entries: await Promise.all(applied.map(async ({ articleId, slug, fields, previousHash, newHash }) => ({
        articleId, slug, fields, previousHash, newHash,
        previous: report._states[slug].before,
        previousEditedAt: (await tx.articleEditorialEdit.findUnique({ where: { articleId } }))?.editedAt?.toISOString() ?? null,
        hadCms: Boolean(await tx.articleCms.findUnique({ where: { articleId } })),
      }))),
    });
    // O backup é gravado antes de qualquer alteração: se a escrita falhar, nada é aplicado.
    if (onBackup) await onBackup(backup);
    for (const item of applied) {
      await writeState(tx, item.articleId, report._states[item.slug].after, now);
      await tx.articleCorrectionAudit.create({
        data: {
          articleId: item.articleId, articleSlug: item.slug, batch: plan.batch, planHash: report.hash, fields: item.fields,
          previousHash: item.previousHash, newHash: item.newHash, note: item.note, source: 'script',
        },
      });
    }
    // Integridade: relê o banco e confere o hash final de cada artigo.
    for (const item of applied) {
      const saved = await tx.article.findUniqueOrThrow({ where: { id: item.articleId }, select: SELECT });
      if (stateHash(articleState(saved)) !== item.newHash) throw new Error(`Validação de integridade falhou em ${item.slug}; nada foi aplicado.`);
    }
    return { report, backup };
  }, { isolationLevel: 'Serializable', timeout: 60_000 });
}

export async function rollbackPlan(client, file) {
  const backup = verifyBackup(file);
  return client.$transaction(async (tx) => {
    const identity = await databaseIdentity(tx);
    if (identity.fingerprint !== backup.database.fingerprint) throw new Error(`Este backup pertence a outro banco (${backup.database.database}); nada foi alterado.`);
    const results = [];
    for (const entry of backup.entries) {
      const audit = await tx.articleCorrectionAudit.findFirst({ where: { articleId: entry.articleId, planHash: backup.planHash, source: 'script', newHash: entry.newHash } });
      if (!audit) { results.push({ slug: entry.slug, action: 'ignorar', reason: 'sem auditoria deste plano para o artigo' }); continue; }
      const current = await tx.article.findUnique({ where: { id: entry.articleId }, select: SELECT });
      if (!current || stateHash(articleState(current)) !== entry.newHash) {
        results.push({ slug: entry.slug, action: 'ignorar', reason: 'o artigo mudou depois da correção; revise manualmente' });
        continue;
      }
      if (stateHash(entry.previous) !== entry.previousHash) throw new Error(`Backup inconsistente em ${entry.slug}.`);
      await writeState(tx, entry.articleId, entry.previous, null);
      if (!entry.hadCms) await tx.articleCms.deleteMany({ where: { articleId: entry.articleId } });
      if (entry.previousEditedAt) {
        const editedAt = new Date(entry.previousEditedAt);
        await tx.articleEditorialEdit.upsert({ where: { articleId: entry.articleId }, create: { articleId: entry.articleId, editedAt }, update: { editedAt } });
      } else {
        await tx.articleEditorialEdit.deleteMany({ where: { articleId: entry.articleId } });
      }
      await tx.articleCorrectionAudit.create({
        data: {
          articleId: entry.articleId, articleSlug: entry.slug, batch: backup.batch, planHash: backup.planHash, fields: entry.fields,
          previousHash: entry.newHash, newHash: entry.previousHash, note: `Reversão do plano ${backup.planHash}`, source: 'reversao',
        },
      });
      results.push({ slug: entry.slug, action: 'revertido' });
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
