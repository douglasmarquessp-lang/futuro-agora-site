import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { assessArticle, extractiveSummary, rowToArticle, splitSentences } from '../scripts/editorial-audit/report-lib.mjs'

const base = {
  slug: 'exemplo', title: 'Título informativo', titleLength: 18, excerptLength: 150, metaLength: 140,
  imageHost: '/media', imageAmp: false, externalLinks: 3, citesCc0: false, aiImageNote: false,
  publishedAt: '2026-12-01', hasCms: true,
}
const levels = (report) => report.findings.map((finding) => finding.level)
const texts = (report) => report.findings.map((finding) => finding.text).join('\n')

test('artigo completo só recebe o lembrete de dimensões da capa própria', () => {
  const report = assessArticle(base)
  assert.deepEqual(levels(report), ['P3'])
  assert.equal(report.priority, 'P3')
})

test('resumo vazio, ausência de fontes e de descrição são P1', () => {
  const report = assessArticle({ ...base, excerptLength: 0, externalLinks: 0, metaLength: 0 })
  assert.equal(report.priority, 'P1')
  assert.equal(levels(report).filter((level) => level === 'P1').length, 3)
  assert.match(texts(report), /Resumo vazio/)
  assert.match(texts(report), /Nenhuma fonte externa/)
})

test('crédito CC0 do Unsplash, capa de terceiros e data desconhecida são apontados', () => {
  const report = assessArticle({ ...base, citesCc0: true, imageHost: 'images.unsplash.com', imageAmp: true, publishedAt: null, hasCms: false })
  const all = texts(report)
  assert.match(all, /Unsplash License/)
  assert.match(all, /800 px/)
  assert.match(all, /&amp;/)
  assert.match(all, /Data de publicação desconhecida/)
  assert.match(all, /texto alternativo/)
})

test('material promocional protegido é P1 e título sensacionalista é P2', () => {
  const report = assessArticle({ ...base, imageHost: 'media-rockstargames-com.akamaized.net', title: 'Alerta cósmico: algo aconteceu' })
  assert.equal(report.priority, 'P1')
  assert.match(texts(report), /direitos autorais/)
  assert.match(texts(report), /sensacionalista/)
})

test('notas externas entram ordenadas por prioridade', () => {
  const report = assessArticle(base, { notes: { exemplo: [['P2', 'nota editorial']] } })
  assert.deepEqual(levels(report), ['P2', 'P3'])
})

test('resumo extrativo usa frases inteiras sem acrescentar palavras', () => {
  assert.deepEqual(splitSentences('Corta 3.200 vagas. Vende US$ 1,6 bi.'), ['Corta 3.200 vagas.', 'Vende US$ 1,6 bi.'])
  assert.equal(extractiveSummary('Frase sem ponto'), 'Frase sem ponto.')
  assert.equal(extractiveSummary('Uma. Duas.', 6), 'Uma.')
  assert.equal(extractiveSummary('x'.repeat(400)), '')
  assert.equal(extractiveSummary(''), '')
})

test('retrato de produção tem os 69 artigos e gera relatório para todos', () => {
  const snapshot = JSON.parse(readFileSync(new URL('../docs/auditoria-seo/fase4-producao-editorial.json', import.meta.url), 'utf8'))
  const articles = snapshot.artigos.map(rowToArticle)
  assert.equal(articles.length, 69)
  assert.equal(new Set(articles.map((article) => article.slug)).size, 69)
  assert.equal(articles.filter((article) => article.excerptLength === 0).length, 6)
  for (const article of articles) assert.ok(assessArticle(article).findings.length > 0)
})
