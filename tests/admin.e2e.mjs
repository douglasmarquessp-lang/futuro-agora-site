import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { PrismaClient } from '@prisma/client';
import { chromium } from 'playwright';
import { checkArticleFeeds } from './seo-checks.mjs';

const database = new URL(process.env.DATABASE_URL ?? 'postgresql://invalid');
assert.ok(['postgres:', 'postgresql:'].includes(database.protocol) && ['127.0.0.1', 'localhost', '[::1]'].includes(database.hostname),
  'Use DATABASE_URL de um PostgreSQL descartável no loopback.');
assert.ok(!database.searchParams.has('host'), 'Use o endereço do banco descartável diretamente na URL.');

const adminPassword = process.env.ADMIN_E2E_PASSWORD;
const sessionSecret = process.env.ADMIN_E2E_SESSION_SECRET;
assert.ok(adminPassword && sessionSecret && sessionSecret !== adminPassword && Buffer.byteLength(sessionSecret) >= 32,
  'Configure ADMIN_E2E_PASSWORD e ADMIN_E2E_SESSION_SECRET com valores sintéticos.');

const portProbe = createServer();
portProbe.listen(0, '127.0.0.1');
await once(portProbe, 'listening');
const { port } = portProbe.address();
const closingPort = once(portProbe, 'close');
portProbe.close();
await closingPort;

const origin = `http://localhost:${port}`;
const next = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
  env: { ...process.env, ADMIN_PASSWORD: adminPassword, ADMIN_SESSION_SECRET: sessionSecret, NEXT_TELEMETRY_DISABLED: '1' },
  stdio: ['ignore', 'ignore', 'inherit'],
});
const closed = once(next, 'close');
const db = new PrismaClient();
const suffix = randomUUID();
const draftSlug = `e2e-rascunho-${suffix}`;
const finalSlug = `e2e-ciência-${suffix}`;
const unauthorizedSlug = `e2e-sem-sessao-${suffix}`;
const fallbackSlug = `e2e-automático-${suffix}`;
const draftTitle = `Rascunho de teste ${suffix}`;
const title = `Matéria & ciência de teste ${suffix}`;
const fallbackTitle = `Matéria automática ${suffix}`;
const articlePath = (slug) => `/artigo/${encodeURIComponent(slug)}`;
let browser;

const fields = {
  'Título do Artigo': draftTitle,
  'Slug (URL amigável)': draftSlug,
  'Autor do Artigo': 'Autora de Teste',
  'Categoria': 'Ciência e Tecnologia',
  'Emoji de Identificação': '🔬',
  'Link da Imagem de Capa (URL)': '/favicon-32x32.png',
  'Tempo de Leitura': '7 min',
  'Meta Descrição para o Google (SEO)': 'Descrição editorial para teste',
  'Resumo / Excerpt (Exibido no site)': 'Resumo editorial de teste',
  'Conteúdo Principal': '<h2>Pesquisa de teste</h2><p>Texto com <strong>formatação</strong>.</p><img src="/favicon-32x32.png" onerror=""><script>/* texto de teste */</script>',
};

try {
  let ready = false;
  for (let attempt = 0; attempt < 50 && next.exitCode === null; attempt++) {
    ready = await fetch(`http://127.0.0.1:${port}/ads.txt`).then((response) => response.ok).catch(() => false);
    if (ready) break;
    await delay(100);
  }
  assert.ok(ready, 'Compile a aplicação com o banco descartável antes de executar a suíte.');

  const oldArticle = await db.article.create({
    data: {
      title: fallbackTitle, slug: fallbackSlug, excerpt: 'Resumo sintético', content: '<p>Texto</p>',
      category: 'Ciência', views: 100, published: true,
    },
  });
  await db.articlePublication.update({
    where: { articleId: oldArticle.id },
    data: { publishedAt: new Date(Date.now() - 72 * 60 * 60 * 1000) },
  });

  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  const context = await browser.newContext();
  await context.route('**/*', (route) => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const admin = await context.newPage();
  admin.setDefaultTimeout(10_000);
  const pressLogin = async (password) => {
    await admin.getByLabel('Senha de Acesso').fill(password);
    const response = admin.waitForResponse((result) => result.request().method() === 'POST' && result.url().startsWith(origin + '/admin'));
    await admin.getByRole('button', { name: 'Entrar no Painel' }).click();
    await response;
  };
  const editArticle = async (articleTitle) => {
    await admin.getByText(articleTitle, { exact: true }).locator('..').getByRole('link', { name: 'Editar' }).click();
    await admin.getByRole('heading', { name: `Editando: ${articleTitle}`, exact: true }).waitFor();
  };
  const articleRow = (articleTitle) => admin.getByText(articleTitle, { exact: true }).locator('..');
  const publicPage = await context.newPage();

  await admin.goto(origin + '/admin');
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  await pressLogin('senha-sintetica-incorreta');
  await admin.getByText('Não foi possível entrar.', { exact: false }).waitFor();
  await pressLogin(adminPassword);
  await admin.getByRole('heading', { name: 'Painel Administrativo' }).waitFor();
  const session = (await context.cookies()).find((cookie) => cookie.name === 'futuro_admin_session');
  assert.ok(session?.httpOnly && session.secure && session.sameSite === 'Strict');
  console.log('OK acesso restrito, senha inválida e sessão autenticada');

  for (const [label, value] of Object.entries(fields)) await admin.getByLabel(label, { exact: true }).fill(value);
  await admin.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).uncheck();
  await admin.getByRole('checkbox', { name: /Artigo em Destaque/ }).check();
  await admin.getByRole('checkbox', { name: /Incluir em Trending/ }).check();
  await admin.getByRole('button', { name: /Publicar Artigo/ }).click();
  await articleRow(draftTitle).getByText('Rascunho', { exact: true }).waitFor();
  assert.equal((await publicPage.goto(origin + articlePath(draftSlug))).status(), 404);
  assert.ok(!(await (await context.request.get(origin + '/sitemap.xml')).text()).includes(draftSlug));

  await editArticle(draftTitle);
  for (const [label, value] of Object.entries(fields)) {
    assert.equal(await admin.getByLabel(label, { exact: true }).inputValue(), value, label);
  }
  assert.equal(await admin.getByRole('checkbox', { name: /Artigo em Destaque/ }).isChecked(), true);
  assert.equal(await admin.getByRole('checkbox', { name: /Incluir em Trending/ }).isChecked(), true);
  assert.equal(await admin.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).isChecked(), false);
  assert.ok((await db.article.findUnique({ where: { slug: draftSlug } })).isTrending);
  await admin.getByLabel('Título do Artigo').fill('Alteração de teste ainda sem salvar');
  await editArticle(fallbackTitle);
  assert.equal(await admin.getByLabel('Título do Artigo').inputValue(), fallbackTitle);
  await editArticle(draftTitle);
  assert.equal(await admin.getByLabel('Título do Artigo').inputValue(), draftTitle);
  console.log('OK criação de rascunho privado, campos editoriais e troca de artigo em edição');

  await admin.getByLabel('Título do Artigo').fill(title);
  await admin.getByLabel('Slug (URL amigável)').fill(finalSlug);
  await admin.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).check();
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await articleRow(title).getByText('Publicado', { exact: true }).waitFor();
  assert.equal((await publicPage.goto(origin + articlePath(draftSlug))).status(), 404);
  assert.equal((await publicPage.goto(origin + articlePath(finalSlug))).status(), 200);
  await publicPage.getByRole('heading', { name: 'Pesquisa de teste' }).waitFor();
  await publicPage.getByText('Por Autora de Teste', { exact: true }).waitFor();
  assert.equal(await publicPage.locator('meta[name=description]').getAttribute('content'), fields['Meta Descrição para o Google (SEO)']);
  assert.ok((await publicPage.locator('meta[property="og:image"]').getAttribute('content')).endsWith(fields['Link da Imagem de Capa (URL)']));
  const content = publicPage.locator('.article-content');
  assert.equal(await content.locator('strong').textContent(), 'formatação');
  assert.equal(await content.locator('script, [onerror]').count(), 0);
  await checkArticleFeeds({
    page: publicPage, request: context.request, origin, path: articlePath(finalSlug), oldPath: articlePath(fallbackSlug), title,
  });
  console.log('OK sanitização na matéria, metadados, robots.txt, sitemap, News Sitemap e RSS');
  await publicPage.goto(origin);
  assert.equal(await publicPage.locator('.hero-title').textContent(), title);
  assert.equal(await publicPage.locator('.trending-row .t-title').first().textContent(), title);
  assert.ok((await publicPage.locator('.trending-row').textContent()).includes(fallbackTitle));
  const newsletter = publicPage.locator('form[action^="https://assets.mailerlite.com/"]');
  assert.equal(await newsletter.getAttribute('method'), 'POST');
  assert.equal(await newsletter.getByRole('textbox', { name: 'E-mail para a newsletter' }).getAttribute('name'), 'fields[email]');
  assert.equal(await publicPage.locator('script[src*="adsbygoogle.js"]').count(), 1);
  for (const path of ['/noticias', '/pesquisa?q=Mat%C3%A9ria']) {
    assert.equal((await publicPage.goto(origin + path)).status(), 200);
    await publicPage.getByRole('link', { name: new RegExp(suffix) }).first().waitFor();
  }
  for (const path of ['/contato', '/sobre-nos', '/anuncie-aqui', '/politica-de-privacidade', '/termos-de-uso', '/politica-de-cookies', '/lgpd', '/ads.txt']) {
    assert.equal((await context.request.get(origin + path)).status(), 200, path);
  }
  console.log('OK publicação, destaque, tendências, listagens e integrações na home');

  await editArticle(title);
  await admin.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).uncheck();
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await articleRow(title).getByText('Rascunho', { exact: true }).waitFor();
  assert.equal((await publicPage.goto(origin + articlePath(finalSlug))).status(), 404);
  await publicPage.goto(origin);
  assert.equal(await publicPage.locator('.trending-row .t-title').first().textContent(), fallbackTitle);
  await articleRow(title).getByRole('button', { name: 'Excluir' }).click();
  await articleRow(title).waitFor({ state: 'detached' });
  assert.equal(await db.article.findUnique({ where: { slug: finalSlug } }), null);

  const stalePage = await context.newPage();
  await stalePage.goto(origin + '/admin');
  for (const [label, value] of Object.entries(fields)) await stalePage.getByLabel(label, { exact: true }).fill(value);
  await stalePage.getByLabel('Slug (URL amigável)').fill(unauthorizedSlug);
  await admin.getByRole('button', { name: /Sair/ }).click();
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  await context.addCookies([session]);
  await admin.reload();
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  await stalePage.getByRole('button', { name: /Publicar Artigo/ }).click();
  await stalePage.getByRole('heading', { name: /Restrito/ }).waitFor();
  assert.equal(await db.article.findUnique({ where: { slug: unauthorizedSlug } }), null);
  await context.clearCookies();
  console.log('OK despublicação, exclusão, revogação e bloqueio de alterações sem sessão');

  for (let attempt = 0; attempt < 8; attempt++) await pressLogin('senha-sintetica-incorreta');
  assert.equal((await db.adminLoginAttempt.findUnique({ where: { key: 'global' } })).attempts, 10);
  await pressLogin(adminPassword);
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  assert.ok(!(await context.cookies()).some((cookie) => cookie.name === 'futuro_admin_session'));
  assert.equal((await db.adminLoginAttempt.findUnique({ where: { key: 'global' } })).attempts, 10);
  console.log('OK cota persistente bloqueia login depois de dez tentativas');
} finally {
  try {
    await browser?.close();
    await db.article.deleteMany({ where: { slug: { in: [draftSlug, finalSlug, fallbackSlug, unauthorizedSlug] } } });
  } finally {
    await db.$disconnect();
    next.kill();
    await closed;
  }
}
