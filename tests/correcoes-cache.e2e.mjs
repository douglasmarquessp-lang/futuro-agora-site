// Cache público × correções editoriais e contador de visualizações, contra um `next start` real (ISR ativo).
// - aplicar e reverter um lote pelo script (CLI real) invalida artigo, home, categoria, notícias, sitemap e RSS;
// - /api/revalidar recusa pedido sem assinatura, assinatura reutilizada, expirada ou de outro segredo, e GET;
// - /api/visualizacao conta uma vez, ignora repetição e robôs sem tocar no banco, recusa outra origem e corpo inválido.
// Uso (banco descartável com todos os SQL, servidor iniciado com o mesmo REVALIDACAO_SEGREDO):
//   DATABASE_URL=... SEO_SEED_CONFIRM=banco-descartavel CACHE_ORIGEM=http://127.0.0.1:3311 \
//   REVALIDACAO_SEGREDO=... node tests/correcoes-cache.e2e.mjs
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import { loadStates, PLAN_FORMAT, stateHash } from '../scripts/editorial-corrections/apply.mjs';
import { cabecalhosAssinados } from '../src/lib/revalidacao-assinatura.ts';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);
const ORIGEM = process.env.CACHE_ORIGEM ?? 'http://127.0.0.1:3311';
const SEGREDO = process.env.REVALIDACAO_SEGREDO ?? '';
assert.ok(SEGREDO.length >= 32, 'REVALIDACAO_SEGREDO (o mesmo do servidor) é obrigatório');
const exec = promisify(execFile);
const db = new PrismaClient();
const sufixo = randomUUID().slice(0, 8);
const slug = `e2e-cache-correcao-${sufixo}`;
const T0 = `Título original de cache ${sufixo}`;
const T1 = `Título corrigido pelo lote ${sufixo}`;
const dir = await mkdtemp(join(tmpdir(), 'cache-correcoes-'));
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36';

const obter = async (caminho) => {
  const r = await fetch(`${ORIGEM}${caminho}`, { redirect: 'manual' });
  return { status: r.status, cache: r.headers.get('x-nextjs-cache'), texto: await r.text() };
};
const cli = (args, env = {}) => exec(process.execPath, ['scripts/editorial-corrections/apply.mjs', ...args], {
  env: { ...process.env, EDITORIAL_CORRECTIONS_CONFIRM: 'aplicar-correcoes-aprovadas', REVALIDACAO_URL: ORIGEM, ...env },
});
const revalidar = async (corpo = '{}', cabecalhos = cabecalhosAssinados(SEGREDO, corpo)) => (await fetch(`${ORIGEM}/api/revalidar`, {
  method: 'POST', headers: { 'Content-Type': 'application/json', ...cabecalhos }, body: corpo,
})).status;
const PAGINAS = ['/', '/categoria/inteligencia-artificial', '/noticias', `/artigo/${slug}`];
async function conferir(titulo, outro, quando) {
  for (const caminho of PAGINAS) {
    const { status, texto } = await obter(caminho);
    assert.equal(status, 200, `${caminho} ${quando}`);
    // O título precisa estar num título de matéria (h1/h2/h3), não só no letreiro de últimas notícias do topo.
    const emTitulo = (t) => new RegExp(`<h[123][^>]*>${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h[123]>`).test(texto);
    assert.ok(emTitulo(titulo), `${caminho} mostra "${titulo}" na listagem ${quando}`);
    assert.ok(!texto.includes(outro), `${caminho} não mostra mais "${outro}" ${quando}`);
  }
  const rss = (await obter('/rss.xml')).texto;
  assert.ok(rss.includes(titulo) && !rss.includes(outro), `RSS ${quando}`);
  assert.ok((await obter('/sitemap.xml')).texto.includes(`/artigo/${slug}`), `sitemap ${quando}`);
}

let artigo;
try {
  // 1. Rota de revalidação protegida.
  assert.equal((await fetch(`${ORIGEM}/api/revalidar`)).status, 405, 'GET não é aceito');
  assert.equal(await revalidar('{}', {}), 401, 'sem assinatura');
  assert.equal(await revalidar('{}', cabecalhosAssinados(`${SEGREDO}-outro`, '{}')), 401, 'outro segredo');
  assert.equal(await revalidar('{}', cabecalhosAssinados(SEGREDO, '{}', Date.now() - 10 * 60 * 1000)), 401, 'expirada');
  assert.equal(await revalidar('{"a":1}', cabecalhosAssinados(SEGREDO, '{}')), 401, 'corpo trocado');
  const assinada = cabecalhosAssinados(SEGREDO, '{}');
  assert.equal(await revalidar('{}', assinada), 200, 'assinatura válida');
  assert.equal(await revalidar('{}', assinada), 401, 'a mesma assinatura não serve duas vezes');
  console.log('OK /api/revalidar: recusa GET, falta de assinatura, outro segredo, expirada, corpo trocado e reutilização');

  // 2. Artigo publicado e páginas aquecidas no cache.
  artigo = await db.article.create({ data: {
    slug, title: T0, excerpt: 'Resumo do teste de cache.', content: '<p>Texto do teste de cache das correções.</p>',
    category: '🤖Inteligência Artificial', emoji: '🤖', published: true, authorName: 'Douglas Marques',
  } });
  assert.equal(await revalidar(), 200);
  await conferir(T0, T1, 'depois da publicação');
  for (const caminho of PAGINAS) assert.equal((await obter(caminho)).cache, 'HIT', `${caminho} servido do cache`);
  console.log('OK artigo, home, categoria e notícias em cache (HIT) com o título original');

  // 3. Aplicação do lote pelo script: dry-run, hash, aplicação com backup e revalidação automática.
  const hashAntes = stateHash((await loadStates(db, { slug })).states.get(slug).state);
  const plano = join(dir, 'plano.json');
  await writeFile(plano, JSON.stringify({ formato: PLAN_FORMAT, lote: '99', entradas: [{
    slug, hashAntes, evidencias: 'Teste automatizado do cache.', fontes: ['https://example.com/fonte-do-teste'], alteracoes: { title: T1 },
  }] }));
  const seco = await cli(['--plan', plano]);
  const hashPlano = seco.stdout.match(/Hash do plano: ([0-9a-f]{64})/)?.[1];
  assert.ok(hashPlano, 'dry-run devolve o hash do plano');
  for (const caminho of PAGINAS) assert.ok((await obter(caminho)).texto.includes(T0), `dry-run não altera ${caminho}`);
  const backup = join(dir, 'backup.json');
  const aplicado = await cli(['--plan', plano, '--apply', '--plan-hash', hashPlano, '--backup', backup], { REVALIDACAO_SEGREDO: SEGREDO });
  assert.match(aplicado.stdout, /Aplicado: 1 artigo/);
  assert.match(aplicado.stdout, /Cache do site invalidado/);
  await conferir(T1, T0, 'depois da aplicação');
  console.log('OK aplicação pelo script invalida artigo, home, categoria, notícias, RSS e sitemap');

  // 4. Reversão pelo script.
  const revertido = await cli(['--rollback', backup], { REVALIDACAO_SEGREDO: SEGREDO });
  assert.match(revertido.stdout, /Cache do site invalidado/);
  await conferir(T0, T1, 'depois da reversão');
  console.log('OK reversão pelo script devolve o título original em todas as páginas');

  // 5. Falha de revalidação não esconde o problema: o script sai com código 3 e explica como repetir.
  const falha = await cli(['--revalidar'], { REVALIDACAO_SEGREDO: `${SEGREDO}-errado` }).catch((e) => e);
  assert.equal(falha.code, 1, '--revalidar com segredo errado falha');
  assert.match(falha.stderr, /HTTP 401/);
  assert.match((await cli(['--revalidar'], { REVALIDACAO_SEGREDO: SEGREDO })).stdout, /Cache do site invalidado/);
  console.log('OK --revalidar isolado funciona e falha de forma visível com segredo errado');

  // 6. Contador de visualizações.
  const contar = (cab = {}, corpo = JSON.stringify({ id: artigo.id })) => fetch(`${ORIGEM}/api/visualizacao`, {
    method: 'POST', body: corpo, headers: { Origin: ORIGEM, 'Content-Type': 'application/json', 'User-Agent': UA, ...cab },
  });
  const views = async () => (await db.article.findUnique({ where: { id: artigo.id } })).views;
  await obter(`/artigo/${slug}`); // reaquece depois do --revalidar acima
  const v0 = await views();
  const primeira = await contar();
  assert.equal(primeira.status, 200);
  assert.equal(primeira.headers.get('cache-control'), 'private, no-store');
  assert.equal((await primeira.json()).views, v0 + 1);
  assert.equal((await contar()).status, 202, 'repetição do mesmo visitante');
  assert.equal((await contar({ 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' })).status, 202, 'robô');
  assert.equal((await contar({ Origin: 'https://outro.exemplo' })).status, 403, 'outra origem');
  assert.equal((await contar({ 'Sec-Fetch-Site': 'cross-site' })).status, 403, 'pedido entre sites');
  assert.equal((await contar({ 'Content-Type': 'text/plain' })).status, 400, 'tipo de conteúdo');
  assert.equal((await contar({}, JSON.stringify({ id: 'x'.repeat(400) }))).status, 400, 'corpo grande');
  assert.equal(await views(), v0 + 1, 'só a primeira chamada gravou no banco');
  assert.equal((await obter(`/artigo/${slug}`)).cache, 'HIT', 'o artigo continua em cache');
  console.log('OK contador: conta uma vez, ignora repetição e robô sem gravar, recusa origem, tipo e corpo inválidos; artigo segue em cache');
} finally {
  if (artigo) {
    // A auditoria é somente inserção (gatilho no banco): o registro do teste fica no banco descartável.
    await db.article.delete({ where: { id: artigo.id } });
    await revalidar().catch(() => undefined);
  }
  await db.$disconnect();
  await rm(dir, { recursive: true, force: true });
}
