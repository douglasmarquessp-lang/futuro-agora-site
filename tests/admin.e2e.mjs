import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash, createHmac, randomUUID } from 'node:crypto';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { PrismaClient } from '@prisma/client';
import { chromium } from 'playwright';
import { checkArticleFeeds, checkCategoryPages, checkEditorialDates } from './seo-checks.mjs';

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
const renamedFallback = `e2e-redirecionado-${suffix}`;
const fallbackTitle = `Matéria automática ${suffix}`;
const legacySlug = `e2e-acervo-sem-data-${suffix}`;
const articlePath = (slug) => `/artigo/${encodeURIComponent(slug)}`;
const fillField = (page, label, value) => label === 'Categoria'
  ? page.getByLabel(label, { exact: true }).selectOption(value)
  : page.getByLabel(label, { exact: true }).fill(value);
let browser;

const fields = {
  'Título do Artigo': draftTitle,
  'Slug (URL amigável)': draftSlug,
  'Autor do Artigo': 'Autora de Teste',
  'Categoria': '🌌Ciência e Espaço',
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
      category: 'Ciência', views: 100, published: true, createdAt: new Date(Date.now() - 73 * 60 * 60 * 1000),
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
  let dialogMessage = '';
  const articleRow = (articleTitle) => admin.getByText(articleTitle, { exact: true }).locator('..');
  const publicPage = await context.newPage();

  const deniedUpload = await context.request.post(origin + '/api/admin/cms', {
    headers: { Origin: origin }, data: { source: 'Texto', format: 'legacy' },
  });
  assert.equal(deniedUpload.status(), 401);
  await admin.goto(origin + '/admin');
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  await pressLogin('senha-sintetica-incorreta');
  await admin.getByText('Não foi possível entrar.', { exact: false }).waitFor();
  await pressLogin(adminPassword);
  await admin.getByRole('heading', { name: 'Painel Administrativo' }).waitFor();
  await admin.setViewportSize({ width: 390, height: 844 });
  assert.ok(await admin.locator('.cms-admin').evaluate((node) => node.scrollWidth <= node.clientWidth + 1));
  await admin.setViewportSize({ width: 1280, height: 720 });
  const session = (await context.cookies()).find((cookie) => cookie.name === 'futuro_admin_session');
  assert.ok(session?.httpOnly && session.secure && session.sameSite === 'Strict');
  console.log('OK acesso restrito, senha inválida e sessão autenticada');

  await admin.getByRole('button', { name: 'Importar Markdown' }).click();
  await admin.getByRole('textbox', { name: 'Conteúdo Markdown' }).fill('## Título Markdown\n\n[Site](https://example.com)\n\n| A | B |\n|---|---|\n| 1 | 2 |');
  await admin.getByRole('button', { name: 'Converter Markdown' }).click();
  await admin.getByRole('textbox', { name: 'Conteúdo Principal' }).waitFor();
  assert.match(await admin.getByRole('textbox', { name: 'Conteúdo Principal' }).inputValue(), /<table>/);
  await admin.getByRole('button', { name: 'Prévia', exact: true }).click();
  await admin.getByRole('heading', { name: 'Título Markdown' }).waitFor();
  assert.equal(await admin.getByRole('link', { name: 'Site', exact: true }).getAttribute('href'), 'https://example.com');
  await admin.getByRole('button', { name: 'Editor visual' }).click();
  await admin.locator('.tiptap').waitFor();
  await admin.getByRole('button', { name: 'Tabela', exact: true }).click();
  await admin.getByRole('button', { name: 'HTML / texto' }).click();
  const upload = admin.locator('input[type=file]').first();
  await upload.setInputFiles({ name: 'invalido.png', mimeType: 'image/png', buffer: Buffer.from('arquivo inválido') });
  await admin.getByText('Envie uma imagem JPEG', { exact: false }).waitFor();
  await upload.setInputFiles('public/favicon-32x32.png');
  await admin.getByText('Imagem disponível.', { exact: true }).waitFor();
  const uploaded = await admin.getByLabel('Link da Imagem de Capa (URL)').inputValue();
  assert.match(uploaded, /^\/media\/[a-f0-9]{64}$/);
  const asset = await context.request.get(origin + uploaded);
  assert.equal(asset.status(), 200);
  assert.equal(asset.headers()['content-type'], 'image/webp');
  fields['Link da Imagem de Capa (URL)'] = uploaded;
  console.log('OK Markdown, prévia sanitizada, editor visual, validação e upload WebP');

  for (const [label, value] of Object.entries(fields)) await fillField(admin, label, value);
  await admin.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).uncheck();
  await admin.getByRole('checkbox', { name: /Artigo em Destaque/ }).check();
  await admin.getByRole('checkbox', { name: /Incluir em Trending/ }).check();
  await admin.getByRole('button', { name: /Publicar Artigo/ }).click();
  await articleRow(draftTitle).getByText('Rascunho', { exact: true }).waitFor();
  assert.equal((await publicPage.goto(origin + articlePath(draftSlug))).status(), 404);
  assert.ok(!(await (await context.request.get(origin + '/sitemap.xml')).text()).includes(draftSlug));

  await editArticle(draftTitle);
  for (const [label, value] of Object.entries(fields)) {
    const stored = await admin.getByLabel(label, { exact: true }).inputValue();
    if (label === 'Conteúdo Principal') {
      assert.match(stored, /<strong>formatação<\/strong>/);
      assert.doesNotMatch(stored, /<script|onerror=/);
    } else {
      assert.equal(stored, value, label);
    }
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
  await admin.getByLabel('Título para a busca').fill('SEO de teste');
  await admin.getByLabel('Texto alternativo da capa').fill('Imagem sintética');
  await admin.getByLabel('Crédito da capa').fill('Crédito de teste');
  await admin.getByLabel('Tags separadas por vírgula').fill('Ciência, Espaço');
  await admin.getByLabel('Slug (URL amigável)').fill(finalSlug);
  await admin.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).check();
  const warningsPanel = admin.locator('aside.editorial-warnings');
  assert.match(await warningsPanel.textContent(), /Nenhuma fonte com link/);
  await admin.getByLabel('Fontes (uma URL por linha)').fill('https://example.com/fonte-primaria');
  await admin.getByLabel('Evidências e observações da apuração').fill('Dados conferidos na fonte sintética.');
  await admin.getByLabel('Autor da imagem de capa').fill('Autor sintético');
  await admin.getByLabel('Licença da imagem').fill('Imagem própria');
  await admin.getByLabel('URL de origem da imagem').fill('https://example.com/imagem');
  await admin.getByRole('checkbox', { name: 'Conteúdo patrocinado', exact: true }).check();
  await admin.getByLabel(/Patrocinador/).fill('Patrocinadora Sintética');
  await admin.locator('input[name=reviewChecklist][value=fontes]').check();
  assert.doesNotMatch(await warningsPanel.textContent(), /Nenhuma fonte com link/);
  admin.once('dialog', (dialog) => { dialogMessage = dialog.message(); return dialog.dismiss(); });
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  assert.match(dialogMessage, /Pendências editoriais antes de publicar[\s\S]*Checklist incompleto/);
  assert.equal((await db.article.findUnique({ where: { slug: draftSlug } })).published, false, 'cancelar o aviso não publica');
  admin.once('dialog', (dialog) => dialog.accept());
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await articleRow(title).getByText('Publicado', { exact: true }).waitFor();
  const savedReview = await db.articleEditorialReview.findFirst({ where: { article: { slug: finalSlug } } });
  assert.deepEqual(savedReview.sources, ['https://example.com/fonte-primaria']);
  assert.deepEqual(savedReview.checklist, ['fontes']);
  assert.equal(savedReview.imageLicense, 'Imagem própria');
  assert.equal(savedReview.sponsorName, 'Patrocinadora Sintética');
  assert.equal((await publicPage.goto(origin + articlePath(draftSlug))).status(), 404);
  assert.equal((await publicPage.goto(origin + articlePath(finalSlug))).status(), 200);
  await publicPage.getByRole('heading', { name: 'Pesquisa de teste' }).waitFor();
  assert.equal(await publicPage.title(), 'SEO de teste');
  assert.equal(await publicPage.getByRole('heading', { level: 1 }).count(), 1);
  await publicPage.getByRole('img', { name: 'Imagem sintética' }).waitFor();
  await publicPage.getByText('Crédito: Crédito de teste', { exact: true }).waitFor();
  await publicPage.getByText('Por Autora de Teste', { exact: true }).waitFor();
  assert.match(await publicPage.locator('.sponsored-label').textContent(), /Conteúdo patrocinado por Patrocinadora Sintética/);
  const sourceLink = publicPage.locator('.article-sources a');
  assert.equal(await sourceLink.getAttribute('href'), 'https://example.com/fonte-primaria');
  assert.equal(await sourceLink.textContent(), 'example.com/fonte-primaria');
  assert.equal(await sourceLink.getAttribute('rel'), 'noopener noreferrer sponsored');
  const articleLd = (await publicPage.locator('script[type="application/ld+json"]').evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent))))
    .find((item) => item['@type'] === 'NewsArticle');
  assert.deepEqual(articleLd.citation, ['https://example.com/fonte-primaria']);
  assert.equal(await publicPage.locator('meta[name=description]').getAttribute('content'), fields['Meta Descrição para o Google (SEO)']);
  assert.ok((await publicPage.locator('meta[property="og:image"]').getAttribute('content')).endsWith(fields['Link da Imagem de Capa (URL)']));
  const adScript = 'script[src*="adsbygoogle.js"]';
  assert.equal(await publicPage.locator(adScript).count(), 1);
  assert.equal(await admin.locator(adScript).count(), 0);
  const content = publicPage.locator('.article-content');
  assert.equal(await content.locator('strong').textContent(), 'formatação');
  assert.equal(await content.locator('script, [onerror]').count(), 0);
  await checkArticleFeeds({
    page: publicPage, request: context.request, origin, path: articlePath(finalSlug), oldPath: articlePath(fallbackSlug), title,
  });
  console.log('OK sanitização na matéria, metadados, robots.txt, sitemap, News Sitemap e RSS');
  await checkCategoryPages({ page: publicPage, request: context.request, origin, path: articlePath(finalSlug), categorySlug: 'ciencia-e-espaco', emptySlug: 'games' });
  console.log('OK categorias permanentes, redirects 308 de ?cat=, 404, canonical, breadcrumbs e sitemap');
  await publicPage.goto(origin);
  assert.equal(await publicPage.locator('.hero-title').textContent(), title);
  assert.equal(await publicPage.locator('.trending-row .t-title').first().textContent(), title);
  assert.ok((await publicPage.locator('.trending-row').textContent()).includes(fallbackTitle));
  const newsletter = publicPage.locator('form[action^="https://assets.mailerlite.com/"]');
  assert.equal(await newsletter.getAttribute('method'), 'POST');
  assert.equal(await newsletter.getByRole('textbox', { name: 'E-mail para a newsletter' }).getAttribute('name'), 'fields[email]');
  assert.equal(await publicPage.locator(adScript).count(), 1);
  assert.equal(await publicPage.getByText('Mais compartilhadas', { exact: false }).count(), 0);
  await publicPage.getByRole('link', { name: 'Pesquisar' }).click();
  await publicPage.waitForURL('**/pesquisa');
  assert.equal(await publicPage.locator(adScript).count(), 0);
  for (const path of ['/noticias', '/pesquisa?q=Mat%C3%A9ria']) {
    assert.equal((await publicPage.goto(origin + path)).status(), 200);
    await publicPage.getByRole('link', { name: new RegExp(suffix) }).first().waitFor();
    assert.equal(await publicPage.locator(adScript).count(), path === '/noticias' ? 1 : 0);
  }
  for (const path of ['/contato', '/sobre-nos', '/anuncie-aqui', '/politica-de-privacidade', '/termos-de-uso', '/politica-de-cookies', '/lgpd', '/politica-editorial', '/politica-de-correcoes', '/ads.txt']) {
    const response = await context.request.get(origin + path);
    assert.equal(response.status(), 200, path);
    assert.doesNotMatch(await response.text(), /adsbygoogle\.js/, path);
  }
  console.log('OK publicação, destaque, tendências, listagens e integrações na home');

  await editArticle(title);
  await admin.getByRole('checkbox', { name: /Publicar Artigo Oficialmente/ }).uncheck();
  dialogMessage = '';
  admin.once('dialog', (dialog) => { dialogMessage = dialog.message(); return dialog.dismiss(); });
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await admin.waitForTimeout(500);
  assert.match(dialogMessage, /sairá do ar/);
  assert.equal((await db.article.findUnique({ where: { slug: finalSlug } })).published, true, 'cancelar mantém a matéria publicada');
  admin.once('dialog', (dialog) => dialog.accept());
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await articleRow(title).getByText('Rascunho', { exact: true }).waitFor();
  assert.equal((await publicPage.goto(origin + articlePath(finalSlug))).status(), 404);
  await publicPage.goto(origin);
  assert.equal(await publicPage.locator('.trending-row .t-title').first().textContent(), fallbackTitle);
  admin.once('dialog', (dialog) => dialog.accept());
  await articleRow(title).getByRole('button', { name: 'Excluir' }).click();
  await articleRow(title).waitFor({ state: 'detached' });
  assert.equal(await db.article.findUnique({ where: { slug: finalSlug } }), null);

  await editArticle(fallbackTitle);
  await admin.getByLabel('Slug (URL amigável)').fill(renamedFallback);
  const fallbackDialogs = [];
  const acceptAll = (dialog) => { fallbackDialogs.push(dialog.message()); return dialog.accept(); };
  admin.on('dialog', acceptAll);
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await articleRow(fallbackTitle).getByText('Publicado', { exact: true }).waitFor();
  await admin.getByRole('heading', { name: 'Painel Administrativo' }).waitFor();
  assert.ok(await db.articleSlugRedirect.findUnique({ where: { slug: fallbackSlug } }));
  const legacy = await db.article.findUnique({ where: { slug: renamedFallback }, select: { category: true } });
  assert.equal(legacy.category, 'Ciência', 'a grafia antiga da categoria é preservada ao editar');
  const redirect = await context.request.get(origin + articlePath(fallbackSlug), { maxRedirects: 0 });
  assert.equal(redirect.status(), 308);
  assert.ok(redirect.headers().location.endsWith(articlePath(renamedFallback)));
  admin.off('dialog', acceptAll);
  assert.equal(fallbackDialogs.length, 2);
  assert.match(fallbackDialogs[0], /Pendências editoriais antes de publicar[\s\S]*Nenhuma fonte com link/);
  assert.match(fallbackDialogs[1], /URL pública mudará/);
  console.log('OK redirecionamento permanente após alterar slug publicado, com confirmação');

  // Regras do servidor: sem o JavaScript do painel (nenhuma confirmação enviada), a publicação é recusada.
  const fallbackRow = await db.article.findUnique({ where: { slug: renamedFallback }, include: { editorialReview: true } });
  assert.equal(fallbackRow.editorialReview, null);
  const noScript = await browser.newContext({ javaScriptEnabled: false });
  await noScript.addCookies((await context.cookies()).filter((cookie) => cookie.name === 'futuro_admin_session'));
  const bare = await noScript.newPage();
  await bare.goto(`${origin}/admin?id=${encodeURIComponent(fallbackRow.id)}`);
  await bare.getByLabel('Título do Artigo').fill('Título sem confirmação das pendências');
  await bare.getByRole('button', { name: /Salvar Alterações/ }).click();
  await bare.waitForURL(/erro=pendencias/);
  await bare.getByText('Publicação não confirmada', { exact: false }).waitFor();
  assert.equal((await db.article.findUnique({ where: { id: fallbackRow.id } })).title, fallbackTitle, 'sem confirmação, nada é salvo');
  await bare.goto(`${origin}/admin?id=${encodeURIComponent(fallbackRow.id)}`);
  await bare.getByLabel('Conteúdo Principal').fill('<p>Publieditorial: conheça o produto.</p>');
  await bare.getByRole('button', { name: /Salvar Alterações/ }).click();
  await bare.waitForURL(/erro=patrocinio/);
  assert.equal((await db.article.findUnique({ where: { id: fallbackRow.id } })).content, fallbackRow.content);
  await noScript.close();

  // Com o painel: conteúdo pago sem identificação é bloqueado antes do envio.
  await editArticle(fallbackTitle);
  await admin.getByLabel('Conteúdo Principal').fill('<p>Publieditorial: conheça o produto.</p>');
  let alertMessage = '';
  admin.once('dialog', (dialog) => { alertMessage = `${dialog.type()}: ${dialog.message()}`; return dialog.accept(); });
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await admin.waitForTimeout(500);
  assert.match(alertMessage, /^alert: Publicação bloqueada/);
  assert.equal((await db.article.findUnique({ where: { id: fallbackRow.id } })).content, fallbackRow.content);

  // Atomicidade: se a revisão falhar, o artigo não muda (falha simulada por gatilho no banco descartável).
  await db.$executeRawUnsafe(`CREATE OR REPLACE FUNCTION e2e_falha_revisao() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN IF NEW."evidenceNotes" = 'FALHA-SIMULADA' THEN RAISE EXCEPTION 'falha simulada da revisão'; END IF; RETURN NEW; END $$`);
  await db.$executeRawUnsafe('CREATE TRIGGER e2e_falha_revisao BEFORE INSERT OR UPDATE ON "ArticleEditorialReview" FOR EACH ROW EXECUTE FUNCTION e2e_falha_revisao()');
  try {
    await admin.goto(`${origin}/admin?id=${encodeURIComponent(fallbackRow.id)}`);
    assert.equal(await admin.getByLabel('Conteúdo Principal').inputValue(), fallbackRow.content);
    await admin.getByLabel('Título do Artigo').fill('Título que não pode ser salvo');
    await admin.getByLabel('Fontes (uma URL por linha)').fill('https://example.com/outra-fonte');
    await admin.getByLabel('Evidências e observações da apuração').fill('FALHA-SIMULADA');
    const failedSave = admin.waitForResponse((response) => response.request().method() === 'POST' && response.url().startsWith(origin + '/admin'));
    admin.once('dialog', (dialog) => dialog.accept());
    await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
    await failedSave;
    await admin.waitForURL(/erro=falha/);
    await admin.getByText('Nada foi alterado', { exact: false }).waitFor();
    const afterFailure = await db.article.findUnique({ where: { id: fallbackRow.id }, include: { editorialReview: true } });
    assert.equal(afterFailure.title, fallbackTitle, 'falha na revisão desfaz o salvamento do artigo');
    assert.equal(afterFailure.updatedAt.toISOString(), fallbackRow.updatedAt.toISOString());
    assert.equal(afterFailure.editorialReview, null);
  } finally {
    await db.$executeRawUnsafe('DROP TRIGGER IF EXISTS e2e_falha_revisao ON "ArticleEditorialReview"');
    await db.$executeRawUnsafe('DROP FUNCTION IF EXISTS e2e_falha_revisao()');
  }
  await admin.goto(origin + '/admin');
  console.log('OK servidor exige confirmação das pendências, bloqueia patrocínio oculto e grava artigo e revisão na mesma transação');

  // Nota pública de correção: validada no servidor, gravada com a data real e exibida na matéria e no JSON-LD.
  const corrected = await db.article.findUnique({ where: { slug: renamedFallback }, include: { editorialEdit: true } });
  const noteContext = await browser.newContext({ javaScriptEnabled: false });
  await noteContext.addCookies((await context.cookies()).filter((cookie) => cookie.name === 'futuro_admin_session'));
  const notePage = await noteContext.newPage();
  await notePage.goto(`${origin}/admin?id=${encodeURIComponent(corrected.id)}`);
  await notePage.getByLabel(/Nova nota/).fill('Curta');
  await notePage.getByRole('button', { name: /Salvar Alterações/ }).click();
  await notePage.waitForURL(/erro=nota/);
  assert.equal(await db.articleCorrectionNote.count({ where: { articleId: corrected.id } }), 0);
  await noteContext.close();
  const noteText = 'Correção: a versão anterior informava 530 cv; o modelo tem 510 cv.';
  await editArticle(fallbackTitle);
  await admin.getByLabel(/Nova nota/).fill(noteText);
  admin.once('dialog', (dialog) => dialog.accept());
  await admin.getByRole('button', { name: /Salvar Alterações/ }).click();
  await admin.waitForURL(/sucesso=salvo/);
  const [savedNote] = await db.articleCorrectionNote.findMany({ where: { articleId: corrected.id } });
  assert.equal(savedNote.note, noteText);
  assert.equal(savedNote.origin, 'painel');
  const afterNote = await db.article.findUnique({ where: { id: corrected.id }, include: { editorialEdit: true, publication: true } });
  assert.equal(afterNote.editorialEdit.editedAt.toISOString(), savedNote.correctedAt.toISOString(), 'a nota registra a data real de atualização');
  assert.equal(afterNote.slug, renamedFallback);
  await publicPage.goto(origin + articlePath(renamedFallback));
  const correctionBox = publicPage.locator('section.article-corrections');
  await correctionBox.getByRole('heading', { name: 'Correções e atualizações' }).waitFor();
  assert.match(await correctionBox.textContent(), /a versão anterior informava 530 cv/);
  assert.equal(await correctionBox.locator('time').getAttribute('datetime'), savedNote.correctedAt.toISOString());
  const correctedLd = (await publicPage.locator('script[type="application/ld+json"]').evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent))))
    .find((item) => item['@type'] === 'NewsArticle');
  assert.deepEqual(correctedLd.correction, [{ '@type': 'CorrectionComment', text: noteText, datePublished: savedNote.correctedAt.toISOString() }]);
  assert.equal(correctedLd.dateModified, savedNote.correctedAt.toISOString());
  await editArticle(fallbackTitle);
  assert.match(await admin.locator('fieldset.correction-notes').textContent(), /530 cv/);
  await admin.goto(origin + '/admin');
  console.log('OK nota de correção validada no servidor, gravada com a data real e exibida na matéria e no JSON-LD');

  // Datas editoriais: rejeição de data futura, registro com evidência e auditoria, sem tocar na linha do artigo.
  const before = await db.article.findUnique({ where: { slug: renamedFallback }, include: { publication: true, editorialEdit: true } });
  await editArticle(fallbackTitle);
  const datesForm = admin.locator('form', { has: admin.getByRole('button', { name: 'Registrar datas editoriais' }) });
  const spInput = (date) => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(date).map(({ type, value }) => [type, value]));
    return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
  };
  assert.equal(await datesForm.getByLabel(/Data de publicação/).inputValue(), spInput(before.publication.publishedAt));
  await datesForm.getByLabel(/Data da atualização editorial/).fill(spInput(new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)));
  await datesForm.getByLabel('Evidência da data').fill('Teste sintético de data futura');
  await datesForm.getByRole('checkbox', { name: /Confirmo que as datas/ }).check();
  await datesForm.getByRole('button', { name: 'Registrar datas editoriais' }).click();
  await admin.getByText('A data de atualização não pode estar no futuro.', { exact: true }).waitFor();
  assert.equal(await db.articleDateAudit.count({ where: { articleId: before.id } }), 0);

  const editedAt = new Date(Math.floor((Date.now() - 2 * 60 * 60 * 1000) / 60_000) * 60_000);
  const form2 = admin.locator('form', { has: admin.getByRole('button', { name: 'Registrar datas editoriais' }) });
  await form2.getByLabel(/Data da atualização editorial/).fill(spInput(editedAt));
  await form2.getByLabel('Evidência da data').fill('Registro sintético de atualização para o teste e2e');
  await form2.getByRole('checkbox', { name: /Confirmo que as datas/ }).check();
  await form2.getByRole('button', { name: 'Registrar datas editoriais' }).click();
  await admin.getByText('Datas editoriais registradas.', { exact: true }).waitFor();
  const after = await db.article.findUnique({ where: { id: before.id }, include: { publication: true, editorialEdit: true } });
  assert.equal(after.editorialEdit.editedAt.toISOString(), editedAt.toISOString());
  assert.equal(after.publication.publishedAt.toISOString(), before.publication.publishedAt.toISOString());
  assert.equal(after.updatedAt.toISOString(), before.updatedAt.toISOString(), 'correção de data não altera updatedAt');
  const audits = await db.articleDateAudit.findMany({ where: { articleId: before.id } });
  assert.equal(audits.length, 1);
  assert.equal(audits[0].field, 'editedAt');
  assert.equal(audits[0].source, 'painel');
  assert.equal(audits[0].articleSlug, renamedFallback, 'auditoria guarda o slug para sobreviver à exclusão');
  assert.equal(audits[0].newValue.toISOString(), editedAt.toISOString());
  assert.equal(audits[0].previousValue?.toISOString(), before.editorialEdit?.editedAt?.toISOString());
  await checkEditorialDates({
    page: publicPage, request: context.request, origin, path: articlePath(renamedFallback),
    createdAt: after.createdAt, publishedAt: after.publication.publishedAt, editedAt,
  });
  // Visualizações não alteram datas editoriais nem updatedAt. O mesmo visitante não conta duas vezes a mesma
  // matéria em 30 min (aba e servidor), então a visita vem de um visitante novo (outra aba, outro navegador).
  const visitante = await browser.newContext({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36 visitante-e2e' });
  await visitante.route('**/*', (route) => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const visita = await visitante.newPage();
  const contada = visita.waitForResponse((r) => r.url().endsWith('/api/visualizacao'));
  await visita.goto(`${origin}${articlePath(renamedFallback)}`);
  assert.equal((await contada).status(), 200, 'visitante novo conta a visualização');
  await visitante.close();
  const viewed = await db.article.findUnique({ where: { id: before.id }, include: { publication: true, editorialEdit: true } });
  assert.ok(viewed.views > after.views, 'a visita contou uma visualização');
  assert.equal(viewed.updatedAt.toISOString(), after.updatedAt.toISOString());
  assert.equal(viewed.editorialEdit.editedAt.toISOString(), editedAt.toISOString());
  assert.equal(viewed.publication.publishedAt.toISOString(), after.publication.publishedAt.toISOString());
  console.log('OK datas editoriais: validação, auditoria, consistência em página, JSON-LD, OG, sitemaps e RSS');

  // Acervo sem publicação confirmada: nada inventado a partir do cadastro.
  const legacyArticle = await db.article.create({
    data: { title: `Acervo sem data ${suffix}`, slug: legacySlug, excerpt: 'Resumo', content: '<p>Texto</p>', category: '🎮Games', published: true },
  });
  await db.articlePublication.delete({ where: { articleId: legacyArticle.id } });
  await checkEditorialDates({
    page: publicPage, request: context.request, origin, path: articlePath(legacySlug),
    createdAt: legacyArticle.createdAt, publishedAt: null, editedAt: null,
  });
  await publicPage.goto(origin + '/noticias');
  const legacyCard = publicPage.locator('a', { hasText: `Acervo sem data ${suffix}` }).first().locator('xpath=ancestor-or-self::*[.//time][1]');
  assert.match(await legacyCard.locator('time').first().textContent(), /^Cadastrado em /);
  const legacyAfter = await db.article.findUnique({ where: { id: legacyArticle.id }, include: { publication: true, editorialEdit: true } });
  assert.equal(legacyAfter.publication, null);
  assert.equal(legacyAfter.editorialEdit, null);
  assert.equal(legacyAfter.updatedAt.toISOString(), legacyArticle.updatedAt.toISOString());
  console.log('OK acervo sem data confirmada exibe cadastro, sem datePublished, lastmod ou pubDate inventados');

  const stalePage = await context.newPage();
  await stalePage.goto(origin + '/admin');
  for (const [label, value] of Object.entries(fields)) await fillField(stalePage, label, value);
  await stalePage.getByLabel('Slug (URL amigável)').fill(unauthorizedSlug);
  await admin.getByRole('button', { name: /Sair/ }).click();
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  await context.addCookies([session]);
  await admin.reload();
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  stalePage.on('dialog', (dialog) => dialog.accept());
  await stalePage.getByRole('button', { name: /Publicar Artigo/ }).click();
  await stalePage.getByRole('heading', { name: /Restrito/ }).waitFor();
  assert.equal(await db.article.findUnique({ where: { slug: unauthorizedSlug } }), null);
  const trustedDevice = (await context.cookies(origin + '/admin')).find((cookie) => cookie.name === 'futuro_admin_dispositivo');
  assert.ok(trustedDevice, 'o login correto reconhece o aparelho');
  assert.equal(trustedDevice.httpOnly, true);
  assert.equal(trustedDevice.secure, true);
  assert.equal(trustedDevice.sameSite, 'Strict');
  assert.equal(trustedDevice.path, '/admin');
  const deviceDays = (trustedDevice.expires * 1000 - Date.now()) / 86_400_000;
  assert.ok(deviceDays > 179 && deviceDays <= 180, 'validade de 180 dias');
  // Só um identificador aleatório, a validade e a assinatura: nem a senha, nem a chave, nem formas derivadas diretas.
  assert.match(trustedDevice.value, /^[0-9a-f-]{36}\.\d{13}\.[0-9a-f]{64}$/);
  for (const value of [adminPassword, sessionSecret]) {
    for (const form of [value, ...['hex', 'base64', 'base64url'].map((encoding) => Buffer.from(value).toString(encoding)),
      createHash('sha256').update(value).digest('hex')]) assert.ok(!trustedDevice.value.includes(form));
  }
  await context.clearCookies();
  console.log('OK despublicação, exclusão, revogação e bloqueio de alterações sem sessão');

  for (let attempt = 0; attempt < 8; attempt++) await pressLogin('senha-sintetica-incorreta');
  assert.equal((await db.adminLoginAttempt.findUnique({ where: { key: 'global' } })).attempts, 10);
  await pressLogin(adminPassword);
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  assert.ok(!(await context.cookies()).some((cookie) => cookie.name === 'futuro_admin_session'));
  assert.equal((await db.adminLoginAttempt.findUnique({ where: { key: 'global' } })).attempts, 10);
  console.log('OK cota persistente bloqueia login depois de dez tentativas');

  // Ataque distribuído: a cota global também está esgotada. Só o aparelho reconhecido continua entrando.
  await db.adminLoginAttempt.update({ where: { key: 'global' }, data: { attempts: 120 } });
  const [deviceId, deviceExpiry, deviceSignature] = trustedDevice.value.split('.');
  const sign = (payload, key) => `${payload}.${createHmac('sha256', key).update(payload).digest('hex')}`;
  const forged = {
    'assinatura alterada': trustedDevice.value.replace(/.$/, (last) => (last === '0' ? '1' : '0')),
    'outro identificador': `${randomUUID()}.${deviceExpiry}.${deviceSignature}`,
    'validade alterada': `${deviceId}.${Number(deviceExpiry) - 1}.${deviceSignature}`,
    'assinado com a senha': sign(`${deviceId}.${deviceExpiry}`, adminPassword),
    'cookie de sessão no lugar': session.value,
  };
  for (const [kind, value] of Object.entries(forged)) {
    await context.addCookies([{ ...trustedDevice, value }]);
    await pressLogin(adminPassword);
    await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
    assert.ok(!(await context.cookies()).some((cookie) => cookie.name === 'futuro_admin_session'), `cookie falsificado aceito: ${kind}`);
  }
  // O cookie do aparelho, sozinho, também não abre o painel como se fosse a sessão.
  await context.addCookies([{ ...session, value: trustedDevice.value }]);
  await admin.goto(origin + '/admin');
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  await context.clearCookies({ name: 'futuro_admin_session' });
  await context.addCookies([trustedDevice]);
  await admin.goto(origin + '/admin');
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  for (let attempt = 0; attempt < 2; attempt++) await pressLogin('senha-sintetica-incorreta');
  assert.ok(!(await context.cookies()).some((cookie) => cookie.name === 'futuro_admin_session'), 'o aparelho não dispensa a senha');
  await pressLogin(adminPassword);
  await admin.getByRole('button', { name: /Sair/ }).waitFor();
  assert.equal((await db.adminLoginAttempt.findUnique({ where: { key: 'global' } })).attempts, 120);
  await admin.getByRole('button', { name: /Sair/ }).click();
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  for (let attempt = 0; attempt < 7; attempt++) await pressLogin('senha-sintetica-incorreta');
  await pressLogin(adminPassword);
  await admin.getByRole('heading', { name: /Restrito/ }).waitFor();
  assert.ok(!(await context.cookies()).some((cookie) => cookie.name === 'futuro_admin_session'), 'a cota do próprio aparelho também tem limite');
  console.log('OK aparelho reconhecido entra durante o ataque, com senha obrigatória e cota própria');
} finally {
  try {
    await browser?.close();
    await db.article.deleteMany({ where: { slug: { in: [draftSlug, finalSlug, fallbackSlug, renamedFallback, unauthorizedSlug, legacySlug] } } });
  } finally {
    await db.$disconnect();
    next.kill();
    await closed;
  }
}
