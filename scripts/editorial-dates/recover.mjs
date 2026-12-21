// Recuperação em massa de datas editoriais comprovadas.
//
// Modo padrão: dry-run. Lê o banco, compara com o plano e imprime o relatório de evidências e o hash do plano.
//   node scripts/editorial-dates/recover.mjs --plan plano.json [--report relatorio.json]
// Aplicação (somente entradas "confirmada", somente onde a data está vazia, numa única transação):
//   EDITORIAL_DATES_CONFIRM=aplicar-datas-comprovadas node scripts/editorial-dates/recover.mjs \
//     --plan plano.json --apply --plan-hash <hash do dry-run> --rollback-file reversao.json
// Reversão (restaura o estado anterior onde o valor aplicado ainda está gravado):
//   EDITORIAL_DATES_CONFIRM=aplicar-datas-comprovadas node scripts/editorial-dates/recover.mjs --rollback reversao.json
//
// Bancos fora do loopback exigem também EDITORIAL_DATES_TARGET=producao-autorizada.
// A tabela ArticleDateAudit (prisma/sql/20261222_article_date_audit.sql) precisa existir.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { PrismaClient } from '@prisma/client';
import { editorialDateError } from '../../src/lib/editorial-dates.ts';

export const CONFIRMATION = 'aplicar-datas-comprovadas';
export const REMOTE_CONFIRMATION = 'producao-autorizada';
const FIELDS = new Set(['publishedAt', 'editedAt']);
const CLASSIFICATIONS = new Set(['confirmada', 'provavel', 'desconhecida']);

export function validatePlan(plan) {
  if (!plan || !Array.isArray(plan.entradas)) throw new Error('Plano inválido: esperado { "entradas": [...] }.');
  const seen = new Set();
  return plan.entradas.map((entry, index) => {
    const where = `entrada ${index + 1}`;
    if (typeof entry.slug !== 'string' || !entry.slug) throw new Error(`${where}: slug ausente.`);
    if (!FIELDS.has(entry.field)) throw new Error(`${where}: field deve ser publishedAt ou editedAt.`);
    if (!CLASSIFICATIONS.has(entry.classification)) throw new Error(`${where}: classification inválida.`);
    if (typeof entry.evidence !== 'string' || entry.evidence.trim().length < 10) throw new Error(`${where}: evidência obrigatória (mínimo 10 caracteres).`);
    const value = new Date(entry.value);
    if (typeof entry.value !== 'string' || Number.isNaN(value.getTime())) throw new Error(`${where}: value deve ser data ISO 8601.`);
    const key = `${entry.slug}:${entry.field}`;
    if (seen.has(key)) throw new Error(`${where}: ${key} repetido.`);
    seen.add(key);
    return { slug: entry.slug, field: entry.field, value, classification: entry.classification, evidence: entry.evidence.trim() };
  });
}

// Decide, para cada entrada, se será aplicada e por quê. Não altera nada.
export async function buildReport(client, entries, now = new Date()) {
  const articles = await client.article.findMany({
    where: { slug: { in: [...new Set(entries.map(({ slug }) => slug))] } },
    select: { id: true, slug: true, published: true, createdAt: true, publication: { select: { publishedAt: true } }, editorialEdit: { select: { editedAt: true } } },
  });
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const planned = new Map(entries.filter(({ classification }) => classification === 'confirmada').map((entry) => [`${entry.slug}:${entry.field}`, entry.value]));

  const items = entries.map((entry) => {
    const article = bySlug.get(entry.slug);
    const base = { ...entry, value: entry.value.toISOString() };
    if (!article) return { ...base, action: 'ignorar', reason: 'artigo não encontrado' };
    const current = {
      publishedAt: article.publication?.publishedAt ?? null,
      editedAt: article.editorialEdit?.editedAt ?? null,
    };
    const withCurrent = {
      ...base, articleId: article.id,
      previousValue: current[entry.field]?.toISOString() ?? null,
      rowExisted: entry.field === 'publishedAt' ? Boolean(article.publication) : Boolean(article.editorialEdit),
    };
    if (entry.classification !== 'confirmada') return { ...withCurrent, action: 'ignorar', reason: `classificação ${entry.classification}: exige evidência adicional e aprovação` };
    if (!article.published) return { ...withCurrent, action: 'ignorar', reason: 'artigo não publicado' };
    if (current[entry.field]) return { ...withCurrent, action: 'ignorar', reason: 'data já registrada (o script nunca sobrescreve)' };
    const publishedAt = entry.field === 'publishedAt' ? entry.value : current.publishedAt ?? planned.get(`${entry.slug}:publishedAt`) ?? null;
    const editedAt = entry.field === 'editedAt' ? entry.value : current.editedAt ?? planned.get(`${entry.slug}:editedAt`) ?? null;
    const error = editorialDateError({
      publishedAt, editedAt, createdAt: article.createdAt, now, checkPublishedAgainstCreation: entry.field === 'publishedAt',
    });
    if (error) return { ...withCurrent, action: 'ignorar', reason: error };
    return { ...withCurrent, action: 'aplicar', reason: 'confirmada e vazia no banco' };
  });
  const applicable = items.filter(({ action }) => action === 'aplicar');
  const hash = createHash('sha256').update(JSON.stringify(applicable.map(
    ({ articleId, field, value, previousValue, rowExisted, evidence }) => ({ articleId, field, value, previousValue, rowExisted, evidence }),
  ))).digest('hex');
  return { generatedAt: now.toISOString(), hash, totals: { entradas: items.length, aplicar: applicable.length, ignorar: items.length - applicable.length }, items };
}

async function writeDate(tx, articleId, field, value) {
  if (field === 'publishedAt') {
    if (value === null) return tx.articlePublication.deleteMany({ where: { articleId } });
    return tx.articlePublication.upsert({ where: { articleId }, create: { articleId, publishedAt: value }, update: { publishedAt: value } });
  }
  if (value === null) return tx.articleEditorialEdit.deleteMany({ where: { articleId } });
  return tx.articleEditorialEdit.upsert({ where: { articleId }, create: { articleId, editedAt: value }, update: { editedAt: value } });
}

export async function applyPlan(client, entries, expectedHash, { now = new Date(), onRollback } = {}) {
  return client.$transaction(async (tx) => {
    const report = await buildReport(tx, entries, now);
    if (report.hash !== expectedHash) {
      throw new Error(`O hash do plano mudou (esperado ${expectedHash}, atual ${report.hash}). Rode o dry-run de novo e revise.`);
    }
    const applied = report.items.filter(({ action }) => action === 'aplicar');
    const rollback = {
      createdAt: now.toISOString(), planHash: report.hash,
      entries: applied.map(({ articleId, slug, field, value, previousValue, rowExisted }) => ({ articleId, slug, field, appliedValue: value, previousValue, rowExisted })),
    };
    // O arquivo de reversão é gravado antes da alteração: se a escrita falhar, nada é aplicado.
    if (onRollback) await onRollback(rollback);
    for (const item of applied) {
      const value = new Date(item.value);
      await writeDate(tx, item.articleId, item.field, value);
      await tx.articleDateAudit.create({
        data: { articleId: item.articleId, field: item.field, previousValue: null, newValue: value, evidence: item.evidence, source: 'script' },
      });
    }
    return { report, rollback };
  }, { isolationLevel: 'Serializable', timeout: 60_000 });
}

export async function rollbackPlan(client, rollback) {
  return client.$transaction(async (tx) => {
    const results = [];
    for (const entry of rollback.entries) {
      const current = entry.field === 'publishedAt'
        ? (await tx.articlePublication.findUnique({ where: { articleId: entry.articleId } }))?.publishedAt
        : (await tx.articleEditorialEdit.findUnique({ where: { articleId: entry.articleId } }))?.editedAt;
      if (current?.toISOString() !== entry.appliedValue) {
        results.push({ ...entry, action: 'ignorar', reason: 'valor atual difere do aplicado (alterado depois); revise manualmente' });
        continue;
      }
      const previous = entry.previousValue ? new Date(entry.previousValue) : null;
      if (entry.field === 'publishedAt' && entry.rowExisted && previous === null) {
        await tx.articlePublication.update({ where: { articleId: entry.articleId }, data: { publishedAt: null } });
      } else {
        await writeDate(tx, entry.articleId, entry.field, previous);
      }
      await tx.articleDateAudit.create({
        data: {
          articleId: entry.articleId, field: entry.field, previousValue: current, newValue: previous,
          evidence: `Reversão do plano ${rollback.planHash}`, source: 'reversao',
        },
      });
      results.push({ ...entry, action: 'revertido' });
    }
    return results;
  }, { isolationLevel: 'Serializable', timeout: 60_000 });
}

export function requireConfirmation(env) {
  if (env.EDITORIAL_DATES_CONFIRM !== CONFIRMATION) {
    throw new Error(`Defina EDITORIAL_DATES_CONFIRM=${CONFIRMATION} para gravar.`);
  }
  const url = new URL(env.DATABASE_URL ?? 'postgresql://invalid');
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)
    && ![...url.searchParams.keys()].some((key) => ['host', 'hostaddr', 'service'].includes(key.toLowerCase()));
  if (!loopback && env.EDITORIAL_DATES_TARGET !== REMOTE_CONFIRMATION) {
    throw new Error(`Banco fora do loopback: defina EDITORIAL_DATES_TARGET=${REMOTE_CONFIRMATION} somente com autorização expressa.`);
  }
}

async function main() {
  const { values } = parseArgs({
    options: {
      plan: { type: 'string' }, report: { type: 'string' }, apply: { type: 'boolean' },
      'plan-hash': { type: 'string' }, 'rollback-file': { type: 'string' }, rollback: { type: 'string' },
    },
  });
  const client = new PrismaClient();
  try {
    if (values.rollback) {
      requireConfirmation(process.env);
      const results = await rollbackPlan(client, JSON.parse(await readFile(values.rollback, 'utf8')));
      console.log(JSON.stringify(results, null, 2));
      return;
    }
    if (!values.plan) throw new Error('Informe --plan <arquivo.json>.');
    const entries = validatePlan(JSON.parse(await readFile(values.plan, 'utf8')));
    if (!values.apply) {
      const report = await buildReport(client, entries);
      if (values.report) await writeFile(values.report, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
      for (const item of report.items) console.log(`${item.action.padEnd(8)} ${item.slug} ${item.field} ${item.value} — ${item.reason}`);
      console.log(`\nDry-run: ${report.totals.aplicar} a aplicar, ${report.totals.ignorar} ignoradas. Hash do plano: ${report.hash}`);
      return;
    }
    requireConfirmation(process.env);
    if (!values['plan-hash'] || !values['rollback-file']) throw new Error('A aplicação exige --plan-hash e --rollback-file.');
    const { report } = await applyPlan(client, entries, values['plan-hash'], {
      onRollback: (rollback) => writeFile(values['rollback-file'], JSON.stringify(rollback, null, 2) + '\n', { flag: 'wx' }),
    });
    console.log(`Aplicadas ${report.totals.aplicar} datas. Reversão em ${values['rollback-file']}.`);
  } finally {
    await client.$disconnect();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
