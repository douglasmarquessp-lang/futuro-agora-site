import assert from 'node:assert/strict';
import { test } from 'node:test';
import nextConfig, { ARTIGOS_REDIRECIONADOS, INDEXABLE_HOSTS } from '../next.config.mjs';

// Mesma semântica do Next: host sem porta, expressão ancorada.
const matches = (host) => new RegExp(`^${INDEXABLE_HOSTS}$`).test(host.split(':', 1)[0].toLowerCase());

test('somente o domínio oficial e o loopback são indexáveis', () => {
  for (const host of ['www.futuroagora.tech', 'futuroagora.tech', 'localhost:3000', '127.0.0.1:3100']) assert.ok(matches(host), host);
  for (const host of ['futuro-agora.vercel.app', 'preview.futuroagora.tech', 'futuroagora.tech.exemplo.com', 'xfuturoagora.tech', 'wwwXfuturoagora.tech']) {
    assert.ok(!matches(host), host);
  }
});

test('a regra de preview é a última e nenhuma regra posterior redefine X-Robots-Tag', async () => {
  const rules = await nextConfig.headers();
  const robotsRules = rules.filter((rule) => rule.headers.some(({ key }) => key.toLowerCase() === 'x-robots-tag'));
  const last = rules.at(-1);
  assert.deepEqual(last.missing, [{ type: 'host', value: INDEXABLE_HOSTS }]);
  assert.equal(last.source, '/:path*');
  assert.deepEqual(last.headers, [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]);
  // Regras mais brandas (pesquisa com follow) só valem no domínio oficial.
  for (const rule of robotsRules.filter((rule) => rule.headers.some(({ value }) => !/nofollow/.test(value)))) {
    assert.deepEqual(rule.has, [{ type: 'host', value: INDEXABLE_HOSTS }], rule.source);
  }
});

test('links antigos de matérias: permanentes, sem laços e sem o endereço ainda sem destino', async () => {
  const rules = await nextConfig.redirects();
  assert.equal(rules.length, 5);
  assert.ok(rules.every(({ permanent }) => permanent === true));
  const destinos = Object.values(ARTIGOS_REDIRECIONADOS);
  for (const antigo of Object.keys(ARTIGOS_REDIRECIONADOS)) assert.ok(!destinos.includes(antigo), antigo);
  assert.ok(!('era-pos-smartphone-oculos-ia' in ARTIGOS_REDIRECIONADOS));
});

test('modo homologação: noindex nas páginas e desligado fora do preview', async () => {
  const { spawnSync } = await import('node:child_process');
  const ler = (env) => spawnSync(process.execPath, ['--input-type=module', '-e',
    "const m = await import('./src/lib/site-seo.ts'); const h = await import('./src/lib/homologacao.ts'); console.log(JSON.stringify([h.HOMOLOGACAO, m.INDEXABLE_ROBOTS]))"],
  { encoding: 'utf8', env: { PATH: process.env.PATH, ...env } });
  const [prodH, prodR] = JSON.parse(ler({ VERCEL_ENV: 'production' }).stdout);
  assert.equal(prodH, false);
  assert.equal(prodR.index, true);
  const [prevH, prevR] = JSON.parse(ler({ VERCEL_ENV: 'preview' }).stdout);
  assert.equal(prevH, true);
  assert.deepEqual(prevR, { index: false, follow: false });
  assert.equal(JSON.parse(ler({ FUTURO_AGORA_HOMOLOGACAO: '1' }).stdout)[0], true);
});

test('modo homologação fixado no build: Netlify fora do domínio oficial liga, domínio oficial não', async () => {
  const { spawnSync } = await import('node:child_process');
  const ler = (env) => JSON.parse(spawnSync(process.execPath, ['--input-type=module', '-e',
    "const c = await import('./next.config.mjs'); const h = await c.default.headers(); console.log(JSON.stringify({ env: c.default.env, regras: h.length, ultima: h.at(-1) }))"],
  { encoding: 'utf8', env: { PATH: process.env.PATH, ...env } }).stdout);
  const netlifyHomolog = ler({ NETLIFY: 'true', CONTEXT: 'production', URL: 'https://futuroagora-tech-homologacao.netlify.app' });
  assert.equal(netlifyHomolog.env.FUTURO_AGORA_HOMOLOGACAO, '1');
  assert.equal(netlifyHomolog.env.FUTURO_AGORA_PLATAFORMA, 'netlify');
  assert.deepEqual(netlifyHomolog.ultima, { source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] });
  for (const url of ['https://www.futuroagora.tech', 'https://futuroagora.tech/']) {
    const oficial = ler({ NETLIFY: 'true', CONTEXT: 'production', URL: url });
    assert.equal(oficial.env.FUTURO_AGORA_HOMOLOGACAO, '0', url);
    assert.equal(oficial.regras, netlifyHomolog.regras - 1, url);
  }
  assert.equal(ler({ NETLIFY: 'true', URL: 'https://www.futuroagora.tech.exemplo.com' }).env.FUTURO_AGORA_HOMOLOGACAO, '1');
  // No projeto de produção, deploy previews e branch deploys têm URL = domínio oficial: o contexto decide.
  for (const CONTEXT of ['deploy-preview', 'branch-deploy', 'dev', undefined]) {
    assert.equal(ler({ NETLIFY: 'true', CONTEXT, URL: 'https://www.futuroagora.tech' }).env.FUTURO_AGORA_HOMOLOGACAO, '1', String(CONTEXT));
  }
  // Projeto de homologação com o domínio oficial ligado por engano: a variável mantém o modo homologação.
  assert.equal(ler({ NETLIFY: 'true', CONTEXT: 'production', URL: 'https://www.futuroagora.tech', FUTURO_AGORA_HOMOLOGACAO: '1' }).env.FUTURO_AGORA_HOMOLOGACAO, '1');
  const vercelProd = ler({ VERCEL: '1', VERCEL_ENV: 'production' });
  assert.equal(vercelProd.env.FUTURO_AGORA_HOMOLOGACAO, '0');
  assert.equal(vercelProd.env.FUTURO_AGORA_PLATAFORMA, 'vercel');
  assert.equal(ler({ VERCEL: '1', VERCEL_ENV: 'preview' }).env.FUTURO_AGORA_HOMOLOGACAO, '1');
});

test('Edge Function da Netlify: login Basic fora do domínio oficial, falha fechada e noindex', async () => {
  const { default: acesso } = await import('../netlify/edge-functions/acesso-homologacao.js');
  const credencial = 'homologacao:senha-sintetica-de-teste-123';
  let valor = credencial;
  let marcada;
  globalThis.Netlify = { env: { get: (nome) => (nome === 'FUTURO_AGORA_HOMOLOGACAO' ? marcada : valor) } };
  const contexto = { next: async () => new Response('ok', { status: 200 }) };
  const pedir = (url, auth) => acesso(new Request(url, { headers: auth ? { authorization: auth } : {} }), contexto);
  const basic = (c) => `Basic ${btoa(c)}`;
  try {
    const oficial = await pedir('https://www.futuroagora.tech/');
    assert.equal(oficial.status, 200);
    assert.equal(oficial.headers.get('x-robots-tag'), null);
    // Projeto marcado como homologação: o domínio oficial ligado por engano também exige login.
    marcada = '1';
    assert.equal((await pedir('https://www.futuroagora.tech/')).status, 401);
    assert.equal((await pedir('https://futuroagora.tech/', basic(credencial))).status, 200);
    marcada = undefined;
    const semLogin = await pedir('https://futuroagora-tech-homologacao.netlify.app/');
    assert.equal(semLogin.status, 401);
    assert.match(semLogin.headers.get('www-authenticate'), /^Basic /);
    assert.match(semLogin.headers.get('x-robots-tag'), /noindex/);
    assert.equal(semLogin.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(semLogin.headers.get('x-frame-options'), 'DENY');
    assert.equal(semLogin.headers.get('referrer-policy'), 'no-referrer');
    assert.match(semLogin.headers.get('content-security-policy'), /default-src 'none'/);
    assert.equal((await pedir('https://futuroagora-tech-homologacao.netlify.app/', basic('homologacao:errada'))).status, 401);
    assert.equal((await pedir('https://x--futuroagora-tech-homologacao.netlify.app/media/a', 'Bearer abc')).status, 401);
    const certo = await pedir('https://futuroagora-tech-homologacao.netlify.app/admin', basic(credencial));
    assert.equal(certo.status, 200);
    assert.equal(certo.headers.get('x-robots-tag'), 'noindex, nofollow, noarchive');
    valor = undefined;
    assert.equal((await pedir('https://futuroagora-tech-homologacao.netlify.app/', basic(credencial))).status, 503);
    valor = 'curta:1';
    assert.equal((await pedir('https://futuroagora-tech-homologacao.netlify.app/', basic('curta:1'))).status, 503);
  } finally {
    delete globalThis.Netlify;
  }
});
