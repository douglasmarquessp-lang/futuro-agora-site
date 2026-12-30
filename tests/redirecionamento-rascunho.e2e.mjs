// Endereço antigo que ainda pertence a um rascunho, com linha em ArticleSlugRedirect para outra matéria publicada.
// Uso (banco descartável, servidor iniciado com o mesmo REVALIDACAO_SEGREDO):
//   DATABASE_URL=... SEO_SEED_CONFIRM=banco-descartavel REDIR_ORIGEM=http://127.0.0.1:3311 REVALIDACAO_SEGREDO=... \
//   node tests/redirecionamento-rascunho.e2e.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import { cabecalhosAssinados } from '../src/lib/revalidacao-assinatura.ts';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);
const ORIGEM = process.env.REDIR_ORIGEM ?? 'http://127.0.0.1:3311';
const SEGREDO = process.env.REVALIDACAO_SEGREDO ?? '';
assert.ok(SEGREDO.length >= 32, 'REVALIDACAO_SEGREDO (o mesmo do servidor) é obrigatório');
const db = new PrismaClient();
const id = randomUUID().slice(0, 8);
const [antigo, destino] = [`rascunho-${id}`, `destino-${id}`];
const base = { excerpt: 'Teste.', content: '<p>Texto de teste.</p>', category: '🤖Inteligência Artificial', emoji: '🧪', authorName: 'Douglas Marques' };
const abrir = (slug) => fetch(`${ORIGEM}/artigo/${slug}`, { redirect: 'manual' });
const revalidar = async () => assert.equal((await fetch(`${ORIGEM}/api/revalidar`, { method: 'POST', body: '{}',
  headers: { 'Content-Type': 'application/json', ...cabecalhosAssinados(SEGREDO, '{}') } })).status, 200);
const redireciona = async (quando) => {
  const r = await abrir(antigo);
  assert.ok([301, 308].includes(r.status), `${quando}: respondeu ${r.status}`);
  assert.equal(new URL(r.headers.get('location'), ORIGEM).pathname, `/artigo/${destino}`, quando);
};
try {
  const rascunho = await db.article.create({ data: { ...base, slug: antigo, title: `Rascunho ${id}`, published: false } });
  const alvo = await db.article.create({ data: { ...base, slug: destino, title: `Destino ${id}`, published: true } });
  await revalidar();
  assert.equal((await abrir(antigo)).status, 404, 'rascunho sem redirecionamento responde 404');

  await db.articleSlugRedirect.create({ data: { slug: antigo, articleId: alvo.id } });
  await revalidar();
  await redireciona('primeiro acesso');
  await redireciona('acesso em cache');
  assert.equal((await abrir(destino)).status, 200, 'destino abre direto, sem laço');
  const mapa = await (await fetch(`${ORIGEM}/sitemap.xml`)).text();
  assert.ok(mapa.includes(destino) && !mapa.includes(antigo), 'só o destino no sitemap');
  assert.equal((await db.article.findUnique({ where: { id: rascunho.id } })).published, false, 'rascunho preservado');

  await db.article.update({ where: { id: alvo.id }, data: { published: false } });
  await revalidar();
  assert.equal((await abrir(antigo)).status, 404, 'destino fora do ar: 404, nunca a página inicial');
  await db.article.update({ where: { id: alvo.id }, data: { published: true } });
  await db.articleSlugRedirect.delete({ where: { slug: antigo } });
  await revalidar();
  assert.equal((await abrir(antigo)).status, 404, 'desfazer volta ao 404');
  console.log('Redirecionamento a partir de rascunho: aprovado.');
} finally {
  await db.article.deleteMany({ where: { slug: { in: [antigo, destino] } } });
  await db.$disconnect();
}
