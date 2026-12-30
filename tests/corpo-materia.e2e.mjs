// Estilo do corpo das matérias (src/app/globals.css), medido num navegador real, sem banco nem servidor:
// - parágrafos separados, listas com marcadores dentro da margem, tabela legível e com rolagem própria no celular;
// - matérias antigas, feitas com <br /> e legendas com estilo próprio, com exatamente a mesma aparência de antes.
// Uso: node tests/corpo-materia.e2e.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test, before, after } from 'node:test';
import { chromium } from 'playwright';
import { sanitizeArticleHtml } from '../src/lib/article-html.ts';

const css = await readFile(new URL('../src/app/globals.css', import.meta.url), 'utf8');
const TELAS = { celular: { width: 390, height: 844 }, computador: { width: 1280, height: 800 } };
let browser;
before(async () => { browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined }); });
after(() => browser?.close());

async function abrir(tela, corpo) {
  const page = await browser.newPage({ viewport: TELAS[tela] });
  await page.setContent(`<!doctype html><html lang="pt-BR"><head><style>${css}</style></head><body><div class="page"><div class="two-col"><article class="article-col">
    <div class="article-content" style="line-height:1.8">${sanitizeArticleHtml(corpo)}</div></article></div></div></body></html>`);
  return page;
}
const NOVA = `<p id="a">Primeiro parágrafo.</p><p id="b">Segundo parágrafo.</p>
  <ul id="ul"><li>Um item</li><li><p>Item com parágrafo</p></li></ul>
  <ol id="ol"><li>Passo um</li><li>Passo dois</li></ol>
  <table><thead><tr><th>Modelo</th><th>Entrada e saída no lançamento</th><th>Depois do corte de julho</th></tr></thead>
  <tbody><tr><td>Sol</td><td>US$ 5 e US$ 30</td><td>Sem corte em julho</td></tr><tr><td><p>Terra</p></td><td>US$ 2,50 e US$ 15</td><td>US$ 2 e US$ 12</td></tr></tbody></table>
  <p>Fim.</p>`.replace(/ id="\w+"/g, '');

for (const tela of Object.keys(TELAS)) {
  test(`${tela}: há espaço entre os parágrafos`, async () => {
    const page = await abrir(tela, NOVA);
    const vao = await page.locator('.article-content').evaluate((el) => {
      const [a, b] = el.querySelectorAll(':scope > p');
      return (b.getBoundingClientRect().top - a.getBoundingClientRect().bottom) / parseFloat(getComputedStyle(a).fontSize);
    });
    assert.ok(vao >= 1 && vao <= 1.6, `vão de ${vao} em`);
  });

  test(`${tela}: marcadores e números ficam dentro da margem do texto`, async () => {
    const page = await abrir(tela, NOVA);
    const listas = await page.locator('.article-content').evaluate((el) => [...el.querySelectorAll('ul, ol')].map((l) => ({
      recuo: l.querySelector('li').getBoundingClientRect().left - el.getBoundingClientRect().left,
      tipo: getComputedStyle(l).listStyleType, fonte: parseFloat(getComputedStyle(l).fontSize),
      depois: l.nextElementSibling.getBoundingClientRect().top - l.getBoundingClientRect().bottom,
    })));
    assert.deepEqual(listas.map((l) => l.tipo), ['disc', 'decimal']);
    // O número "10." ocupa cerca de 1,4 em à esquerda do item.
    for (const l of listas) { assert.ok(l.recuo >= 1.4 * l.fonte, `recuo de ${l.recuo}px`); assert.ok(l.depois >= l.fonte, 'espaço depois da lista'); }
  });

  test(`${tela}: parágrafo dentro de item ou célula não cria espaço extra`, async () => {
    const page = await abrir(tela, NOVA);
    const margens = await page.locator('li > p, td > p').evaluateAll((ps) => ps.map((p) => getComputedStyle(p).marginBottom));
    assert.deepEqual(margens, ['0px', '0px']);
  });

  test(`${tela}: tabela com espaço nas células e linhas visíveis`, async () => {
    const page = await abrir(tela, NOVA);
    const celulas = await page.locator('th, td').evaluateAll((cs) => cs.map((c) => {
      const s = getComputedStyle(c);
      return { lado: parseFloat(s.paddingLeft) + parseFloat(s.paddingRight), alto: parseFloat(s.paddingTop), linha: parseFloat(s.borderBottomWidth), estilo: s.borderBottomStyle };
    }));
    assert.equal(celulas.length, 9);
    for (const c of celulas) assert.ok(c.lado >= 16 && c.alto >= 6 && c.linha >= 1 && c.estilo === 'solid', JSON.stringify(c));
  });

  test(`${tela}: a página nunca rola para o lado`, async () => {
    const page = await abrir(tela, NOVA);
    assert.ok(await page.evaluate(() => document.querySelector('.article-col').scrollWidth <= document.querySelector('.article-col').clientWidth));
  });
}

test('celular: a tabela rola para o lado, sem partir palavras', async () => {
  const page = await abrir('celular', NOVA);
  const t = await page.locator('.article-content table').evaluate((el) => {
    el.scrollLeft = 999;
    return { sobra: el.scrollWidth - el.clientWidth, rolou: el.scrollLeft, col: Math.min(...[...el.querySelectorAll('th')].map((c) => c.getBoundingClientRect().width)) };
  });
  assert.ok(t.sobra > 0 && t.rolou > 0, JSON.stringify(t));
  assert.ok(t.col >= 90, `coluna de ${t.col}px`);
});

test('computador: a tabela cabe sem rolagem', async () => {
  const page = await abrir('computador', NOVA);
  assert.ok(await page.locator('.article-content table').evaluate((el) => el.scrollWidth <= el.clientWidth));
});

test('matéria antiga com <br /> e legenda com estilo próprio não muda', async () => {
  const antiga = `<p style="font-size:0.8rem;margin-top:5px;margin-bottom:20px;text-align:center">Legenda</p>
    <br /><br />Texto solto um.<br /><br /><h3 style="margin-top:25px;margin-bottom:12px;font-size:1.8rem">Título</h3><br /><br />Texto solto dois.`;
  const page = await abrir('celular', antiga);
  const m = await page.locator('.article-content').evaluate((el) => {
    const p = getComputedStyle(el.querySelector('p')); const h = getComputedStyle(el.querySelector('h3'));
    return [p.marginTop, p.marginBottom, p.fontSize, h.marginTop, h.marginBottom];
  });
  assert.deepEqual(m, ['5px', '20px', '12.8px', '25px', '12px']);
});
