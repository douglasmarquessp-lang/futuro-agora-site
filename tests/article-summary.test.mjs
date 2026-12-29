import assert from 'node:assert/strict';
import { test } from 'node:test';
import { articleDescription, articleSummary, contentParagraphs, truncateWords } from '../src/lib/article-summary.ts';

const html = '<h2>Título interno</h2><p>Curto.</p><p>A Oracle anunciou cortes em várias divisões, segundo comunicado enviado a investidores na segunda-feira &amp; repercutido pela imprensa.</p><p>Outro parágrafo.</p>';
const markdown = '# Título\n\n![capa](x.png)\n\n- item\n\nO **Xbox** confirmou cortes em [estúdios](https://exemplo.com) e a venda de quatro equipes, segundo a própria empresa em nota oficial.\n\nSegundo parágrafo.';

test('extrai parágrafos de HTML e Markdown sem títulos, listas e imagens', () => {
  assert.equal(contentParagraphs(html)[1], 'A Oracle anunciou cortes em várias divisões, segundo comunicado enviado a investidores na segunda-feira & repercutido pela imprensa.');
  assert.deepEqual(contentParagraphs(markdown)[0], 'O Xbox confirmou cortes em estúdios e a venda de quatro equipes, segundo a própria empresa em nota oficial.');
});

test('resumo de reserva usa somente texto do próprio autor, na ordem resumo → descrição SEO → primeiro parágrafo', () => {
  assert.deepEqual(articleSummary({ excerpt: '  Resumo   real ', metaDescription: 'SEO', content: html }), { text: 'Resumo real', source: 'resumo' });
  assert.deepEqual(articleSummary({ excerpt: '', metaDescription: 'Descrição escrita pelo autor.', content: html }), { text: 'Descrição escrita pelo autor.', source: 'descricao-seo' });
  const fromContent = articleSummary({ excerpt: ' ', metaDescription: null, content: html });
  assert.equal(fromContent.source, 'primeiro-paragrafo');
  assert.ok(fromContent.text.startsWith('A Oracle anunciou'));
  assert.deepEqual(articleSummary({ excerpt: '', metaDescription: '', content: '<p>Curto.</p>' }), { text: '', source: 'vazio' });
});

test('descrição prioriza o texto SEO e limita o trecho extraído a 160 caracteres', () => {
  assert.equal(articleDescription({ excerpt: 'Resumo', metaDescription: 'Meta do autor', content: html }), 'Meta do autor');
  assert.equal(articleDescription({ excerpt: 'Resumo', metaDescription: '', content: html }), 'Resumo');
  const long = articleDescription({ excerpt: '', metaDescription: '', content: `<p>${'palavra '.repeat(60)}</p>` });
  assert.ok(long.length <= 160 && long.endsWith('…'));
  assert.ok(!/\s…$/.test(long));
});

test('truncamento não corta palavras', () => {
  assert.equal(truncateWords('curto', 10), 'curto');
  assert.equal(truncateWords('uma frase com várias palavras longas', 20), 'uma frase com…');
});

test('capa repetida no texto é detectada com URL relativa, absoluta ou com &amp;', async () => {
  const { imageAppearsInContent } = await import('../src/lib/site-seo.ts');
  assert.equal(imageAppearsInContent('/media/abc', '<p><img src="/media/abc"></p>'), true);
  assert.equal(imageAppearsInContent('/media/abc', '<img src="https://www.futuroagora.tech/media/abc">'), true);
  assert.equal(imageAppearsInContent('https://images.unsplash.com/x?q=80&amp;w=800', '<img src="https://images.unsplash.com/x?q=80&amp;w=800">'), true);
  assert.equal(imageAppearsInContent('https://images.unsplash.com/x?q=80&w=800', '![capa](https://images.unsplash.com/x?q=80&w=800)'), true);
  assert.equal(imageAppearsInContent('https://i.postimg.cc/a.png', '<img src="https://i.postimg.cc/b.png">'), false);
  assert.equal(imageAppearsInContent(null, '<img src="/x">'), false);
  assert.equal(imageAppearsInContent('/x', ''), false);
});

test('contagens usam singular só para 1', async () => {
  const { formatShares, formatViews } = await import('../src/lib/contagem.ts');
  assert.deepEqual([0, 1, 2, 281].map(formatViews), ['0 visualizações', '1 visualização', '2 visualizações', '281 visualizações']);
  assert.deepEqual([1, 2].map(formatShares), ['1 compartilhamento', '2 compartilhamentos']);
});
