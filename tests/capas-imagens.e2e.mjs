// Capas verticais, horizontais e quadradas, enviadas pelo painel (/media) e por URL externa, no celular e no computador:
// - destaque da home: vertical inteira sobre fundo desfocado; quadrada com corte no terço superior; horizontal preenchida;
// - matéria: imagem carregada (endereço relativo para /media), inteira, na proporção original, altura limitada;
//   com dimensões conhecidas, sem salto de layout (CLS);
// - Open Graph, Twitter e JSON-LD apontam para a mesma imagem, com largura e altura quando conhecidas.
// Uso (banco descartável, servidor iniciado com o mesmo REVALIDACAO_SEGREDO):
//   DATABASE_URL=... SEO_SEED_CONFIRM=banco-descartavel CAPAS_ORIGEM=http://127.0.0.1:3311 REVALIDACAO_SEGREDO=... \
//   node tests/capas-imagens.e2e.mjs [pasta-de-capturas]
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { PrismaClient } from '@prisma/client';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import { cabecalhosAssinados } from '../src/lib/revalidacao-assinatura.ts';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);
const ORIGEM = process.env.CAPAS_ORIGEM ?? 'http://127.0.0.1:3311';
const SEGREDO = process.env.REVALIDACAO_SEGREDO ?? '';
assert.ok(SEGREDO.length >= 32, 'REVALIDACAO_SEGREDO (o mesmo do servidor) é obrigatório');
const shots = process.argv[2];
const db = new PrismaClient();
const sufixo = randomUUID().slice(0, 8);

// Imagem de teste com uma faixa vermelha no topo (o "rosto"), para conferir que o destaque vertical não a corta.
async function imagem(width, height, formato) {
  const faixa = await sharp({ create: { width, height: Math.round(height * 0.12), channels: 3, background: '#e00000' } }).png().toBuffer();
  const base = sharp({ create: { width, height, channels: 3, background: '#2a6fdb' } }).composite([{ input: faixa, top: 0, left: 0 }]);
  return formato === 'webp' ? base.webp({ quality: 82 }).toBuffer() : base.jpeg({ quality: 85 }).toBuffer();
}
const FORMAS = { vertical: [1210, 1920], horizontal: [1920, 1080], quadrada: [1080, 1080] };

// "URL externa": outro servidor (outra origem), como uma imagem de agência ou do Wikimedia.
const externas = {};
for (const [forma, [w, h]] of Object.entries(FORMAS)) externas[`/${forma}.jpg`] = await imagem(w, h, 'jpeg');
const servidorExterno = createServer((req, res) => {
  const corpo = externas[req.url];
  if (!corpo) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-store' }).end(corpo);
}).listen(0, '127.0.0.1');
await once(servidorExterno, 'listening');
const EXTERNO = `http://127.0.0.1:${servidorExterno.address().port}`;

const casos = [];
const midias = [];
for (const [forma, [w, h]] of Object.entries(FORMAS)) {
  const bytes = await imagem(w, h, 'webp');
  const id = createHash('sha256').update(bytes).digest('hex');
  midias.push(id);
  await db.articleMedia.upsert({ where: { id }, create: { id, bytes, size: bytes.length }, update: {} });
  casos.push({ forma, origem: 'painel', w, h, url: `/media/${id}`, id });
  casos.push({ forma, origem: 'externa', w, h, url: `${EXTERNO}/${forma}.jpg` });
}
const revalidar = async () => {
  const r = await fetch(`${ORIGEM}/api/revalidar`, { method: 'POST', body: '{}', headers: { 'Content-Type': 'application/json', ...cabecalhosAssinados(SEGREDO, '{}') } });
  assert.equal(r.status, 200, 'revalidação');
};

const criados = [];
let browser;
try {
  for (const [i, caso] of casos.entries()) {
    caso.slug = `e2e-capa-${caso.origem}-${caso.forma}-${sufixo}`;
    const artigo = await db.article.create({ data: {
      slug: caso.slug, title: `Capa ${caso.forma} ${caso.origem} ${sufixo}`, excerpt: 'Teste de enquadramento das capas.',
      content: `<p>${'Texto de teste da capa. '.repeat(40)}</p>`, category: '🤖Inteligência Artificial', emoji: '🧪', published: true,
      authorName: 'Douglas Marques', imageUrl: caso.url, createdAt: new Date(Date.now() - (casos.length - i) * 1000),
    } });
    await db.articleCms.create({ data: { articleId: artigo.id, imageAlt: `Imagem ${caso.forma} de teste`, caption: `Legenda ${caso.forma}`, credit: 'Teste' } });
    criados.push(artigo.id);
  }
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  const telas = { celular: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, computador: { viewport: { width: 1280, height: 800 } } };
  const contextos = {};
  for (const [nome, opcoes] of Object.entries(telas)) {
    contextos[nome] = await browser.newContext(opcoes);
    await contextos[nome].addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((lista) => { for (const e of lista.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; })
        .observe({ type: 'layout-shift', buffered: true });
    });
  }

  for (const caso of casos) {
    // Este artigo vira o destaque da home.
    await db.article.updateMany({ where: { id: { in: criados } }, data: { isFeatured: false } });
    await db.article.update({ where: { slug: caso.slug }, data: { isFeatured: true, createdAt: new Date() } });
    await revalidar();
    const rotulo = `${caso.forma}/${caso.origem}`;

    for (const [tela, contexto] of Object.entries(contextos)) {
      const p = await contexto.newPage();
      // Home: destaque.
      await p.goto(`${ORIGEM}/`);
      const destaque = p.locator('.hero-main').first();
      assert.equal(await destaque.getAttribute('href'), `/artigo/${caso.slug}`, `${rotulo} é o destaque`);
      const capa = destaque.locator('img.hero-cover');
      await capa.evaluate((img) => img.complete || new Promise((r) => { img.onload = r; img.onerror = r; }));
      const h = await destaque.evaluate((el) => {
        const img = el.querySelector('img.hero-cover');
        const moldura = el.querySelector('.capa-moldura');
        const caixa = el.querySelector('.hero-img').getBoundingClientRect();
        const fundo = el.querySelector('.capa-fundo');
        return { carregada: img.naturalWidth > 0, forma: moldura.dataset.forma, fit: getComputedStyle(img).objectFit,
          posicao: getComputedStyle(img).objectPosition, fundo: getComputedStyle(fundo).display, razao: caixa.width / caixa.height };
      });
      assert.ok(h.carregada, `${rotulo} ${tela}: capa do destaque carregada`);
      assert.equal(h.forma, caso.forma, `${rotulo} ${tela}: forma detectada`);
      assert.ok(Math.abs(h.razao - 16 / 9) < 0.02, `${rotulo} ${tela}: moldura do destaque continua 16:9`);
      if (caso.forma === 'vertical') {
        assert.equal(h.fit, 'contain', `${rotulo}: vertical aparece inteira`);
        assert.equal(h.fundo, 'block', `${rotulo}: fundo desfocado`);
      } else {
        assert.equal(h.fit, 'cover');
        assert.equal(h.fundo, 'none');
        if (caso.forma === 'quadrada') assert.equal(h.posicao, '50% 30%');
      }
      if (shots && caso.forma === 'vertical') await destaque.screenshot({ path: `${shots}/destaque-${caso.origem}-vertical-${tela}.png` });
      await p.close();

      // Matéria.
      const m = await contexto.newPage();
      await m.goto(`${ORIGEM}/artigo/${caso.slug}`);
      const img = m.locator('.cms-article-cover img');
      await img.evaluate((el) => el.complete || new Promise((r) => { el.onload = r; el.onerror = r; }));
      await m.waitForTimeout(300);
      const a = await m.evaluate(() => {
        const el = document.querySelector('.cms-article-cover img');
        const caixa = el.getBoundingClientRect();
        const og = (p) => document.querySelector(`meta[property="${p}"], meta[name="${p}"]`)?.getAttribute('content');
        const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)).find((j) => j['@type'] === 'NewsArticle');
        return { src: el.getAttribute('src'), natural: [el.naturalWidth, el.naturalHeight], caixa: [caixa.width, caixa.height], fit: getComputedStyle(el).objectFit,
          altura: innerHeight, largura: document.querySelector('.cms-article-cover').getBoundingClientRect().width, cls: window.__cls,
          og: og('og:image'), ogW: og('og:image:width'), ogH: og('og:image:height'), tw: og('twitter:image'), ld: ld?.image?.[0], rolagem: document.documentElement.scrollWidth <= innerWidth + 1 };
      });
      assert.deepEqual(a.natural, [caso.w, caso.h], `${rotulo} ${tela}: imagem da matéria carregada inteira`);
      assert.equal(a.src, caso.url, `${rotulo} ${tela}: endereço relativo para /media, original para externa`);
      assert.equal(a.fit, 'contain', `${rotulo}: imagem inteira, sem corte`);
      assert.ok(a.caixa[1] <= Math.min(a.altura * 0.8, 760) + 1, `${rotulo} ${tela}: altura limitada (${a.caixa[1]})`);
      assert.ok(a.caixa[0] <= a.largura + 1, `${rotulo} ${tela}: cabe na coluna`);
      assert.ok(a.rolagem, `${rotulo} ${tela}: sem rolagem horizontal`);
      const absoluta = caso.origem === 'painel' ? `https://www.futuroagora.tech${caso.url}` : caso.url;
      assert.equal(a.og, absoluta, `${rotulo}: og:image`);
      assert.equal(a.tw, absoluta, `${rotulo}: twitter:image`);
      assert.equal(a.ld?.url, absoluta, `${rotulo}: JSON-LD`);
      if (caso.origem === 'painel') {
        assert.ok(Math.abs(a.caixa[0] / a.caixa[1] - caso.w / caso.h) < 0.02, `${rotulo} ${tela}: moldura na proporção real`);
        assert.equal(Number(a.ogW), caso.w);
        assert.equal(Number(a.ogH), caso.h);
        assert.equal(a.ld.width, caso.w);
        assert.ok(a.cls < 0.02, `${rotulo} ${tela}: CLS ${a.cls.toFixed(3)}`);
      }
      caso[`cls_${tela}`] = a.cls;
      caso[`caixa_${tela}`] = a.caixa.map(Math.round).join('×');
      if (shots && (caso.forma === 'vertical' || tela === 'celular')) await m.locator('.cms-article-cover').screenshot({ path: `${shots}/materia-${caso.origem}-${caso.forma}-${tela}.png` });
      await m.close();
    }
    console.log(`OK ${rotulo}: destaque ${caso.forma === 'vertical' ? 'inteiro com fundo desfocado' : 'preenchido'}; matéria inteira `
      + `(celular ${caso.caixa_celular}, CLS ${caso.cls_celular.toFixed(3)} | computador ${caso.caixa_computador}, CLS ${caso.cls_computador.toFixed(3)}); OG/Twitter/JSON-LD coerentes`);
  }

  // Miniaturas das listas: retratos e quadradas cortados pelo terço superior.
  const p = await contextos.computador.newPage();
  await p.goto(`${ORIGEM}/categoria/inteligencia-artificial`);
  for (const caso of casos) {
    const mini = p.locator(`a[href="/artigo/${caso.slug}"] img.article-thumbnail`).first();
    await mini.scrollIntoViewIfNeeded();
    await mini.evaluate((img) => img.complete || new Promise((r) => { img.onload = r; img.onerror = r; }));
    await p.waitForTimeout(100);
    const [forma, posicao] = await mini.evaluate((img) => [img.dataset.forma, getComputedStyle(img).objectPosition]);
    assert.equal(forma, caso.forma, `miniatura ${caso.forma}/${caso.origem}`);
    assert.equal(posicao, { vertical: '50% 20%', quadrada: '50% 30%', horizontal: '50% 50%' }[caso.forma]);
  }
  await p.close();
  console.log('OK miniaturas: vertical e quadrada enquadradas pelo terço superior, horizontal centralizada');
} finally {
  await browser?.close();
  await db.article.deleteMany({ where: { id: { in: criados } } });
  await db.articleMedia.deleteMany({ where: { id: { in: midias } } });
  await revalidar().catch(() => undefined);
  await db.$disconnect();
  servidorExterno.close();
}
