import assert from 'node:assert/strict';
import { test } from 'node:test';
import { articleId, readArticleForm } from '../src/lib/admin-article-form.ts';
import { DEVICE_SECONDS, matchesPassword, SESSION_SECONDS, sessionToken, verifySessionToken } from '../src/lib/admin-token.ts';
import { sanitizeArticleHtml } from '../src/lib/article-html.ts';
import { serializeJsonLd } from '../src/lib/json-ld.ts';

test('valida assinatura e expiração da sessão', () => {
  const id = '1c20a4d4-09ca-4ba7-9cdb-858490235030';
  const now = 1_800_000_000_000;
  const expiry = now + SESSION_SECONDS * 1000;
  const key = 'chave-de-teste';
  const token = sessionToken(id, expiry, key);

  assert.deepEqual(verifySessionToken(token, key, now), { id, expires: expiry });
  assert.equal(verifySessionToken(token, key, expiry), null);
  assert.equal(verifySessionToken(token.replace(String(expiry), String(expiry - 1)), key, now), null);
  assert.equal(verifySessionToken(token, 'outra-chave', now), null);
  assert.equal(verifySessionToken('senha-antiga', key, now), null);
  assert.equal(matchesPassword('senha com acento á', 'senha com acento á'), true);
  assert.equal(matchesPassword('senha com acento a', 'senha com acento á'), false);
});

test('o cookie do aparelho não vale como sessão, expira e depende da chave', () => {
  const [now, id] = [1_800_000_000_000, '123e4567-e89b-42d3-a456-426614174000'];
  const expires = now + DEVICE_SECONDS * 1000;
  const token = sessionToken(id, expires, 'chave-aparelho');
  assert.deepEqual(verifySessionToken(token, 'chave-aparelho', now, DEVICE_SECONDS), { id, expires });
  assert.equal(verifySessionToken(token, 'chave-aparelho', now), null);
  assert.equal(verifySessionToken(token, 'chave-sessao', now, DEVICE_SECONDS), null);
  assert.equal(verifySessionToken(token, 'chave-aparelho', expires, DEVICE_SECONDS), null);
});

test('preserva a marcação editorial e remove HTML e URLs ativos', () => {
  const html = sanitizeArticleHtml(
    '<figure><img src="/capa.png" alt="Céu"><figcaption style="font-size: 0.8rem; color: var(--muted);">Legenda</figcaption></figure>' +
    '<table><tr><td colspan="2">Dados</td></tr></table><p><strong>Negrito</strong></p>' +
    '<a href="https://example.com" target="_blank">Fonte</a>' +
    '<iframe src="https://www.youtube-nocookie.com/embed/video" allowfullscreen></iframe>' +
    '<iframe src="https://example.com/"></iframe><script>remover()</script>' +
    '<img src="javascript:void(0)" onerror="remover()" style="background-image:url(https://example.com/)">' +
    '<a href="jav&#x61;script:void(0)">Inválido</a>',
  );

  assert.match(html, /<figcaption style="font-size:0\.8rem;color:var\(--muted\)">Legenda/);
  assert.match(html, /<td colspan="2">Dados/);
  assert.match(html, /<strong>Negrito<\/strong>/);
  assert.match(html, /href="https:\/\/example\.com" target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /src="https:\/\/www\.youtube-nocookie\.com\/embed\/video"/);
  assert.doesNotMatch(html, /<script|remover\(|onerror|javascript:|background-image|<iframe src="https:\/\/example\.com/);
});

test('o JSON-LD preserva os valores sem formar delimitadores do HTML', () => {
  const data = { headline: '</script><p>Título</p>', author: { name: 'João' } };
  const json = serializeJsonLd(data);
  assert.ok(!json.includes('<'));
  assert.deepEqual(JSON.parse(json), data);
});

function articleForm() {
  const form = new FormData();
  for (const [name, value] of Object.entries({
    id: '', title: 'Título', slug: 'ciência-e-espaço', excerpt: 'Resumo',
    content: ' <p>Conteúdo</p> ', category: '🌌Ciência e Espaço', emoji: '⚡', readTime: '3 min',
    imageUrl: '/capa.jpg', published: 'on', isTrending: 'on',
  })) form.set(name, value);
  return form;
}

test('valida dados de publicação, rascunho e slug legado', () => {
  const form = articleForm();
  assert.equal(articleId(form), '');
  assert.equal(readArticleForm(form)?.content, ' <p>Conteúdo</p> ');
  assert.equal(readArticleForm(form)?.published, true);
  assert.equal(readArticleForm(form)?.isTrending, true);
  form.delete('published');
  assert.equal(readArticleForm(form)?.published, false);
  form.set('slug', 'slug legado');
  assert.equal(readArticleForm(form), null);
  assert.equal(readArticleForm(form, 'slug legado')?.slug, 'slug legado');
});

test('rejeita campos inválidos e ambíguos', () => {
  const form = articleForm();
  form.set('imageUrl', 'javascript:void(0)');
  assert.equal(readArticleForm(form), null);
  form.set('imageUrl', '//example.com/capa.png');
  assert.equal(readArticleForm(form), null);
  form.set('imageUrl', '');
  form.append('title', 'Outro título');
  assert.equal(readArticleForm(form), null);
  form.append('id', 'outro');
  assert.equal(articleId(form), null);
  form.set('title', new Blob(['arquivo']));
  assert.equal(readArticleForm(form), null);
});

test('padroniza categorias novas e preserva a grafia de matérias existentes', () => {
  const form = articleForm();
  assert.equal(readArticleForm(form)?.category, '🌌Ciência e Espaço');
  form.set('category', 'Categoria livre');
  assert.equal(readArticleForm(form), null);
  form.set('category', '💻Tecnologia ');
  assert.equal(readArticleForm(form), null);
  assert.equal(readArticleForm(form, 'ciência-e-espaço', '💻Tecnologia ')?.category, '💻Tecnologia ');
  assert.equal(readArticleForm(form, 'ciência-e-espaço', '💻Tecnologia'), null);
  form.set('category', '💻Tecnologia');
  assert.equal(readArticleForm(form, 'ciência-e-espaço', '💻Tecnologia ')?.category, '💻Tecnologia');
});
