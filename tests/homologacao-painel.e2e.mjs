// Teste do painel e das páginas no banco REAL de homologação (branch do Neon), nunca no de produção.
// Exige a build em modo homologação (FUTURO_AGORA_HOMOLOGACAO=1 npm run build) e confere a identidade do banco
// (neon.endpoint_id) antes de gravar. Grava só um artigo e uma imagem de teste, que são apagados no fim.
// Uso:
//   HOMOLOGACAO_CONFIRM=banco-de-homologacao HOMOLOGACAO_ENDPOINT=ep-... DATABASE_URL=... \
//   ADMIN_E2E_PASSWORD=... ADMIN_E2E_SESSION_SECRET=... node tests/homologacao-painel.e2e.mjs [pasta-de-capturas]
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID, randomInt } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import { PrismaClient } from '@prisma/client';
import { chromium } from 'playwright';
import sharp from 'sharp';

assert.equal(process.env.HOMOLOGACAO_CONFIRM, 'banco-de-homologacao', 'Defina HOMOLOGACAO_CONFIRM=banco-de-homologacao.');
const endpoint = process.env.HOMOLOGACAO_ENDPOINT;
assert.match(endpoint ?? '', /^ep-[a-z0-9-]+$/, 'Defina HOMOLOGACAO_ENDPOINT com o endpoint do branch de homologação.');
const adminPassword = process.env.ADMIN_E2E_PASSWORD;
const sessionSecret = process.env.ADMIN_E2E_SESSION_SECRET;
assert.ok(adminPassword && sessionSecret && Buffer.byteLength(sessionSecret) >= 32, 'Configure a senha e o segredo sintéticos.');
const shots = process.argv[2];

const db = new PrismaClient();
const [{ setting }] = await db.$queryRawUnsafe("SELECT setting FROM pg_settings WHERE name = 'neon.endpoint_id'");
assert.equal(setting, endpoint, `Banco inesperado (${setting}): nada foi gravado.`);
console.log(`OK identidade do banco: ${setting}`);

const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
probe.close();
const origin = `http://localhost:${port}`;
const next = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
  env: { ...process.env, ADMIN_PASSWORD: adminPassword, ADMIN_SESSION_SECRET: sessionSecret, FUTURO_AGORA_HOMOLOGACAO: '1', NEXT_TELEMETRY_DISABLED: '1' },
  stdio: ['ignore', 'ignore', 'inherit'],
});
const closed = once(next, 'close');

const suffix = randomUUID().slice(0, 8);
const slug = `homologacao-teste-${suffix}`;
const title = `Artigo de teste da homologação ${suffix}`;
let mediaId = null;
let mediaExisted = true;
let browser;

try {
  for (let i = 0; i < 80 && !(await fetch(`http://127.0.0.1:${port}/ads.txt`).then((r) => r.ok).catch(() => false)); i++) await delay(250);
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  const context = await browser.newContext();
  // Nenhuma requisição sai para terceiros (anúncios, newsletter, imagens externas) durante o teste.
  await context.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);

  // 1. Modo homologação: aviso, noindex, sem anúncios e sem envio ao MailerLite.
  await page.goto(origin + '/');
  await page.locator('.homolog-banner').waitFor();
  assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);
  assert.equal(await page.locator('script[src*="adsbygoogle"]').count(), 0);
  assert.equal(await page.locator('form[action*="mailerlite"]').count(), 0);
  assert.equal(await page.locator('#newsletter-desativada input[type=email]').isDisabled(), true);
  assert.equal(await page.locator('#newsletter-desativada button').isDisabled(), true);
  assert.equal(await page.locator('a.btn-nl').getAttribute('href'), '#newsletter-desativada');
  console.log('OK modo homologação: aviso, noindex, sem anúncios e newsletter sem envio real');

  // 2. Páginas públicas com o acervo real.
  const piloto = (await import('../docs/auditoria-seo/fase5-2/lote-01/lote-01.plano.json', { with: { type: 'json' } })).default.entradas[0].slug;
  const rotas = ['/', '/categoria/inteligencia-artificial', '/categoria/games', '/noticias', '/pesquisa?q=intelig%C3%AAncia', `/artigo/${piloto}`,
    '/sobre-nos', '/contato', '/politica-editorial', '/politica-de-correcoes', '/politica-de-privacidade', '/termos-de-uso', '/admin'];
  for (const rota of rotas) {
    const res = await page.goto(origin + rota);
    assert.equal(res.status(), 200, rota);
    assert.equal(await page.locator('h1').count(), 1, rota);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), rota);
  }
  await page.goto(`${origin}/artigo/${piloto}`);
  assert.ok(await page.locator('.article-sources a').count() > 0, 'fontes do piloto');
  await page.locator('section.article-corrections').getByRole('heading', { name: 'Correções e atualizações' }).waitFor();
  console.log(`OK ${rotas.length} páginas com o acervo real; artigo do lote piloto com fontes e nota de correção`);

  if (shots) {
    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    await mobile.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
    const m = await mobile.newPage();
    for (const [nome, rota, full] of [['home-celular', '/', false], ['categoria-celular', '/categoria/inteligencia-artificial', false],
      ['artigo-piloto-celular', `/artigo/${piloto}`, false], ['pesquisa-celular', '/pesquisa?q=intelig%C3%AAncia', false]]) {
      await m.goto(origin + rota);
      await m.screenshot({ path: `${shots}/${nome}.png`, fullPage: full });
    }
    await m.goto(`${origin}/artigo/${piloto}`);
    await m.locator('.article-sources').scrollIntoViewIfNeeded();
    await m.screenshot({ path: `${shots}/fontes-e-notas-celular.png` });
    await mobile.close();
    const desk = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await desk.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
    const d = await desk.newPage();
    await d.goto(origin + '/');
    await d.screenshot({ path: `${shots}/home-computador.png` });
    await desk.close();
  }

  // 3. Painel: login, upload de imagem de teste, rascunho, edição, publicação e nota de correção.
  await page.goto(origin + '/admin');
  await page.getByLabel('Senha de Acesso').fill(adminPassword);
  await page.getByRole('button', { name: 'Entrar no Painel' }).click();
  await page.getByRole('heading', { name: 'Painel Administrativo' }).waitFor();
  console.log('OK login no painel');

  const png = await sharp({ create: { width: 64, height: 64, channels: 3, background: { r: randomInt(256), g: randomInt(256), b: randomInt(256) } } }).png().toBuffer();
  await page.locator('input[type=file]').first().setInputFiles({ name: 'teste-homologacao.png', mimeType: 'image/png', buffer: png });
  await page.getByText('Imagem disponível.', { exact: true }).waitFor();
  const cover = await page.getByLabel('Link da Imagem de Capa (URL)').inputValue();
  assert.match(cover, /^\/media\/[a-f0-9]{64}$/);
  mediaId = cover.split('/').pop();
  mediaExisted = false;
  const asset = await context.request.get(origin + cover);
  assert.equal(asset.status(), 200);
  assert.equal(asset.headers()['content-type'], 'image/webp');
  assert.match(asset.headers()['cdn-cache-control'], /immutable/);
  console.log('OK upload de imagem de teste convertida para WebP e servida por /media');

  const campos = {
    'Título do Artigo': title, 'Slug (URL amigável)': slug, 'Autor do Artigo': 'Teste de homologação', 'Emoji de Identificação': '🧪',
    'Tempo de Leitura': '2 min', 'Meta Descrição para o Google (SEO)': 'Artigo temporário criado no teste de homologação.',
    'Resumo / Excerpt (Exibido no site)': 'Artigo temporário de teste.', 'Conteúdo Principal': '<h2>Seção de teste</h2><p>Texto de teste.</p>',
  };
  for (const [label, value] of Object.entries(campos)) await page.getByLabel(label, { exact: true }).fill(value);
  await page.getByLabel('Categoria', { exact: true }).selectOption('🌌Ciência e Espaço');
  await page.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).uncheck();
  await page.getByRole('button', { name: /Publicar Artigo/ }).click();
  const row = page.getByText(title, { exact: true }).locator('..');
  await row.getByText('Rascunho', { exact: true }).waitFor();
  assert.equal((await context.request.get(`${origin}/artigo/${slug}`)).status(), 404);
  console.log('OK rascunho criado e invisível ao público');

  await row.getByRole('link', { name: 'Editar' }).click();
  await page.getByRole('heading', { name: `Editando: ${title}` }).waitFor();
  await page.getByLabel('Resumo / Excerpt (Exibido no site)', { exact: true }).fill('Resumo editado no teste de homologação.');
  await page.getByLabel('Fontes (uma URL por linha)').fill('https://example.com/fonte-de-teste');
  await page.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).check();
  page.on('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: /Salvar Alterações/ }).click();
  await page.getByText(title, { exact: true }).locator('..').getByText('Publicado', { exact: true }).waitFor();
  const publico = await context.newPage();
  assert.equal((await publico.goto(`${origin}/artigo/${slug}`)).status(), 200);
  await publico.getByRole('heading', { name: 'Seção de teste' }).waitFor();
  assert.match(await publico.locator('meta[name=robots]').getAttribute('content'), /noindex/);
  console.log('OK edição e publicação do artigo de teste');

  await page.getByText(title, { exact: true }).locator('..').getByRole('link', { name: 'Editar' }).click();
  await page.getByLabel(/Nova nota/).fill('Atualização: nota criada no teste de homologação, sem efeito no site real.');
  await page.getByRole('button', { name: /Salvar Alterações/ }).click();
  await page.waitForURL(/sucesso=salvo/);
  await publico.goto(`${origin}/artigo/${slug}`);
  await publico.locator('section.article-corrections').getByRole('heading', { name: 'Correções e atualizações' }).waitFor();
  console.log('OK nota pública de correção pelo painel');
} finally {
  try {
    await browser?.close();
    const apagados = await db.article.deleteMany({ where: { slug } });
    if (mediaId && !mediaExisted) await db.articleMedia.deleteMany({ where: { id: mediaId } });
    console.log(`Limpeza: ${apagados.count} artigo de teste e ${mediaId ? 1 : 0} imagem de teste removidos`);
  } finally {
    await db.$disconnect();
    next.kill();
    await closed;
  }
}
