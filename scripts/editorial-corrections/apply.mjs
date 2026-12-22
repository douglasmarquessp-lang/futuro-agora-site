// Aplicação futura das correções editoriais aprovadas (lotes da Fase 5.1/5.2), formato 4.
// Documentação completa: docs/auditoria-seo/correcoes-operacao.md
//
// Dry-run (padrão, não grava nada): confere cada artigo contra o hash do estado aprovado e imprime o hash do plano.
// Funciona também no esquema atual de produção, sem as tabelas de revisão, de notas e de auditoria.
//   node scripts/editorial-corrections/apply.mjs --plan lote-01.plano.json [--report relatorio.json]
// Aplicação (numa única transação; backup selado gravado e relido antes de qualquer alteração):
//   EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas node scripts/editorial-corrections/apply.mjs \
//     --plan lote-01.plano.json --apply --plan-hash <hash do dry-run> --backup backup-lote-01.json [--excluir slug1,slug2]
// Reversão (confere checksum, banco de origem e auditoria; reverte só artigos sem edição posterior):
//   EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas node scripts/editorial-corrections/apply.mjs \
//     --rollback backup-lote-01.json [--aceitar-revisao-manual]
//
// O que o plano grava: texto e SEO do artigo, campos de capa, tags, as fontes verificadas na revisão
// editorial (ArticleEditorialReview.sources e evidenceNotes) e a nota pública de correção (ArticleCorrectionNote).
// Nunca altera identificador, slug, categoria, autor, datas de publicação, visualizações ou status de publicação.
// Bancos fora do loopback exigem também EDITORIAL_CORRECTIONS_TARGET=producao-autorizada.
// Cache: as páginas públicas ficam em cache (ISR). Depois de aplicar ou reverter, o script chama
// POST <REVALIDACAO_URL>/api/revalidar, assinado com REVALIDACAO_SEGREDO (o mesmo valor cadastrado no site).
// No endereço de homologação, REVALIDACAO_ACESSO (usuario:senha) passa pelo login de acesso.
// Só revalidar (por exemplo, depois de uma falha de rede): node scripts/editorial-corrections/apply.mjs --revalidar
// Gravar exige os SQL 20261212 (data de atualização), 20261223 (revisão), 20261224 (auditoria) e 20261225 (notas).
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { PrismaClient } from '@prisma/client';
import { sanitizeArticleHtml } from '../../src/lib/article-html.ts';
import sanitizeHtml from 'sanitize-html';
import { databaseIdentity } from '../editorial-dates/recover.mjs';
import { cabecalhosAssinados, SEGREDO_MINIMO } from '../../src/lib/revalidacao-assinatura.ts';

export const CONFIRMATION = 'aplicar-correcoes-aprovadas';
export const REMOTE_CONFIRMATION = 'producao-autorizada';
export const PLAN_FORMAT = 'futuroagora/correcoes@4';
export const BACKUP_FORMAT = 'futuroagora/correcoes-backup@4';
export const STATE_VERSION = 'estado@4';

// readTime é gravado, mas nunca vem do plano: é recalculado a partir do texto sempre que o corpo muda.
const ARTICLE_FIELDS = ['title', 'excerpt', 'content', 'metaDescription', 'imageUrl', 'readTime'];
const CMS_FIELDS = ['seoTitle', 'imageAlt', 'credit', 'caption', 'tags'];
const WRITABLE = [...ARTICLE_FIELDS, ...CMS_FIELDS];
const EDITABLE = WRITABLE.filter((field) => field !== 'readTime');
const LIMITS = { title: 200, excerpt: 1000, content: 250_000, metaDescription: 300, imageUrl: 2000, seoTitle: 500, imageAlt: 500, credit: 500, caption: 500 };
const MAX_SOURCES = 30;
const MAX_EVIDENCE = 5000;
export const REQUIRED_TABLES = ['ArticleEditorialEdit', 'ArticleEditorialReview', 'ArticleCorrectionNote', 'ArticleCorrectionAudit'];

function sha256(value) {
  return createHash('sha256').update(typeof value === 'string' ? value : JSON.stringify(value)).digest('hex');
}
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const iso = (value) => (value ? new Date(value).toISOString() : null);

/**
 * Estado editorial completo de um artigo. Inclui a identidade permanente (id), o texto e o SEO, a capa
 * (endereço, alt, crédito, legenda, autor, licença, origem e identificação sintética), as datas editoriais
 * (publicação e atualização), autor, categoria, status, patrocínio, checklist, fontes, evidências internas
 * e as notas públicas de correção com seus metadados (texto, data, origem e plano).
 * `review` é null quando não há linha (ou tabela). Notas: a ausência da tabela e a tabela sem registros do artigo
 * são o mesmo estado canônico (lista vazia), para que as migrações aditivas não mudem o hash de nenhum artigo.
 */
export function articleState(article, review = null, notes = null) {
  const cms = article.cms ?? {};
  return {
    id: article.id, slug: article.slug,
    title: article.title, excerpt: article.excerpt, content: article.content,
    metaDescription: article.metaDescription ?? null, imageUrl: article.imageUrl ?? null,
    seoTitle: cms.seoTitle ?? null, imageAlt: cms.imageAlt ?? null, credit: cms.credit ?? null, caption: cms.caption ?? null,
    tags: [...(cms.tags ?? [])],
    category: article.category, emoji: article.emoji ?? null, readTime: article.readTime ?? null,
    published: Boolean(article.published), authorName: article.authorName ?? null,
    publishedAt: iso(article.publication?.publishedAt), editedAt: iso(article.editorialEdit?.editedAt),
    review: review ? {
      sources: [...(review.sources ?? [])], evidenceNotes: review.evidenceNotes ?? null,
      imageAuthor: review.imageAuthor ?? null, imageLicense: review.imageLicense ?? null, imageSourceUrl: review.imageSourceUrl ?? null,
      imageAiGenerated: Boolean(review.imageAiGenerated), sponsored: Boolean(review.sponsored), sponsorName: review.sponsorName ?? null,
      checklist: [...(review.checklist ?? [])],
    } : null,
    notes: (notes ?? []).map((note) => ({
      note: note.note, correctedAt: iso(note.correctedAt), origin: note.origin, planHash: note.planHash ?? null,
    })),
  };
}

// Codificação canônica com prefixo de tamanho (sem separadores que possam colidir com o conteúdo):
//   nulo "N"; booleano "T"/"F"; texto "S<n>:<texto>" (n = caracteres Unicode); lista "L<n>:<itens>";
//   registro de campos fixos "R<n>:<campos>". Reproduzível em SQL somente leitura (STATE_HASH_SQL*).
const encText = (value) => (value === null || value === undefined ? 'N' : `S${[...value].length}:${value}`);
const encBool = (value) => (value ? 'T' : 'F');
const encList = (items, encode) => `L${items.length}:${items.map(encode).join('')}`;
const encRecord = (parts) => `R${parts.length}:${parts.join('')}`;
const encReview = (review) => (review === null ? 'N' : encRecord([
  encList(review.sources, encText), encText(review.evidenceNotes), encText(review.imageAuthor), encText(review.imageLicense),
  encText(review.imageSourceUrl), encBool(review.imageAiGenerated), encBool(review.sponsored), encText(review.sponsorName),
  encList(review.checklist, encText),
]));
const encNote = (note) => encRecord([encText(note.note), encText(note.correctedAt), encText(note.origin), encText(note.planHash)]);

export function canonicalState(state) {
  return encRecord([
    encText(STATE_VERSION), encText(state.id), encText(state.slug),
    ...['title', 'excerpt', 'content', 'metaDescription', 'imageUrl', 'seoTitle', 'imageAlt', 'credit', 'caption'].map((field) => encText(state[field])),
    encList(state.tags ?? [], encText), encText(state.category), encText(state.emoji), encText(state.readTime),
    encBool(state.published), encText(state.authorName), encText(state.publishedAt), encText(state.editedAt),
    encReview(state.review), encList(state.notes ?? [], encNote),
  ]);
}

export function stateHash(state) {
  return createHash('sha256').update(canonicalState(state), 'utf8').digest('hex');
}

// Versões SQL das mesmas funções de codificação.
const sqlText = (expr) => `(CASE WHEN ${expr} IS NULL THEN 'N' ELSE 'S' || char_length(${expr}) || ':' || ${expr} END)`;
const sqlBool = (expr) => `(CASE WHEN ${expr} THEN 'T' ELSE 'F' END)`;
const sqlTs = (expr) => `to_char(${expr}, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')`;
const sqlList = (expr) => `('L' || cardinality(${expr}) || ':' || coalesce((SELECT string_agg(${sqlText('u.e')}, '' ORDER BY u.o) FROM unnest(${expr}) WITH ORDINALITY AS u(e, o)), ''))`;
const sqlRecord = (parts) => `('R${parts.length}:' || ${parts.join(' || ')})`;
const SQL_REVIEW = `coalesce((SELECT ${sqlRecord([
  sqlList('r.sources'), sqlText('r."evidenceNotes"'), sqlText('r."imageAuthor"'), sqlText('r."imageLicense"'), sqlText('r."imageSourceUrl"'),
  sqlBool('r."imageAiGenerated"'), sqlBool('r.sponsored'), sqlText('r."sponsorName"'), sqlList('r.checklist'),
])} FROM "ArticleEditorialReview" r WHERE r."articleId" = a.id), 'N')`;
const SQL_NOTES = `(SELECT 'L' || count(*) || ':' || coalesce(string_agg(${sqlRecord([
  sqlText('n.note'), sqlText(sqlTs('n."correctedAt"')), sqlText('n.origin'), sqlText('n."planHash"'),
])}, '' ORDER BY n."correctedAt", n.id), '') FROM "ArticleCorrectionNote" n WHERE n."articleId" = a.id)`;

const HASH_SELECT = (review, notes) => `SELECT a.slug, encode(sha256(convert_to(${sqlRecord([
  `'${encText(STATE_VERSION)}'`, sqlText('a.id'), sqlText('a.slug'),
  ...['a.title', 'a.excerpt', 'a.content', 'a."metaDescription"', 'a."imageUrl"', 'c."seoTitle"', 'c."imageAlt"', 'c.credit', 'c.caption'].map(sqlText),
  sqlList(`coalesce(c.tags, '{}'::text[])`), sqlText('a.category'), sqlText('a.emoji'), sqlText('a."readTime"'),
  sqlBool('a.published'), sqlText('a."authorName"'), sqlText(sqlTs('p."publishedAt"')), sqlText(sqlTs('e."editedAt"')),
  review, notes,
])}, 'UTF8')), 'hex') AS hash
FROM "Article" a LEFT JOIN "ArticleCms" c ON c."articleId" = a.id LEFT JOIN "ArticlePublication" p ON p."articleId" = a.id
  LEFT JOIN "ArticleEditorialEdit" e ON e."articleId" = a.id`;

/** Hash no banco com todas as tabelas (ambiente de teste ou produção após as migrações). */
export const STATE_HASH_SQL = HASH_SELECT(SQL_REVIEW, SQL_NOTES);
/**
 * Mesmo hash no esquema atual de produção, sem as tabelas de revisão e de notas. "Sem tabela de revisão" equivale a
 * "sem linha de revisão" ('N') e "sem tabela de notas" equivale a "nenhuma nota" (lista vazia 'L0:'): depois das
 * migrações aditivas, STATE_HASH_SQL produz exatamente os mesmos hashes para artigos sem revisão e sem notas.
 */
export const STATE_HASH_SQL_LEGADO = HASH_SELECT(`'N'`, `'L0:'`);

const ARTICLE_SELECT = {
  id: true, slug: true, title: true, excerpt: true, content: true, metaDescription: true, imageUrl: true,
  category: true, emoji: true, readTime: true, published: true, authorName: true, cms: true,
  publication: { select: { publishedAt: true } }, editorialEdit: { select: { editedAt: true } },
};

/** Tabelas presentes no banco (consulta ao catálogo, sem erro dentro de transação). */
export async function tablesPresent(client) {
  const [row] = await client.$queryRawUnsafe(`SELECT ${REQUIRED_TABLES.map((name) => `to_regclass('"${name}"') IS NOT NULL AS "${name}"`).join(', ')}`);
  return Object.fromEntries(REQUIRED_TABLES.map((name) => [name, Boolean(row[name])]));
}

function requireTables(tables, action) {
  const missing = REQUIRED_TABLES.filter((name) => !tables[name]);
  if (missing.length) throw new Error(`${action} exige as tabelas ${missing.join(', ')} (SQL 20261212, 20261223, 20261224 e 20261225). Nada foi alterado.`);
}

/** Lê os estados editoriais; tolera a ausência das tabelas de revisão e de notas (esquema atual de produção). */
export async function loadStates(client, where) {
  const articles = await client.article.findMany({ where, select: ARTICLE_SELECT });
  const ids = articles.map(({ id }) => id);
  const tables = await tablesPresent(client);
  const reviews = tables.ArticleEditorialReview ? await client.articleEditorialReview.findMany({ where: { articleId: { in: ids } } }) : [];
  const notes = tables.ArticleCorrectionNote
    ? await client.articleCorrectionNote.findMany({ where: { articleId: { in: ids } }, orderBy: [{ correctedAt: 'asc' }, { id: 'asc' }] })
    : null;
  const reviewBy = new Map(reviews.map((review) => [review.articleId, review]));
  return {
    tables,
    states: new Map(articles.map((article) => [article.slug, {
      articleId: article.id,
      state: articleState(article, reviewBy.get(article.id) ?? null, notes === null ? [] : notes.filter((note) => note.articleId === article.id)),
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

/** Contagem de palavras igual à de src/lib/cms-content.ts (wordCount), usada pelo painel. */
export function wordCount(html) {
  const text = sanitizeHtml(String(html).replace(/<\/?(?:p|h[1-6]|li|td|th|div|br|blockquote)\b[^>]*>/gi, ' '), {
    allowedTags: [], allowedAttributes: {},
  }).replace(/&(?:[a-z]+|#\d+|#x[\da-f]+);/gi, ' ');
  return Array.from(new Intl.Segmenter('pt-BR', { granularity: 'word' }).segment(text)).filter((part) => part.isWordLike).length;
}

/** Tempo de leitura com a mesma regra do painel (200 palavras por minuto, mínimo de 1 minuto). */
export function readingTime(html) {
  return `${Math.max(1, Math.ceil(wordCount(html) / 200))} min`;
}

/** Links externos (http/https) citados no HTML. */
export function externalLinks(html) {
  return [...String(html ?? '').matchAll(/href\s*=\s*"([^"]+)"/gi)].map(([, href]) => href.replaceAll('&amp;', '&'))
    .filter((href) => /^https?:\/\//i.test(href)).map((href) => { try { return new URL(href).href; } catch { return href; } });
}

/**
 * Consistência editorial de uma entrada: quem troca o corpo revisa junto título, resumo e meta description e
 * registra uma nota pública; todo link externo do texto está entre as fontes verificadas; textos de SEO não ficam vazios.
 */
function checkConsistency(changes, sources, note, where) {
  if ('content' in changes) {
    const missing = ['title', 'excerpt', 'metaDescription'].filter((field) => !(field in changes));
    if (missing.length) throw new Error(`${where}: quem altera o corpo precisa revisar também ${missing.join(', ')} (mesmo que o valor seja mantido).`);
    if (!note) throw new Error(`${where}: alteração do corpo exige nota pública de correção.`);
    const unlisted = externalLinks(changes.content).filter((href) => !sources.includes(href));
    if (unlisted.length) throw new Error(`${where}: links do texto ausentes das fontes: ${[...new Set(unlisted)].join(', ')}.`);
  }
  for (const field of ['excerpt', 'metaDescription', 'seoTitle']) {
    if (field in changes && typeof changes[field] === 'string' && !changes[field]) throw new Error(`${where}: ${field} não pode ficar vazio.`);
  }
}

/** Valida o plano aprovado. Campos fora da lista (identidade, slug, datas, categoria, autor, publicação) são recusados. */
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
    if (unknown.length) {
      throw new Error(`${where}: campos não permitidos (${unknown.join(', ')}). Slug, datas, categoria, autor e publicação nunca são alterados; o tempo de leitura é calculado.`);
    }
    const normalized = Object.fromEntries(Object.entries(changes).map(([field, value]) => [field, validText(field, value, where)]));
    if (!Object.keys(normalized).length) throw new Error(`${where}: nenhuma alteração.`);
    const sources = validSources(entry.fontes, where);
    const note = entry.nota?.trim() || null;
    checkConsistency(normalized, sources, note, where);
    if ('content' in normalized) normalized.readTime = readingTime(normalized.content);
    return { slug: entry.slug, hashAntes: entry.hashAntes, changes: normalized, sources, note, evidence: entry.evidencias.trim() };
  });
  return { batch: plan.lote, entries };
}

const EMPTY_REVIEW = {
  sources: [], evidenceNotes: null, imageAuthor: null, imageLicense: null, imageSourceUrl: null,
  imageAiGenerated: false, sponsored: false, sponsorName: null, checklist: [],
};

function mergedReview(previous, sources, evidence, batch) {
  const base = previous ?? EMPTY_REVIEW;
  const merged = [...new Set([...base.sources, ...sources])];
  const tag = `[Correções, lote ${batch}] ${evidence}`;
  const evidenceNotes = base.evidenceNotes?.includes(tag) ? base.evidenceNotes : base.evidenceNotes ? `${base.evidenceNotes}\n\n${tag}` : tag;
  return {
    review: { ...base, sources: merged, evidenceNotes },
    problem: merged.length > MAX_SOURCES ? 'fontes acima do limite' : evidenceNotes.length > MAX_EVIDENCE ? 'evidências acima do limite' : null,
  };
}

/**
 * Decide o que será aplicado. Não altera nada. O hash do plano cobre o banco, o lote, o estado aprovado de cada
 * artigo e tudo o que será gravado; não depende do horário (o dry-run e a aplicação produzem o mesmo hash).
 */
export async function buildReport(client, { batch, entries }, now = new Date(), { excluir = [] } = {}) {
  const identity = await databaseIdentity(client);
  const unknownExclusions = excluir.filter((slug) => !entries.some((entry) => entry.slug === slug));
  if (unknownExclusions.length) throw new Error(`--excluir cita artigos fora do plano: ${unknownExclusions.join(', ')}.`);
  const { tables, states } = await loadStates(client, { slug: { in: entries.map(({ slug }) => slug) } });
  const items = entries.map((entry) => {
    if (excluir.includes(entry.slug)) return { ...entry, action: 'excluido', reason: 'excluído explicitamente na linha de comando' };
    const found = states.get(entry.slug);
    if (!found) return { ...entry, action: 'conflito', reason: 'artigo não encontrado' };
    const before = found.state;
    const currentHash = stateHash(before);
    if (currentHash !== entry.hashAntes) {
      return { ...entry, articleId: found.articleId, currentHash, action: 'conflito', reason: 'o artigo mudou desde a aprovação (hash diferente): gere a proposta de novo' };
    }
    const { review, problem } = mergedReview(before.review, entry.sources, entry.evidence, batch);
    if (problem) return { ...entry, articleId: found.articleId, action: 'conflito', reason: problem };
    const fields = WRITABLE.filter((field) => field in entry.changes && !same(before[field], entry.changes[field]));
    if (!same(before.review?.sources ?? [], review.sources)) fields.push('fontes');
    if (entry.note) fields.push('nota');
    if (!fields.length) return { ...entry, articleId: found.articleId, action: 'conflito', reason: 'sem diferença em relação ao banco (já aplicado?)' };
    return { ...entry, articleId: found.articleId, before, review, fields, previousHash: currentHash, action: 'aplicar' };
  });
  const applicable = items.filter(({ action }) => action === 'aplicar');
  const hash = sha256({
    format: PLAN_FORMAT, database: identity.fingerprint, batch, excluded: [...excluir].sort(),
    entries: applicable.map(({ articleId, slug, previousHash, changes, note, sources, evidence }) => ({ articleId, slug, previousHash, changes, note, sources, evidence })),
  });
  // Estado final previsto: depende do horário real da aplicação (data de atualização e data da nota).
  const planned = Object.fromEntries(applicable.map((item) => {
    const correctedAt = now.toISOString();
    const notes = item.note ? [...(item.before.notes ?? []), { note: item.note, correctedAt, origin: 'script', planHash: hash }] : item.before.notes;
    const after = { ...item.before, ...item.changes, review: item.review, notes, editedAt: correctedAt };
    return [item.slug, { before: item.before, after, newHash: stateHash(after) }];
  }));
  const conflicts = items.filter(({ action }) => action === 'conflito');
  return {
    generatedAt: now.toISOString(), database: identity, batch, hash, tables,
    totals: { entradas: items.length, aplicar: applicable.length, conflitos: conflicts.length, excluidos: items.filter(({ action }) => action === 'excluido').length },
    items: items.map(({ before, review, ...item }) => ({
      ...item,
      diff: item.fields?.map((field) => ({
        field,
        antes: field === 'fontes' ? before.review?.sources ?? [] : field === 'nota' ? null : before[field],
        depois: field === 'fontes' ? review.sources : field === 'nota' ? item.note : item.changes[field],
      })),
    })),
    _planned: planned,
  };
}

async function writeFields(tx, articleId, state, fields) {
  const article = Object.fromEntries(ARTICLE_FIELDS.filter((field) => fields.includes(field)).map((field) => [field, state[field]]));
  if (Object.keys(article).length) await tx.article.update({ where: { id: articleId }, data: article });
  const cms = Object.fromEntries(CMS_FIELDS.filter((field) => fields.includes(field)).map((field) => [field, state[field]]));
  if (Object.keys(cms).length) await tx.articleCms.upsert({ where: { articleId }, create: { articleId, ...cms }, update: cms });
}

// O gatilho de 20261212 só avança editedAt (GREATEST); a data real da correção ou da reversão é gravada depois das alterações.
async function setEditedAt(tx, articleId, editedAt) {
  await tx.articleEditorialEdit.upsert({ where: { articleId }, create: { articleId, editedAt }, update: { editedAt } });
}

export function sealBackup(content) {
  return { ...content, checksum: sha256(content) };
}

export function verifyBackup(file) {
  if (!file || typeof file !== 'object' || file.format !== BACKUP_FORMAT) throw new Error('Backup em formato desconhecido.');
  const { checksum, ...content } = file;
  if (typeof checksum !== 'string' || checksum !== sha256(content)) throw new Error('Backup corrompido ou alterado (checksum inválido).');
  if (!Array.isArray(content.entries) || typeof content.database?.fingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(content.planHash ?? '')) {
    throw new Error('Backup incompleto.');
  }
  for (const entry of content.entries) {
    if (stateHash(entry.previous) !== entry.previousHash || stateHash(entry.applied) !== entry.newHash) throw new Error(`Backup inconsistente em ${entry.slug}.`);
  }
  return content;
}

/**
 * Aplica o plano inteiro ou nada. Qualquer conflito (artigo alterado desde a aprovação, ausente ou já corrigido)
 * impede a aplicação de todo o lote; para seguir sem um artigo, ele precisa ser excluído explicitamente (excluir).
 * O backup é obrigatório: `onBackup` grava e relê o arquivo antes da primeira escrita no banco.
 */
export async function applyPlan(client, plan, expectedHash, { now = new Date(), onBackup, excluir = [] } = {}) {
  if (typeof onBackup !== 'function') throw new Error('Backup obrigatório: informe o destino do backup antes de aplicar. Nada foi alterado.');
  return client.$transaction(async (tx) => {
    requireTables(await tablesPresent(tx), 'Gravar');
    const report = await buildReport(tx, plan, now, { excluir });
    if (report.hash !== expectedHash) throw new Error(`O hash do plano mudou (esperado ${expectedHash}, atual ${report.hash}). Rode o dry-run de novo e revise.`);
    const conflicts = report.items.filter(({ action }) => action === 'conflito');
    if (conflicts.length) {
      throw new Error(`Conflitos impedem a aplicação do lote (nada foi alterado): ${conflicts.map(({ slug, reason }) => `${slug} (${reason})`).join('; ')}.`);
    }
    const applied = report.items.filter(({ action }) => action === 'aplicar');
    if (!applied.length) throw new Error('Nenhum artigo a aplicar.');
    const backup = sealBackup({
      format: BACKUP_FORMAT, createdAt: now.toISOString(), batch: plan.batch, planHash: report.hash, database: report.database,
      entries: await Promise.all(applied.map(async ({ articleId, slug, fields, previousHash }) => ({
        articleId, slug, fields, previousHash, newHash: report._planned[slug].newHash,
        previous: report._planned[slug].before,
        applied: report._planned[slug].after,
        hadCms: Boolean(await tx.articleCms.findUnique({ where: { articleId } })),
        hadEditedAt: report._planned[slug].before.editedAt !== null,
      }))),
    });
    verifyBackup(backup);
    // O backup é gravado antes de qualquer alteração: se a escrita falhar, nada é aplicado.
    await onBackup(backup);
    for (const item of applied) {
      const after = report._planned[item.slug].after;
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
          previousHash: item.previousHash, newHash: report._planned[item.slug].newHash, note: item.note, source: 'script',
        },
      });
    }
    // Integridade: relê o banco e confere o hash final de cada artigo.
    const { states } = await loadStates(tx, { id: { in: applied.map(({ articleId }) => articleId) } });
    for (const item of applied) {
      if (stateHash(states.get(item.slug)?.state ?? {}) !== report._planned[item.slug].newHash) throw new Error(`Validação de integridade falhou em ${item.slug}; nada foi aplicado.`);
    }
    return { report, backup };
  }, { isolationLevel: 'Serializable', timeout: 60_000 });
}

/** Fontes citadas por links no HTML do texto. */
function linkedSources(html) {
  return new Set([...String(html ?? '').matchAll(/href\s*=\s*"([^"]+)"/gi)].map(([, href]) => {
    try { return new URL(href.replaceAll('&amp;', '&')).href; } catch { return href; }
  }));
}

/**
 * Decide a reversão de um artigo sem gravar nada.
 * - "revertivel": todos os campos editoriais que o plano alterou continuam exatamente como o plano deixou;
 *   o artigo volta ao estado anterior nesses campos, a nota do plano sai (a correção deixa de existir no texto) e
 *   saem só as fontes acrescentadas pelo plano que o texto restaurado não cita.
 * - "revisao-manual": algum desses campos foi editado depois (no painel ou por outro plano). Como a correção
 *   continua total ou parcialmente no conteúdo, nada é alterado: texto, fontes e nota pública ficam como estão.
 */
function rollbackDecision(entry, current) {
  const textFields = entry.fields.filter((name) => WRITABLE.includes(name));
  const changedLater = textFields.filter((field) => !same(current[field], entry.applied[field]));
  if (changedLater.length) {
    return { action: 'revisao-manual', reason: `campos editados depois da aplicação: ${changedLater.join(', ')}`, changedLater };
  }
  if (current.slug !== entry.applied.slug) return { action: 'revisao-manual', reason: 'o slug mudou depois da aplicação', changedLater: ['slug'] };
  return { action: 'revertivel', textFields };
}

/**
 * Reversão segura e idempotente. Antes de gravar, decide todos os artigos. Se algum exigir revisão manual,
 * nada é alterado, a menos que `aceitarRevisaoManual` seja informado: então só os artigos revertíveis mudam e os
 * demais são listados para revisão. Artigos já revertidos por este plano são ignorados.
 * A data de atualização passa a ser a data real da reversão, que também é uma alteração editorial.
 */
export async function rollbackPlan(client, file, { now = new Date(), aceitarRevisaoManual = false } = {}) {
  const backup = verifyBackup(file);
  return client.$transaction(async (tx) => {
    requireTables(await tablesPresent(tx), 'Reverter');
    const identity = await databaseIdentity(tx);
    if (identity.fingerprint !== backup.database.fingerprint) throw new Error(`Este backup pertence a outro banco (${backup.database.database}); nada foi alterado.`);

    const plans = [];
    for (const entry of backup.entries) {
      const audit = await tx.articleCorrectionAudit.findFirst({ where: { articleId: entry.articleId, planHash: backup.planHash, source: 'script', newHash: entry.newHash } });
      if (!audit) { plans.push({ entry, action: 'ignorar', reason: 'sem auditoria deste plano para o artigo' }); continue; }
      if (await tx.articleCorrectionAudit.findFirst({ where: { articleId: entry.articleId, planHash: backup.planHash, source: 'reversao' } })) {
        plans.push({ entry, action: 'ignorar', reason: 'já revertido' });
        continue;
      }
      const { states } = await loadStates(tx, { id: entry.articleId });
      const current = [...states.values()][0]?.state;
      if (!current) { plans.push({ entry, action: 'ignorar', reason: 'artigo não encontrado' }); continue; }
      plans.push({ entry, current, ...rollbackDecision(entry, current) });
    }
    const manual = plans.filter(({ action }) => action === 'revisao-manual');
    if (manual.length && !aceitarRevisaoManual) {
      throw new Error(`Reversão interrompida, nada foi alterado. Revisão manual necessária em: ${manual.map(({ entry, reason }) => `${entry.slug} (${reason})`).join('; ')}. `
        + 'Para reverter só os demais, repita com --aceitar-revisao-manual.');
    }

    const results = [];
    for (const item of plans) {
      const { entry, current } = item;
      if (item.action !== 'revertivel') {
        results.push({ slug: entry.slug, action: item.action, reason: item.reason });
        continue;
      }
      const reverted = [...item.textFields];
      const preserved = [];
      await writeFields(tx, entry.articleId, entry.previous, item.textFields);

      if (current.review) {
        const previousSources = entry.previous.review?.sources ?? [];
        const added = entry.applied.review.sources.filter((source) => !previousSources.includes(source));
        const cited = linkedSources(entry.previous.content);
        const keptByText = added.filter((source) => cited.has(source));
        const sources = current.review.sources.filter((source) => !added.includes(source) || keptByText.includes(source));
        if (!same(sources, current.review.sources)) reverted.push('fontes');
        if (keptByText.length) preserved.push('fontes-citadas-no-texto');
        if (current.review.sources.some((source) => !entry.applied.review.sources.includes(source))) preserved.push('fontes-posteriores');
        const evidenceReverted = current.review.evidenceNotes === entry.applied.review.evidenceNotes;
        if (!evidenceReverted) preserved.push('evidencias-posteriores');
        const evidenceNotes = evidenceReverted ? entry.previous.review?.evidenceNotes ?? null : current.review.evidenceNotes;
        const row = await tx.articleEditorialReview.findUnique({ where: { articleId: entry.articleId } });
        const empty = entry.previous.review === null && sources.length === 0 && evidenceNotes === null && !row.sponsored && !row.sponsorName
          && !row.imageAiGenerated && !row.imageAuthor && !row.imageLicense && !row.imageSourceUrl && row.checklist.length === 0;
        if (empty) await tx.articleEditorialReview.delete({ where: { articleId: entry.articleId } });
        else await tx.articleEditorialReview.update({ where: { articleId: entry.articleId }, data: { sources, evidenceNotes } });
      }
      // A correção deixa de existir no texto: a nota pública deste plano não descreve mais o conteúdo e sai.
      const { count } = await tx.articleCorrectionNote.deleteMany({ where: { articleId: entry.articleId, origin: 'script', planHash: backup.planHash } });
      if (count) reverted.push('nota');
      if (!entry.hadCms) {
        const cms = await tx.articleCms.findUnique({ where: { articleId: entry.articleId } });
        if (cms && !cms.seoTitle && !cms.imageAlt && !cms.credit && !cms.caption && cms.tags.length === 0) await tx.articleCms.delete({ where: { articleId: entry.articleId } });
      }
      // Data real da reversão: o texto público mudou de novo.
      await setEditedAt(tx, entry.articleId, now);

      const { states: after } = await loadStates(tx, { id: entry.articleId });
      const resultState = [...after.values()][0].state;
      const resultHash = stateHash(resultState);
      const restoredExactly = stateHash({ ...resultState, editedAt: entry.previous.editedAt }) === entry.previousHash;
      await tx.articleCorrectionAudit.create({
        data: {
          articleId: entry.articleId, articleSlug: entry.slug, batch: backup.batch, planHash: backup.planHash,
          fields: reverted, previousHash: stateHash(current), newHash: resultHash,
          note: `Reversão do plano ${backup.planHash} em ${now.toISOString()}${preserved.length ? `; preservados: ${preserved.join(', ')}` : ''}`, source: 'reversao',
        },
      });
      results.push({ slug: entry.slug, action: 'revertido', revertidos: reverted, preservados: preserved, estadoAnteriorRestaurado: restoredExactly });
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

/** Grava o backup sem sobrescrever arquivo existente e confere a cópia em disco antes de liberar a escrita no banco. */
export async function writeBackupFile(path, backup) {
  await writeFile(path, JSON.stringify(backup, null, 2), { flag: 'wx' });
  verifyBackup(JSON.parse(await readFile(path, 'utf8')));
}

// Invalida o cache público do site depois de gravar. Não desfaz nada se falhar: o banco já está correto e basta
// repetir com --revalidar. Sem REVALIDACAO_URL, avisa que as páginas só se atualizam pelo tempo de revalidação.
export async function revalidarSite(env = process.env, fetcher = fetch) {
  const url = env.REVALIDACAO_URL;
  if (!url) {
    console.warn('Aviso: REVALIDACAO_URL não definida; o cache do site não foi invalidado. Listagens se atualizam em até 1 h e artigos em até 24 h, ou rode --revalidar.');
    return 'nao-configurado';
  }
  const segredo = env.REVALIDACAO_SEGREDO ?? '';
  if (segredo.length < SEGREDO_MINIMO) throw new Error(`REVALIDACAO_SEGREDO ausente ou com menos de ${SEGREDO_MINIMO} caracteres.`);
  const corpo = JSON.stringify({ origem: 'correcoes-editoriais' });
  const headers = { 'Content-Type': 'application/json', ...cabecalhosAssinados(segredo, corpo) };
  if (env.REVALIDACAO_ACESSO) headers.Authorization = `Basic ${Buffer.from(env.REVALIDACAO_ACESSO).toString('base64')}`;
  const destino = new URL('/api/revalidar', url);
  const response = await fetcher(destino, { method: 'POST', headers, body: corpo, redirect: 'manual' });
  if (response.status !== 200) throw new Error(`Revalidação recusada por ${destino.host}: HTTP ${response.status}.`);
  console.log(`Cache do site invalidado em ${destino.host}.`);
  return 'revalidado';
}

async function revalidarDepoisDeGravar() {
  try {
    await revalidarSite();
  } catch (error) {
    console.error(`As alterações foram gravadas, mas o cache NÃO foi invalidado: ${error.message} Repita com --revalidar.`);
    process.exitCode = 3;
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    plan: { type: 'string' }, report: { type: 'string' }, apply: { type: 'boolean' }, 'plan-hash': { type: 'string' },
    backup: { type: 'string' }, rollback: { type: 'string' }, excluir: { type: 'string' }, 'aceitar-revisao-manual': { type: 'boolean' },
    revalidar: { type: 'boolean' },
  } });
  if (values.revalidar) {
    if ((await revalidarSite()) !== 'revalidado') process.exitCode = 3;
    return;
  }
  const excluir = values.excluir ? values.excluir.split(',').map((slug) => slug.trim()).filter(Boolean) : [];
  const client = new PrismaClient();
  try {
    if (values.rollback) {
      requireConfirmation(process.env);
      const results = await rollbackPlan(client, JSON.parse(await readFile(values.rollback, 'utf8')), { aceitarRevisaoManual: Boolean(values['aceitar-revisao-manual']) });
      console.log(JSON.stringify(results, null, 2));
      await revalidarDepoisDeGravar();
      return;
    }
    if (!values.plan) throw new Error('Informe --plan <arquivo.json>.');
    const plan = validatePlan(JSON.parse(await readFile(values.plan, 'utf8')));
    if (!values.apply) {
      const { _planned, ...report } = await buildReport(client, plan, new Date(), { excluir });
      if (values.report) await writeFile(values.report, JSON.stringify(report, null, 2));
      console.log(`Lote ${report.batch}: ${report.totals.aplicar} a aplicar, ${report.totals.conflitos} conflito(s), ${report.totals.excluidos} excluído(s). Banco: ${report.database.database}.`);
      const missing = REQUIRED_TABLES.filter((name) => !report.tables[name]);
      if (missing.length) console.log(`Aviso: faltam as tabelas ${missing.join(', ')}; este banco aceita só o dry-run.`);
      for (const item of report.items) console.log(`- ${item.slug}: ${item.action}${item.reason ? ` (${item.reason})` : ` [${item.fields.join(', ')}]`}`);
      if (report.totals.conflitos) console.log('Com conflitos, a aplicação do lote é recusada por inteiro.');
      console.log(`Hash do plano: ${report.hash}\nDry-run: nada foi gravado.`);
      return;
    }
    requireConfirmation(process.env);
    if (!values['plan-hash'] || !values.backup) throw new Error('Aplicação exige --plan-hash (do dry-run) e --backup <arquivo novo>.');
    const { report } = await applyPlan(client, plan, values['plan-hash'], { excluir, onBackup: (backup) => writeBackupFile(values.backup, backup) });
    console.log(`Aplicado: ${report.totals.aplicar} artigo(s). Backup: ${values.backup}`);
    await revalidarDepoisDeGravar();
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
