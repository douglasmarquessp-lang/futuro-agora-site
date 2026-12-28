import test from 'node:test';
import assert from 'node:assert/strict';
import { criarGuarda, ipDoCliente, JANELA_REPETICAO_MS, JANELA_LIMITE_MS, LIMITE_CHAMADAS } from '../src/lib/visualizacao-guarda.ts';
import { assinar, assinaturaValida, cabecalhosAssinados, VALIDADE_MS } from '../src/lib/revalidacao-assinatura.ts';
import { revalidarSite } from '../scripts/editorial-corrections/apply.mjs';

const UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36';
const A = '11111111-1111-4111-8111-111111111111';
const B = '22222222-2222-4222-8222-222222222222';

test('contador: mesma matéria conta uma vez por visitante a cada 30 min; outra matéria e outro visitante contam', () => {
  let t = 1_000_000;
  const decidir = criarGuarda(() => t);
  assert.equal(decidir('1.1.1.1', UA, A), 'contar');
  assert.equal(decidir('1.1.1.1', UA, A), 'repetida');
  assert.equal(decidir('1.1.1.1', UA, B), 'contar');
  assert.equal(decidir('2.2.2.2', UA, A), 'contar');
  assert.equal(decidir('1.1.1.1', `${UA} outro`, A), 'contar', 'outro navegador na mesma rede conta');
  t += JANELA_REPETICAO_MS + 1;
  assert.equal(decidir('1.1.1.1', UA, A), 'contar', 'depois da janela volta a contar');
});

test('contador: robôs declarados e pedidos sem navegador não contam; navegador sem interface conta', () => {
  const decidir = criarGuarda();
  for (const ua of ['Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', 'curl/8.5.0', 'python-requests/2.32',
    'Mozilla/5.0 Chrome-Lighthouse', 'facebookexternalhit/1.1', 'Mozilla/5.0 (compatible; bingbot/2.0)', '']) {
    assert.equal(decidir('1.1.1.1', ua, A), 'robo', ua);
  }
  assert.equal(decidir('1.1.1.1', 'Mozilla/5.0 HeadlessChrome/131.0', A), 'contar');
});

test('contador: mais de 30 chamadas em 10 min do mesmo visitante recebem limite, sem tocar no banco', () => {
  let t = 5_000_000;
  const decidir = criarGuarda(() => t);
  const ids = Array.from({ length: LIMITE_CHAMADAS + 5 }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`);
  const decisoes = ids.map((id) => decidir('9.9.9.9', UA, id));
  assert.equal(decisoes.filter((d) => d === 'contar').length, LIMITE_CHAMADAS);
  assert.deepEqual(decisoes.slice(LIMITE_CHAMADAS), Array(5).fill('limite'));
  assert.equal(decidir('8.8.8.8', UA, A), 'contar', 'outros visitantes não são afetados');
  t += JANELA_LIMITE_MS;
  assert.equal(decidir('9.9.9.9', UA, A), 'contar');
});

test('contador: IP do cliente vem da plataforma (Netlify, Vercel)', () => {
  assert.equal(ipDoCliente(new Headers({ 'x-nf-client-connection-ip': '3.3.3.3', 'x-forwarded-for': '4.4.4.4' })), '3.3.3.3');
  assert.equal(ipDoCliente(new Headers({ 'x-forwarded-for': '5.5.5.5, 10.0.0.1' })), '5.5.5.5');
  assert.equal(ipDoCliente(new Headers()), 'desconhecido');
});

test('revalidação: assinatura válida por 5 min, recusa corpo trocado, segredo errado e formatos inválidos', () => {
  const segredo = 'segredo-sintetico-de-teste-com-mais-de-32-bytes';
  const agora = 1_766_400_000_000;
  const corpo = '{"origem":"correcoes-editoriais"}';
  const h = cabecalhosAssinados(segredo, corpo, agora);
  assert.ok(assinaturaValida(segredo, h['x-revalidacao-data'], h['x-revalidacao-assinatura'], corpo, agora + 1000));
  assert.ok(!assinaturaValida(segredo, h['x-revalidacao-data'], h['x-revalidacao-assinatura'], corpo, agora + VALIDADE_MS + 1), 'expirada');
  assert.ok(!assinaturaValida(segredo, h['x-revalidacao-data'], h['x-revalidacao-assinatura'], '{}', agora), 'corpo trocado');
  assert.ok(!assinaturaValida(`${segredo}x`, h['x-revalidacao-data'], h['x-revalidacao-assinatura'], corpo, agora), 'segredo errado');
  assert.ok(!assinaturaValida(segredo, null, h['x-revalidacao-assinatura'], corpo, agora));
  assert.ok(!assinaturaValida(segredo, h['x-revalidacao-data'], 'abc', corpo, agora));
  assert.equal(assinar(segredo, '1', 'x').length, 64);
});

test('script de correções: chama /api/revalidar assinado, com login de acesso opcional, e falha alto se recusado', async () => {
  const chamadas = [];
  const ok = async (url, init) => { chamadas.push({ url: String(url), init }); return new Response('{}', { status: 200 }); };
  const env = { REVALIDACAO_URL: 'https://exemplo.netlify.app', REVALIDACAO_SEGREDO: 'segredo-sintetico-de-teste-com-mais-de-32-bytes', REVALIDACAO_ACESSO: 'u:p' };
  assert.equal(await revalidarSite(env, ok), 'revalidado');
  assert.equal(chamadas[0].url, 'https://exemplo.netlify.app/api/revalidar');
  const { headers, body } = chamadas[0].init;
  assert.ok(assinaturaValida(env.REVALIDACAO_SEGREDO, headers['x-revalidacao-data'], headers['x-revalidacao-assinatura'], body));
  assert.equal(headers.Authorization, `Basic ${Buffer.from('u:p').toString('base64')}`);
  await assert.rejects(revalidarSite(env, async () => new Response('', { status: 401 })), /HTTP 401/);
  await assert.rejects(revalidarSite({ REVALIDACAO_URL: 'https://x', REVALIDACAO_SEGREDO: 'curto' }, ok), /REVALIDACAO_SEGREDO/);
  assert.equal(await revalidarSite({}, ok), 'nao-configurado');
});


test('trending: maiores visualizações primeiro, destaque manual só desempata e apenas cinco artigos publicados', async () => {
  const { readFileSync } = await import('node:fs');
  const source = readFileSync(new URL('../src/lib/article-list.ts', import.meta.url), 'utf8');
  assert.match(source, /where: published, orderBy: \[\{ views: 'desc' \}, \{ isTrending: 'desc' \}, \.\.\.recentOrder\], take: 5/);
});
