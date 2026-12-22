// Amostra padronizada de navegação para comparar o consumo (requisições, execuções de função e uso do
// banco) entre duas versões publicadas. Simula visitantes num navegador real, com a pré-busca de links
// ativa, e resume o que cada resposta indica sobre a origem (cache da CDN ou função).
// Uso: AMOSTRA_ORIGEM=https://... [AMOSTRA_ACESSO=usuario:senha] node tests/amostra-consumo.mjs [visitantes]
// Somente leitura: não faz login nem grava nada (exceto o contador de visualizações dos artigos abertos).
import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const origem = process.env.AMOSTRA_ORIGEM ?? '';
assert.match(origem, /^https?:\/\/[^/]+$/, 'Defina AMOSTRA_ORIGEM (sem barra no fim).');
const acesso = process.env.AMOSTRA_ACESSO ?? '';
const httpCredentials = acesso ? { username: acesso.split(':', 1)[0], password: acesso.slice(acesso.indexOf(':') + 1) } : undefined;
const visitantes = Number(process.argv[2] ?? 3);
const roteiro = ['/', '/categoria/inteligencia-artificial', '/artigo/bmw-m4-alto-desempenho', '/',
  '/categoria/tecnologia', '/artigo/brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21',
  '/noticias', '/sobre-nos'];

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
const total = { navegacoes: 0, requisicoes: 0, documentos: 0, rsc: 0, api: 0, estaticos: 0, outros: 0, cacheHit: 0, desafios: 0 };
const porTipo = {};
const inicio = Date.now();
for (let v = 0; v < visitantes; v++) {
  const context = await browser.newContext({ httpCredentials, viewport: { width: 1350, height: 940 } });
  // Só o próprio site: anúncios e imagens externas ficam fora da conta.
  await context.route('**/*', (route) => (new URL(route.request().url()).origin === origem ? route.continue() : route.abort()));
  const page = await context.newPage();
  page.on('response', (res) => {
    const url = new URL(res.url());
    if (url.origin !== origem) return;
    total.requisicoes++;
    const req = res.request();
    const tipo = url.pathname.startsWith('/_next/static/') || /\.(?:png|ico|svg|webmanifest|txt|woff2)$/.test(url.pathname) ? 'estaticos'
      : url.pathname.startsWith('/api/') ? 'api'
        : req.headers().rsc === '1' || url.searchParams.has('_rsc') ? 'rsc'
          : req.resourceType() === 'document' ? 'documentos' : 'outros';
    total[tipo]++;
    const status = res.headers()['cache-status'] ?? res.headers()['x-nextjs-cache'] ?? '';
    // Acerto em qualquer camada (Edge ou Durable na Netlify, HIT no Next): a função não foi executada.
    const hit = /hit/i.test(status);
    if (hit) total.cacheHit++;
    const chave = `${tipo} ${url.pathname}`;
    porTipo[chave] ??= { n: 0, hit: 0 };
    porTipo[chave].n++;
    if (hit) porTipo[chave].hit++;
  });
  for (const rota of roteiro) {
    await delay(1500);
    let res = await page.goto(origem + rota);
    for (let i = 0; res.status() === 403 && i < 6 && (await page.content()).includes('verifying your connection'); i++) {
      total.desafios++;
      await delay(10_000);
      res = await page.goto(origem + rota);
    }
    assert.equal(res.status(), 200, rota);
    total.navegacoes++;
    await page.waitForTimeout(2500); // tempo para a pré-busca dos links visíveis
  }
  await context.close();
}
await browser.close();
console.log(JSON.stringify({ origem, visitantes, inicio, fim: Date.now(), total }, null, 1));
console.log(Object.entries(porTipo).sort((a, b) => b[1].n - a[1].n).slice(0, 25).map(([k, v]) => `${String(v.n).padStart(4)} ${String(v.hit).padStart(4)} hit  ${k}`).join('\n'));
