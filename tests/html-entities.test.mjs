import assert from 'node:assert/strict';
import { test } from 'node:test';
import { codePointToText, decodeHtmlEntities, REPLACEMENT_CHARACTER as R, toWellFormed } from '../src/lib/html-entities.ts';
import { articleDescription, articleSummary, contentParagraphs } from '../src/lib/article-summary.ts';
import { decodeEntities, parseAttributes, parseHtml, parseRssItems } from './seo-audit-lib.mjs';

const isWellFormed = (text) => !/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(text);

test('entidades numéricas fora do Unicode viram U+FFFD em vez de lançar RangeError', () => {
  for (const entity of ['&#99999999;', '&#x110000;', '&#xFFFFFFFF;', '&#1114112;', '&#0;', '&#x0;',
    '&#9999999999999999;', '&#xFFFFFFFFFFFFFFFF;']) {
    assert.doesNotThrow(() => decodeHtmlEntities(entity), entity);
    assert.equal(decodeHtmlEntities(entity), R, entity);
  }
});

test('surrogates por entidade ou já presentes no texto nunca geram Unicode inválido', () => {
  for (const entity of ['&#xD800;', '&#xDFFF;', '&#55296;', '&#57343;']) assert.equal(decodeHtmlEntities(entity), R, entity);
  assert.equal(toWellFormed('a\uD800b\uDC00c'), `a${R}b${R}c`);
  assert.equal(toWellFormed('emoji 😀 preservado'), 'emoji 😀 preservado');
  const summary = articleSummary({ excerpt: 'Texto \uD83D com surrogate solto &#xD83D;&#xDE00;' });
  assert.ok(isWellFormed(summary.text));
  assert.doesNotThrow(() => JSON.parse(JSON.stringify({ description: summary.text })));
});

test('entidades válidas, Windows-1252 e nomeadas comuns são decodificadas', () => {
  assert.equal(decodeHtmlEntities('&#x1F600;&#128512;&#233;&#xE9;'), '😀😀éé');
  assert.equal(decodeHtmlEntities('&#150;&#151;&#133;&#128;'), '–—…€');
  assert.equal(decodeHtmlEntities('&amp;&AMP;&lt;&gt;&quot;&apos;&ndash;&mdash;&hellip;'), '&&<>"\'–—…');
  assert.equal(codePointToText(0x41), 'A');
  assert.equal(codePointToText(Number.NaN), R);
});

test('entidades incompletas, desconhecidas ou malformadas ficam como estão', () => {
  for (const text of ['&#38', '&#x26', '&amp', '&#;', '&#x;', '&#xZZ;', '&;', '&bogus;', '& amp;', '&&#', 'AT&T', 'R&D;x']) {
    assert.doesNotThrow(() => decodeHtmlEntities(text), text);
  }
  assert.equal(decodeHtmlEntities('&#38 e &amp sem ponto e vírgula'), '&#38 e &amp sem ponto e vírgula');
  assert.equal(decodeHtmlEntities('&bogus; &#xZZ; &#;'), '&bogus; &#xZZ; &#;');
  assert.equal(decodeHtmlEntities('AT&T e P&D'), 'AT&T e P&D');
});

test('o verificador de SEO usa a mesma decodificação segura', () => {
  assert.equal(decodeEntities('&#99999999;'), R);
  assert.equal(parseAttributes('content="a&#xD800;b &#150; c" data-x=&#1114112;').content, `a${R}b – c`);
  assert.doesNotThrow(() => parseHtml('<html><head><title>T &#99999999;</title><meta name="description" content="&#x110000;"></head><body></body></html>'));
  assert.doesNotThrow(() => parseRssItems('<rss><channel><item><title>&#99999999;</title><link>https://x/a</link></item></channel></rss>'));
});

test('HTML malformado não quebra o resumo nem a descrição', () => {
  const samples = [
    '<p>Parágrafo sem fechamento com conteúdo suficiente para ser usado como resumo da matéria &#99999999;',
    '<p>Abre <b>negrito <i>sem fechar</p><p>Segundo parágrafo longo o bastante para virar resumo, com entidade &#xD800; inválida.</p>',
    '<p><p><p></p></p>',
    '<p class="x" <<>>Texto com sinais soltos < > & e atributos quebrados suficientes para passar de sessenta caracteres.</p>',
    '<<<>>>&&&;;;',
    '<p>' + '&#'.repeat(5000) + '</p>',
    '',
  ];
  for (const content of samples) {
    assert.doesNotThrow(() => contentParagraphs(content), content.slice(0, 30));
    const summary = articleSummary({ excerpt: '', metaDescription: '', content });
    assert.ok(isWellFormed(summary.text), content.slice(0, 30));
    assert.doesNotThrow(() => articleDescription({ excerpt: '', metaDescription: '', content }));
  }
  assert.match(articleSummary({ content: samples[1] }).text, /^Segundo parágrafo longo .* entidade \uFFFD inválida\.$/);
  assert.doesNotThrow(() => articleSummary({ excerpt: '&#99999999;', metaDescription: '&#x110000;' }));
});
