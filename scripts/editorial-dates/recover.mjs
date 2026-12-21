// Recuperação em massa de datas editoriais comprovadas.
//
// Modo padrão: dry-run. Lê o banco, compara com o plano e imprime o relatório de evidências e o hash do plano.
//   node scripts/editorial-dates/recover.mjs --plan plano.json [--report relatorio.json]
// Aplicação (somente entradas "confirmada", somente onde a data está vazia, numa única transação):
//   EDITORIAL_DATES_CONFIRM=aplicar-datas-comprovadas node scripts/editorial-dates/recover.mjs \
//     --plan plano.json --apply --plan-hash <hash do dry-run> --rollback-file reversao.json
// Reversão (confere checksum, identidade do banco e auditoria; restaura onde o valor aplicado ainda está gravado):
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
    if (typeof entry.evidence !== 'string' || entry.evidence.trim().length < 10 || entry.evidence.trim().length > 1900) throw new Error(`${where}: evidência obrigatória (de 10 a 1.900 caracteres).`);
    const value = new Date(entry.value);
    if (typeof entry.value !== 'string' || Number.isNaN(value.getTime())) throw new Error(`${where}: value deve ser data ISO 8601.`);
    const key = `${entry.slug}:${entry.field}`;
    if (seen.has(key)) throw new Error(`${where}: ${key} repetido.`);
    seen.add(key);
    return { slug: entry.slug, field: entry.field, value, classification: entry.classification, evidence: entry.evidence.trim() };
  });
}

// Identidade do banco: amarra hash do plano e arquivo de reversão ao banco de origem.
// Usa o identificador do cluster (quando o papel pode lê-lo), o nome do banco e,
// no Neon, tenant e timeline (branch). Consultas sem efeito colateral.
export async function databaseIdentity(client) {
  const [row] = await client.$queryRawUnsafe(`
    SELECT current_database() AS database,
           coalesce(current_setting('neon.tenant_id', true), '') AS tenant,
           coalesce(current_setting('neon.timeline_id', true), '') AS timeline,
           coalesce(host(inet_server_addr()), 'socket') AS address,
           coalesce(inet_server_port(), 0) AS port,
           has_function_privilege('pg_control_system()', 'execute') AS can_read_system`);
  let system = '';
  if (row.can_read_system) {
    const [control] = await client.$queryRawUnsafe('SELECT system_identifier::text AS id FROM pg_control_system()');
    system = control.id;
  }
  const identity = { database: row.database, tenant: row.tenant, timeline: row.timeline, system, address: row.address, port: Number(row.port) };
  return { ...identity, fingerprint: sha256(identity) };
}

function sha256(value) {
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}

const reject = (item, reason) => ({ ...item, action: 'ignorar', reason });

// Decide, para cada entrada, se será aplicada e por quê. Não altera nada.
// Publicação e atualização do mesmo artigo são validadas em conjunto: uma atualização
// nunca é aplicada se depende de uma publicação rejeitada.
export async function buildReport(client, entries, now = new Date()) {
  const identity = await databaseIdentity(client);
  const articles = await client.article.findMany({
    where: { slug: { in: [...new Set(entries.map(({ slug }) => slug))] } },
    select: { id: true, slug: true, published: true, createdAt: true, publication: { select: { publishedAt: true } }, editorialEdit: { select: { editedAt: true } } },
  });
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const decisions = new Map();

  for (const slug of new Set(entries.map((entry) => entry.slug))) {
    const group = entries.filter((entry) => entry.slug === slug);
    const article = bySlug.get(slug);
    const current = { publishedAt: article?.publication?.publishedAt ?? null, editedAt: article?.editorialEdit?.editedAt ?? null };
    const items = Object.fromEntries(group.map((entry) => [entry.field, {
      ...entry, value: entry.value.toISOString(), articleId: article?.id,
      previousValue: current[entry.field]?.toISOString() ?? null,
      rowExisted: entry.field === 'publishedAt' ? Boolean(article?.publication) : Boolean(article?.editorialEdit),
    }]));
    const verdict = {};
    for (const [field, item] of Object.entries(items)) {
      if (!article) verdict[field] = reject(item, 'artigo não encontrado');
      else if (item.classification !== 'confirmada') verdict[field] = reject(item, `classificação ${item.classification}: exige evidência adicional e aprovação`);
      else if (!article.published) verdict[field] = reject(item, 'artigo não publicado');
      else if (current[field]) verdict[field] = reject(item, 'data já registrada (o script nunca sobrescreve)');
    }

    // 1) Publicação: validada com a atualização já gravada.
    const pub = items.publishedAt;
    if (pub && !verdict.publishedAt) {
      const error = editorialDateError({ publishedAt: new Date(pub.value), editedAt: current.editedAt, createdAt: article.createdAt, now });
      verdict.publishedAt = error ? reject(pub, error) : { ...pub, action: 'aplicar', reason: 'confirmada e vazia no banco' };
    }
    const finalPublished = verdict.publishedAt?.action === 'aplicar' ? new Date(pub.value) : current.publishedAt;

    // 2) Atualização: depende da publicação efetivamente resultante.
    const edit = items.editedAt;
    if (edit && !verdict.editedAt) {
      if (pub && verdict.publishedAt.action !== 'aplicar' && !current.publishedAt) {
        verdict.editedAt = reject(edit, `depende da publicação rejeitada (${verdict.publishedAt.reason})`);
      } else {
        const error = editorialDateError({
          publishedAt: finalPublished, editedAt: new Date(edit.value), createdAt: article.createdAt, now,
          checkPublishedAgainstCreation: verdict.publishedAt?.action === 'aplicar',
        });
        verdict.editedAt = error ? reject(edit, error) : { ...edit, action: 'aplicar', reason: 'confirmada e vazia no banco' };
      }
    }

    // 3) Conferência final do par resultante.
    if (article) {
      const finalEdited = verdict.editedAt?.action === 'aplicar' ? new Date(edit.value) : current.editedAt;
      const error = editorialDateError({
        publishedAt: finalPublished, editedAt: finalEdited, createdAt: article.createdAt, now,
        checkPublishedAgainstCreation: verdict.publishedAt?.action === 'aplicar',
      });
      if (error) for (const field of Object.keys(verdict)) {
        if (verdict[field].action === 'aplicar') verdict[field] = reject(verdict[field], `par de datas inconsistente: ${error}`);
      }
    }
    for (const [field, item] of Object.entries(verdict)) decisions.set(`${slug}:${field}`, item);
  }

  const items = entries.map((entry) => decisions.get(`${entry.slug}:${entry.field}`));
  const applicable = items.filter(({ action }) => action === 'aplicar');
  const hash = sha256({
    database: identity.fingerprint,
    entries: applicable.map(({ articleId, slug, field, value, previousValue, rowExisted, evidence }) => ({ articleId, slug, field, value, previousValue, rowExisted, evidence })),
  });
  return {
    generatedAt: now.toISOString(), database: identity, hash,
    totals: { entradas: items.length, aplicar: applicable.length, ignorar: items.length - applicable.length }, items,
  };
}

async function writeDate(tx, articleId, field, value) {
  if (field === 'publishedAt') {
    if (value === null) return tx.articlePublication.deleteMany({ where: { articleId } });
    return tx.articlePublication.upsert({ where: { articleId }, create: { articleId, publishedAt: value }, update: { publishedAt: value } });
  }
  if (value === null) return tx.articleEditorialEdit.deleteMany({ where: { articleId } });
  return tx.articleEditorialEdit.upsert({ where: { articleId }, create: { articleId, editedAt: value }, update: { editedAt: value } });
}

export const ROLLBACK_FORMAT = 'futuroagora/editorial-dates-rollback@1';

// O checksum cobre todo o conteúdo do arquivo: qualquer edição o invalida.
export function sealRollback(content) {
  return { ...content, checksum: sha256(content) };
}

export function verifyRollback(file) {
  if (!file || typeof file !== 'object' || file.format !== ROLLBACK_FORMAT) throw new Error('Arquivo de reversão em formato desconhecido.');
  const { checksum, ...content } = file;
  if (typeof checksum !== 'string' || checksum !== sha256(content)) throw new Error('Arquivo de reversão corrompido ou alterado (checksum inválido).');
  if (!Array.isArray(content.entries) || typeof content.database?.fingerprint !== 'string') throw new Error('Arquivo de reversão incompleto.');
  return content;
}

export async function applyPlan(client, entries, expectedHash, { now = new Date(), onRollback } = {}) {
  return client.$transaction(async (tx) => {
    const report = await buildReport(tx, entries, now);
    if (report.hash !== expectedHash) {
      throw new Error(`O hash do plano mudou (esperado ${expectedHash}, atual ${report.hash}). Rode o dry-run de novo neste banco e revise.`);
    }
    const applied = report.items.filter(({ action }) => action === 'aplicar');
    const rollback = sealRollback({
      format: ROLLBACK_FORMAT, createdAt: now.toISOString(), planHash: report.hash,
      database: report.database,
      entries: applied.map(({ articleId, slug, field, value, previousValue, rowExisted }) => ({ articleId, slug, field, appliedValue: value, previousValue, rowExisted })),
    });
    // O arquivo de reversão é gravado antes da alteração: se a escrita falhar, nada é aplicado.
    if (onRollback) await onRollback(rollback);
    for (const item of applied) {
      const value = new Date(item.value);
      await writeDate(tx, item.articleId, item.field, value);
      await tx.articleDateAudit.create({
        data: {
          articleId: item.articleId, articleSlug: item.slug, field: item.field, previousValue: null, newValue: value,
          evidence: `${item.evidence} [plano ${report.hash.slice(0, 16)}]`.slice(0, 2000), source: 'script',
        },
      });
    }
    return { report, rollback };
  }, { isolationLevel: 'Serializable', timeout: 60_000 });
}

export async function rollbackPlan(client, file) {
  const rollback = verifyRollback(file);
  return client.$transaction(async (tx) => {
    const identity = await databaseIdentity(tx);
    if (identity.fingerprint !== rollback.database.fingerprint) {
      throw new Error(`Este arquivo de reversão pertence a outro banco (${rollback.database.database}); nada foi alterado.`);
    }
    const marker = `[plano ${rollback.planHash.slice(0, 16)}]`;
    const results = [];
    for (const entry of rollback.entries) {
      // Só reverte o que este plano comprovadamente gravou (registro de auditoria correspondente).
      const audit = await tx.articleDateAudit.findFirst({
        where: { articleId: entry.articleId, field: entry.field, source: 'script', newValue: new Date(entry.appliedValue), evidence: { endsWith: marker } },
      });
      if (!audit) {
        results.push({ ...entry, action: 'ignorar', reason: 'sem registro de auditoria deste plano para o artigo' });
        continue;
      }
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
          articleId: entry.articleId, articleSlug: entry.slug, field: entry.field, previousValue: current, newValue: previous,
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
      console.log(`Banco: ${report.database.database} (identidade ${report.database.fingerprint.slice(0, 16)})`);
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
