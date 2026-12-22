// Teste do painel e das páginas no banco REAL de homologação (branch do Neon), nunca no de produção.
// Exige a build em modo homologação (FUTURO_AGORA_HOMOLOGACAO=1 npm run build) e confere a identidade do banco
// (neon.endpoint_id) antes de gravar. Grava só um artigo e uma imagem de teste, que são apagados no fim.
// Uso:
//   HOMOLOGACAO_CONFIRM=banco-de-homologacao HOMOLOGACAO_ENDPOINT=ep-... DATABASE_URL=... \
//   ADMIN_E2E_PASSWORD=... ADMIN_E2E_SESSION_SECRET=... node tests/homologacao-painel.e2e.mjs [pasta-de-capturas]
// Contra um deploy publicado (Netlify), sem subir servidor local: defina também
//   HOMOLOGACAO_ORIGEM=https://... HOMOLOGACAO_ACESSO=usuario:senha (login HTTP Basic da Edge Function)
// e use em ADMIN_E2E_PASSWORD a senha do painel configurada no deploy.
// A etapa de correção editorial usa o script real (aplicar e reverter) e a revalidação remota assinada:
//   REVALIDACAO_SEGREDO=... (o mesmo valor configurado no deploy; no modo local é passado ao servidor).
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { randomUUID, randomInt } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import { PrismaClient } from '@prisma/client';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { loadStates, PLAN_FORMAT, stateHash } from '../scripts/editorial-corrections/apply.mjs';

assert.equal(process.env.HOMOLOGACAO_CONFIRM, 'banco-de-homologacao', 'Defina HOMOLOGACAO_CONFIRM=banco-de-homologacao.');
const endpoint = process.env.HOMOLOGACAO_ENDPOINT;
assert.match(endpoint ?? '', /^ep-[a-z0-9-]+$/, 'Defina HOMOLOGACAO_ENDPOINT com o endpoint do branch de homologação.');
const adminPassword = process.env.ADMIN_E2E_PASSWORD;
const sessionSecret = process.env.ADMIN_E2E_SESSION_SECRET;
const remoto = process.env.HOMOLOGACAO_ORIGEM;
assert.ok(adminPassword && (remoto || (sessionSecret && Buffer.byteLength(sessionSecret) >= 32)), 'Configure a senha e o segredo sintéticos.');
const acesso = process.env.HOMOLOGACAO_ACESSO ?? '';
const httpCredentials = remoto ? { username: acesso.split(':', 1)[0], password: acesso.slice(acesso.indexOf(':') + 1) } : undefined;
if (remoto) assert.match(remoto, /^https:\/\/[a-z0-9-]+(?:--[a-z0-9-]+)?\.netlify\.app$/, 'HOMOLOGACAO_ORIGEM deve ser um endereço *.netlify.app.');
if (remoto) assert.ok(acesso.includes(':'), 'Defina HOMOLOGACAO_ACESSO=usuario:senha.');
const revalidacaoSegredo = process.env.REVALIDACAO_SEGREDO ?? '';
assert.ok(revalidacaoSegredo.length >= 32, 'Defina REVALIDACAO_SEGREDO (o mesmo do deploy).');
const shots = process.argv[2];

const db = new PrismaClient();
const [{ setting }] = await db.$queryRawUnsafe("SELECT setting FROM pg_settings WHERE name = 'neon.endpoint_id'");
assert.equal(setting, endpoint, `Banco inesperado (${setting}): nada foi gravado.`);
console.log(`OK identidade do banco: ${setting}`);

let port = 0;
if (!remoto) {
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  port = probe.address().port;
  probe.close();
}
const origin = remoto ?? `http://localhost:${port}`;
const next = remoto ? null : spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
  env: { ...process.env, ADMIN_PASSWORD: adminPassword, ADMIN_SESSION_SECRET: sessionSecret, FUTURO_AGORA_HOMOLOGACAO: '1', NEXT_TELEMETRY_DISABLED: '1', REVALIDACAO_SEGREDO: revalidacaoSegredo },
  stdio: ['ignore', 'ignore', 'inherit'],
});
const closed = next ? once(next, 'close') : Promise.resolve();

const suffix = randomUUID().slice(0, 8);
const slug = `homologacao-teste-${suffix}`;
const title = `Artigo de teste da homologação ${suffix}`;
let mediaId = null;
let desafios = 0;
// Na Netlify, rajadas de navegação de um navegador automatizado acionam a proteção contra robôs
// ("We are verifying your connection", 403). As navegações são espaçadas e o desafio é aguardado.
// Leitura direta (sem navegador). No modo remoto usa o fetch do Node (que respeita o proxy da máquina)
// com o login HTTP Basic, como faria um visitante sem sessão no painel.
async function buscar(url) {
  if (remoto) await delay(500);
  const r = await fetch(url, remoto ? { headers: { authorization: `Basic ${Buffer.from(acesso).toString('base64')}` } } : {});
  const texto = await r.text();
  return { status: () => r.status, headers: () => Object.fromEntries(r.headers), texto };
}
// Sem seguir redirecionamentos, para conferir as regras de paginação.
async function semSeguir(url) {
  if (remoto) await delay(500);
  const r = await fetch(url, { redirect: 'manual', headers: remoto ? { authorization: `Basic ${Buffer.from(acesso).toString('base64')}` } : {} });
  const texto = r.status === 200 ? await r.text() : '';
  return { status: r.status, location: r.headers.get('location'), canonical: texto.match(/<link rel="canonical" href="([^"]+)"/)?.[1] };
}
const exec = promisify(execFile);
// Script de correções real, gravando neste banco e chamando a revalidação remota do deploy.
const correcoes = (args) => exec(process.execPath, ['scripts/editorial-corrections/apply.mjs', ...args], { env: {
  ...process.env, EDITORIAL_CORRECTIONS_CONFIRM: 'aplicar-correcoes-aprovadas', REVALIDACAO_URL: origin,
  REVALIDACAO_SEGREDO: revalidacaoSegredo, ...(remoto ? { REVALIDACAO_ACESSO: acesso } : {}),
} });
// Leitura servida do cache: x-nextjs-cache (servidor local) ou cache-status (CDN da Netlify).
const doCache = (res) => /hit/i.test(res.headers()['x-nextjs-cache'] ?? '') || /hit/i.test(res.headers()['cache-status'] ?? '');
const origemCache = (res) => res.headers()['cache-status'] ?? res.headers()['x-nextjs-cache'] ?? '(sem indicação)';
async function ir(pagina, url) {
  if (remoto) await delay(1500);
  let res = await pagina.goto(url);
  for (let i = 0; remoto && res.status() === 403 && i < 6; i++) {
    if (!(await pagina.content()).includes('verifying your connection')) break;
    desafios++;
    await delay(10_000);
    res = await pagina.goto(url);
  }
  return res;
}
let mediaExisted = true;
let browser;

try {
  if (!remoto) for (let i = 0; i < 80 && !(await fetch(`http://127.0.0.1:${port}/ads.txt`).then((r) => r.ok).catch(() => false)); i++) await delay(250);
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  if (remoto) {
    // A proteção de acesso vem antes de tudo: sem credencial, 401 com noindex em qualquer caminho.
    for (const rota of ['/', '/admin', '/media/' + '0'.repeat(64), '/sitemap.xml', '/rss.xml', '/robots.txt']) {
      const res = await fetch(origin + rota, { redirect: 'manual' });
      assert.equal(res.status, 401, rota);
      assert.match(res.headers.get('x-robots-tag') ?? '', /noindex/, rota);
    }
    console.log('OK sem credencial: 401 e noindex em todas as rotas');
  }
  const context = await browser.newContext({ httpCredentials });
  // Nenhuma requisição sai para terceiros (anúncios, newsletter, imagens externas) durante o teste.
  await context.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);

  // 1. Modo homologação: aviso, noindex, sem anúncios e sem envio ao MailerLite.
  await ir(page, origin + '/');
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
    const res = await ir(page, origin + rota);
    assert.equal(res.status(), 200, rota);
    assert.equal(await page.locator('h1').count(), 1, rota);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), rota);
  }
  await ir(page, `${origin}/artigo/${piloto}`);
  assert.ok(await page.locator('.article-sources a').count() > 0, 'fontes do piloto');
  await page.locator('section.article-corrections').getByRole('heading', { name: 'Correções e atualizações' }).waitFor();
  console.log(`OK ${rotas.length} páginas com o acervo real; artigo do lote piloto com fontes e nota de correção`);

  if (shots) {
    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, httpCredentials });
    await mobile.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
    const m = await mobile.newPage();
    for (const [nome, rota, full] of [['home-celular', '/', false], ['categoria-celular', '/categoria/inteligencia-artificial', false],
      ['artigo-piloto-celular', `/artigo/${piloto}`, false], ['pesquisa-celular', '/pesquisa?q=intelig%C3%AAncia', false]]) {
      await ir(m, origin + rota);
      await m.screenshot({ path: `${shots}/${nome}.png`, fullPage: full });
    }
    await ir(m, `${origin}/artigo/${piloto}`);
    await m.locator('.article-sources').scrollIntoViewIfNeeded();
    await m.screenshot({ path: `${shots}/fontes-e-notas-celular.png` });
    await mobile.close();
    const desk = await browser.newContext({ viewport: { width: 1280, height: 800 }, httpCredentials });
    await desk.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
    const d = await desk.newPage();
    await ir(d, origin + '/');
    await d.screenshot({ path: `${shots}/home-computador.png` });
    await desk.close();
  }

  // Listagens em cache antes de criar o artigo: a publicação precisa invalidá-las.
  const listas = ['/', '/categoria/ciencia-e-espaco', '/noticias'];
  for (const rota of listas) {
    await buscar(origin + rota);
    const segunda = await buscar(origin + rota);
    assert.equal(segunda.status(), 200, rota);
    console.log(`   ${rota}: ${origemCache(segunda)}`);
  }
  // Regras de paginação e parâmetros antigos.
  for (const [rota, status, alvo] of [
    ['/categoria/inteligencia-artificial?page=1', 200, '/categoria/inteligencia-artificial'],
    ['/categoria/inteligencia-artificial?page=abc', 404],
    ['/noticias?page=1', 200, '/noticias'],
    ['/noticias?page=2', 200, '/noticias?page=2'],
    ['/noticias?page=999', 404],
    ['/?page=1', 200, '/'],
    ['/?page=2', 308, '/noticias?page=2'],
    ['/?cat=Inexistente', 404],
  ]) {
    const r = await semSeguir(origin + rota);
    assert.equal(r.status, status, rota);
    if (status === 200) assert.equal(new URL(r.canonical).pathname + new URL(r.canonical).search, alvo, `canonical de ${rota}`);
    if (status === 308) assert.equal(new URL(r.location, origin).pathname + new URL(r.location, origin).search, alvo, `destino de ${rota}`);
  }
  console.log('OK paginação: page=1 com canonical limpo, página 2 de notícias, 404 para página inválida, 308 para URL antiga');
  // Áreas privadas nunca em cache público.
  for (const rota of ['/admin']) {
    const res = await buscar(origin + rota);
    assert.doesNotMatch(res.headers()['cache-control'] ?? '', /public|s-maxage/, rota);
    assert.ok(!doCache(res), rota);
  }

  // 3. Painel: login, upload de imagem de teste, rascunho, edição, publicação e nota de correção.
  await ir(page, origin + '/admin');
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
  const asset = await buscar(origin + cover);
  assert.equal(asset.status(), 200);
  assert.equal(asset.headers()['content-type'], 'image/webp');
  if (remoto) {
    // Na Netlify o cabeçalho CDN-Cache-Control é consumido pela CDN; confere-se o cache pela segunda leitura.
    const segunda = await buscar(origin + cover);
    assert.equal(segunda.status(), 200);
    console.log(`   cache da imagem: ${segunda.headers()['cache-status'] ?? '(sem cache-status)'} | cache-control: ${segunda.headers()['cache-control']}`);
  } else {
    assert.match(asset.headers()['cdn-cache-control'], /immutable/);
  }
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
  assert.equal((await buscar(`${origin}/artigo/${slug}`)).status(), 404);
  console.log('OK rascunho criado e invisível ao público');
  // O rascunho gravado pelo site aparece neste banco: o deploy usa o mesmo branch de homologação conferido acima.
  assert.equal(await db.article.count({ where: { slug, published: false } }), 1, 'o site gravou em outro banco');
  console.log(`OK o rascunho gravado pelo site está no banco ${setting}`);

  await row.getByRole('link', { name: 'Editar' }).click();
  await page.getByRole('heading', { name: `Editando: ${title}` }).waitFor();
  await page.getByLabel('Resumo / Excerpt (Exibido no site)', { exact: true }).fill('Resumo editado no teste de homologação.');
  await page.getByLabel('Fontes (uma URL por linha)').fill('https://example.com/fonte-de-teste');
  await page.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).check();
  page.on('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: /Salvar Alterações/ }).click();
  await page.getByText(title, { exact: true }).locator('..').getByText('Publicado', { exact: true }).waitFor();
  const publico = await context.newPage();
  const contagem = publico.waitForResponse((r) => r.url().endsWith('/api/visualizacao') && r.request().method() === 'POST');
  assert.equal((await ir(publico, `${origin}/artigo/${slug}`)).status(), 200);
  await publico.getByRole('heading', { name: 'Seção de teste' }).waitFor();
  assert.match(await publico.locator('meta[name=robots]').getAttribute('content'), /noindex/);
  console.log('OK edição e publicação do artigo de teste (o 404 do rascunho não ficou no cache)');
  const visita = await contagem;
  assert.equal(visita.status(), 200);
  assert.match(visita.headers()['cache-control'] ?? '', /no-store/);
  assert.ok((await db.article.findUnique({ where: { slug } })).views >= 1, 'a visita contou uma visualização');
  console.log('OK visualização contada pelo navegador, com resposta privada (no-store)');
  for (const rota of listas) {
    assert.ok((await buscar(origin + rota)).texto.includes(slug), `${rota} mostra o artigo recém-publicado`);
  }
  await buscar(`${origin}/artigo/${slug}`);
  const emCache = await buscar(`${origin}/artigo/${slug}`);
  assert.ok(doCache(emCache), `segunda leitura do artigo deveria vir do cache (${origemCache(emCache)})`);
  console.log(`OK listagens invalidadas pela publicação; artigo servido do cache na segunda leitura (${origemCache(emCache)})`);

  await page.getByText(title, { exact: true }).locator('..').getByRole('link', { name: 'Editar' }).click();
  await page.getByLabel(/Nova nota/).fill('Atualização: nota criada no teste de homologação, sem efeito no site real.');
  await page.getByRole('button', { name: /Salvar Alterações/ }).click();
  await page.waitForURL(/sucesso=salvo/);
  await ir(publico, `${origin}/artigo/${slug}`);
  await publico.locator('section.article-corrections').getByRole('heading', { name: 'Correções e atualizações' }).waitFor();
  console.log('OK nota pública de correção pelo painel');

  // Correção editorial pelo script (sem passar pelo painel): aplicar e reverter propagam para o cache.
  const corrigido = `Título corrigido pelo script ${suffix}`;
  const pasta = await mkdtemp(join(tmpdir(), 'homologacao-correcao-'));
  try {
    for (const rota of [`/artigo/${slug}`, ...listas]) await buscar(origin + rota); // aquece o cache
    const hashAntes = stateHash((await loadStates(db, { slug })).states.get(slug).state);
    const plano = join(pasta, 'plano.json');
    await writeFile(plano, JSON.stringify({ formato: PLAN_FORMAT, lote: '99', entradas: [{
      slug, hashAntes, evidencias: 'Teste de homologação do cache.', fontes: ['https://example.com/fonte-de-teste'], alteracoes: { title: corrigido },
    }] }));
    const hashPlano = (await correcoes(['--plan', plano])).stdout.match(/Hash do plano: ([0-9a-f]{64})/)?.[1];
    assert.ok(hashPlano, 'dry-run do lote de teste');
    const backup = join(pasta, 'backup.json');
    assert.match((await correcoes(['--plan', plano, '--apply', '--plan-hash', hashPlano, '--backup', backup])).stdout, /Cache do site invalidado/);
    for (const rota of [`/artigo/${slug}`, ...listas]) {
      const { texto } = await buscar(origin + rota);
      assert.ok(texto.includes(corrigido) && !texto.includes(title), `${rota} mostra o título corrigido pelo script`);
    }
    assert.match((await correcoes(['--rollback', backup])).stdout, /Cache do site invalidado/);
    for (const rota of [`/artigo/${slug}`, ...listas]) {
      const { texto } = await buscar(origin + rota);
      assert.ok(texto.includes(title) && !texto.includes(corrigido), `${rota} voltou ao título original`);
    }
    console.log('OK correção aplicada e revertida pelo script, propagada ao artigo e às listagens em cache');
  } finally {
    await rm(pasta, { recursive: true, force: true });
  }
  const semAssinatura = await fetch(`${origin}/api/revalidar`, { method: 'POST', body: '{}',
    headers: remoto ? { authorization: `Basic ${Buffer.from(acesso).toString('base64')}` } : {} });
  assert.equal(semAssinatura.status, 401, 'revalidação sem assinatura recusada');
  console.log('OK /api/revalidar recusa pedido sem assinatura');

  // Despublicação: o artigo sai do ar e das listagens imediatamente, mesmo estando em cache.
  await ir(page, origin + '/admin');
  await page.getByText(title, { exact: true }).locator('..').getByRole('link', { name: 'Editar' }).click();
  await page.getByRole('heading', { name: `Editando: ${title}` }).waitFor();
  await page.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).uncheck();
  await page.getByRole('button', { name: /Salvar Alterações/ }).click();
  await page.waitForURL(/[?&](sucesso|erro)=/);
  assert.match(page.url(), /sucesso=/, `despublicação recusada: ${page.url()}`);
  assert.equal(await db.article.count({ where: { slug, published: false } }), 1);
  assert.equal((await buscar(`${origin}/artigo/${slug}`)).status(), 404, 'artigo despublicado ainda servido');
  for (const rota of listas) {
    assert.ok(!(await buscar(origin + rota)).texto.includes(slug), `${rota} ainda mostra o artigo despublicado`);
  }
  console.log('OK despublicação removeu o artigo do cache da página e das listagens');

  await ir(page, origin + '/admin');
  await page.getByRole('button', { name: /Sair \(Logout\)/ }).click();
  await page.getByLabel('Senha de Acesso').waitFor();
  await ir(page, origin + '/admin');
  await page.getByLabel('Senha de Acesso').waitFor();
  console.log('OK logout: a sessão foi encerrada');
} finally {
  try {
    await browser?.close();
    const apagados = await db.article.deleteMany({ where: { slug } });
    if (mediaId && !mediaExisted) await db.articleMedia.deleteMany({ where: { id: mediaId } });
    if (desafios) console.log(`   desafios da proteção contra robôs da Netlify aguardados: ${desafios}`);
    console.log(`Limpeza: ${apagados.count} artigo de teste e ${mediaId ? 1 : 0} imagem de teste removidos`);
  } finally {
    await db.$disconnect();
    next?.kill();
    await closed;
  }
}
