// Painel e artigo com o banco no esquema atual de produção, sem a tabela ArticleEditorialReview
// nem ArticleDateAudit, ArticleCorrectionAudit e ArticleCorrectionNote (SQL 20261222 a 20261225 não aplicados). Use um PostgreSQL descartável no loopback criado sem esse arquivo.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { PrismaClient } from '@prisma/client';
import { chromium } from 'playwright';
import { applyPlan, buildReport, loadStates, PLAN_FORMAT, STATE_HASH_SQL_LEGADO, stateHash, validatePlan } from '../scripts/editorial-corrections/apply.mjs';

const database = new URL(process.env.DATABASE_URL ?? 'postgresql://invalid');
assert.ok(['postgres:', 'postgresql:'].includes(database.protocol) && ['127.0.0.1', 'localhost', '[::1]'].includes(database.hostname),
  'Use DATABASE_URL de um PostgreSQL descartável no loopback.');
const adminPassword = process.env.ADMIN_E2E_PASSWORD;
const sessionSecret = process.env.ADMIN_E2E_SESSION_SECRET;
assert.ok(adminPassword && sessionSecret && sessionSecret !== adminPassword && Buffer.byteLength(sessionSecret) >= 32,
  'Configure ADMIN_E2E_PASSWORD e ADMIN_E2E_SESSION_SECRET com valores sintéticos.');

const db = new PrismaClient();
const [{ review, audit, corrections, notes }] = await db.$queryRaw`SELECT to_regclass('"ArticleEditorialReview"')::text AS review,
  to_regclass('"ArticleDateAudit"')::text AS audit, to_regclass('"ArticleCorrectionAudit"')::text AS corrections,
  to_regclass('"ArticleCorrectionNote"')::text AS notes`;
assert.ok(review === null && audit === null && corrections === null && notes === null,
  'Este teste exige o esquema atual de produção: sem ArticleEditorialReview, ArticleDateAudit, ArticleCorrectionAudit e ArticleCorrectionNote (SQL 20261222–20261225 não aplicados).');

const probe = createServer();
probe.listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
probe.close();
await once(probe, 'close');
const origin = `http://localhost:${port}`;
const next = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
  env: { ...process.env, ADMIN_PASSWORD: adminPassword, ADMIN_SESSION_SECRET: sessionSecret, NEXT_TELEMETRY_DISABLED: '1' },
  stdio: ['ignore', 'ignore', 'inherit'],
});
const closed = once(next, 'close');
const suffix = randomUUID();
const slug = `e2e-legado-${suffix}`;
const blockedSlug = `e2e-legado-bloqueado-${suffix}`;
let browser;

const fields = {
  'Título do Artigo': `Matéria no banco legado ${suffix}`,
  'Slug (URL amigável)': slug,
  'Autor do Artigo': 'Autora de Teste',
  'Link da Imagem de Capa (URL)': '/favicon-32x32.png',
  'Tempo de Leitura': '3 min',
  'Meta Descrição para o Google (SEO)': 'Descrição sintética',
  'Resumo / Excerpt (Exibido no site)': 'Resumo sintético',
  'Conteúdo Principal': '<p>Texto sintético.</p>',
};
async function fill(page, values) {
  for (const [label, value] of Object.entries(values)) await page.getByLabel(label, { exact: true }).fill(value);
  await page.getByLabel('Categoria', { exact: true }).selectOption('🌌Ciência e Espaço');
  await page.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).check();
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 50 && next.exitCode === null; attempt++) {
    ready = await fetch(`http://127.0.0.1:${port}/ads.txt`).then((response) => response.ok).catch(() => false);
    if (ready) break;
    await delay(100);
  }
  assert.ok(ready, 'Compile a aplicação antes de executar a suíte.');

  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  const context = await browser.newContext();
  await context.route('**/*', (route) => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  await page.goto(origin + '/admin');
  await page.getByLabel('Senha de Acesso').fill(adminPassword);
  await page.getByRole('button', { name: 'Entrar no Painel' }).click();
  await page.getByRole('heading', { name: 'Painel Administrativo' }).waitFor();

  assert.equal(await page.getByLabel('Fontes (uma URL por linha)').isDisabled(), true);
  await page.getByText('Indisponível neste ambiente', { exact: false }).waitFor();
  console.log('OK sem a tabela, os campos de revisão ficam desativados com aviso');

  // Revisão forçada no formulário (campos reativados no DOM): recusada sem salvar nada.
  await fill(page, { ...fields, 'Slug (URL amigável)': blockedSlug });
  await page.locator('fieldset.editorial-review').evaluate((node) => { node.disabled = false; });
  await page.getByLabel('Fontes (uma URL por linha)').fill('https://example.com/fonte');
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: /Publicar Artigo/ }).click();
  await page.waitForURL(/erro=revisao-indisponivel/);
  assert.equal(await db.article.findUnique({ where: { slug: blockedSlug } }), null);
  console.log('OK revisão enviada sem a tabela é recusada e o artigo não é criado');

  await page.goto(origin + '/admin');
  await fill(page, fields);
  let confirmation = '';
  page.once('dialog', (dialog) => { confirmation = dialog.message(); return dialog.accept(); });
  await page.getByRole('button', { name: /Publicar Artigo/ }).click();
  await page.waitForURL(/sucesso=salvo/);
  assert.match(confirmation, /Pendências editoriais/);
  assert.ok((await db.article.findUnique({ where: { slug } })).published);
  const response = await page.goto(`${origin}/artigo/${slug}`);
  assert.equal(response.status(), 200);
  assert.equal(await page.locator('.article-sources, .sponsored-label, .article-corrections').count(), 0);
  console.log('OK publicação com pendências confirmadas e página pública sem a tabela');

  // Nota de correção sem a tabela: campo desativado; se forçada, é recusada e nada muda.
  const saved = await db.article.findUnique({ where: { slug } });
  await page.goto(`${origin}/admin?id=${encodeURIComponent(saved.id)}`);
  assert.equal(await page.getByLabel(/Nova nota/).isDisabled(), true);
  await page.locator('fieldset.correction-notes').evaluate((node) => { node.disabled = false; });
  await page.getByLabel('Título do Artigo').fill('Título que não deve ser salvo');
  await page.getByLabel(/Nova nota/).fill('Correção: nota sem tabela disponível.');
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: /Salvar Alterações/ }).click();
  await page.waitForURL(/erro=nota-indisponivel/);
  assert.equal((await db.article.findUnique({ where: { slug } })).title, saved.title);
  console.log('OK nota de correção sem a tabela é recusada e o artigo não muda');

  // Mecanismo de correções no esquema de produção: o hash por SQL somente leitura coincide e o dry-run funciona;
  // gravar é recusado enquanto as tabelas de revisão, de notas e de auditoria não existirem.
  const [{ hash }] = await db.$queryRawUnsafe(`${STATE_HASH_SQL_LEGADO} WHERE a.slug = $1`, slug);
  assert.equal(hash, stateHash((await loadStates(db, { slug })).states.get(slug).state));
  const legacyPlan = validatePlan({ formato: PLAN_FORMAT, lote: 'legado', entradas: [{
    slug, hashAntes: hash, evidencias: 'Evidência sintética do teste legado.', fontes: ['https://example.com/fonte'],
    nota: 'Correção: teste do esquema legado.', alteracoes: { title: 'Título corrigido no legado' },
  }] });
  const legacyReport = await buildReport(db, legacyPlan);
  assert.deepEqual(legacyReport.tables, { ArticleEditorialEdit: true, ArticleEditorialReview: false, ArticleCorrectionNote: false, ArticleCorrectionAudit: false });
  assert.equal(legacyReport.totals.aplicar, 1);
  await assert.rejects(applyPlan(db, legacyPlan, legacyReport.hash), /Backup obrigatório/);
  await assert.rejects(applyPlan(db, legacyPlan, legacyReport.hash, { onBackup: () => {} }), /exige as tabelas ArticleEditorialReview, ArticleCorrectionNote, ArticleCorrectionAudit/);
  assert.equal((await db.article.findUnique({ where: { slug } })).title, saved.title);
  console.log('OK correções: hash SQL legado, dry-run no esquema de produção e gravação recusada sem as tabelas');

  // Sem JavaScript, conteúdo pago não pode ser identificado neste banco: publicação recusada.
  const noScript = await browser.newContext({ javaScriptEnabled: false });
  await noScript.addCookies((await context.cookies()).filter((cookie) => cookie.name === 'futuro_admin_session'));
  const bare = await noScript.newPage();
  const article = await db.article.findUnique({ where: { slug } });
  await bare.goto(`${origin}/admin?id=${encodeURIComponent(article.id)}`);
  await bare.getByLabel('Conteúdo Principal').fill('<p>Publieditorial: conheça o produto.</p>');
  await bare.getByRole('button', { name: /Salvar Alterações/ }).click();
  await bare.waitForURL(/erro=revisao-indisponivel/);
  assert.equal((await db.article.findUnique({ where: { slug } })).content, article.content);
  await noScript.close();
  console.log('OK conteúdo pago sem identificação é recusado no servidor sem a tabela');
} finally {
  try {
    await browser?.close();
    await db.article.deleteMany({ where: { slug: { in: [slug, blockedSlug] } } });
  } finally {
    await db.$disconnect();
    next.kill();
    await closed;
  }
}
