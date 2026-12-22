import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDITORIAL_CHECKLIST, EMPTY_REVIEW, draftFromForm, editorialWarnings, externalLinks, markSponsoredLinks, publicationBlock,
  publicSources, readAcknowledgedWarnings, readEditorialReviewForm, reviewIsEmpty, sourceLabel, sponsorshipProblem,
} from '../src/lib/editorial-checklist.ts';

const allChecked = EDITORIAL_CHECKLIST.map(([id]) => id);

function form(entries) {
  const data = new FormData();
  for (const [key, value] of entries) data.append(key, value);
  return data;
}

test('formulário de revisão: campos vazios geram revisão vazia', () => {
  const review = readEditorialReviewForm(form([]));
  assert.deepEqual(review, EMPTY_REVIEW);
  assert.equal(reviewIsEmpty(review), true);
});

test('formulário de revisão: fontes, imagem, patrocínio e checklist válidos', () => {
  const review = readEditorialReviewForm(form([
    ['reviewSources', 'https://www.nasa.gov/a\n https://www.nasa.gov/a \nhttps://arxiv.org/abs/2409.03680'],
    ['reviewEvidence', ' Data no comunicado. '],
    ['reviewImageAuthor', 'NASA/JPL-Caltech'],
    ['reviewImageLicense', 'Domínio público (NASA)'],
    ['reviewImageSourceUrl', 'https://photojournal.jpl.nasa.gov/catalog/PIA22355'],
    ['reviewImageAi', 'on'],
    ['reviewSponsored', 'on'],
    ['reviewSponsorName', 'Empresa X'],
    ['reviewChecklist', 'fontes'], ['reviewChecklist', 'datas'], ['reviewChecklist', 'fontes'],
  ]));
  assert.deepEqual(review.sources, ['https://www.nasa.gov/a', 'https://arxiv.org/abs/2409.03680']);
  assert.equal(review.evidenceNotes, 'Data no comunicado.');
  assert.equal(review.imageAiGenerated, true);
  assert.equal(review.sponsorName, 'Empresa X');
  assert.deepEqual(review.checklist, ['fontes', 'datas']);
});

test('formulário de revisão: rejeita URL inválida, item desconhecido e patrocínio sem patrocinador', () => {
  assert.equal(readEditorialReviewForm(form([['reviewSources', 'javascript:alert(1)']])), null);
  assert.equal(readEditorialReviewForm(form([['reviewSources', 'nao-e-url']])), null);
  assert.equal(readEditorialReviewForm(form([['reviewImageSourceUrl', 'ftp://x']])), null);
  assert.equal(readEditorialReviewForm(form([['reviewChecklist', 'inventado']])), null);
  assert.equal(readEditorialReviewForm(form([['reviewSponsored', 'on']])), null);
  assert.equal(readEditorialReviewForm(form([['reviewEvidence', 'a\0b']])), null);
  const many = Array.from({ length: 31 }, (_, i) => `https://exemplo.org/${i}`).join('\n');
  assert.equal(readEditorialReviewForm(form([['reviewSources', many]])), null);
  // Nome do patrocinador é descartado quando o conteúdo não é patrocinado.
  assert.equal(readEditorialReviewForm(form([['reviewSponsorName', 'X']])).sponsorName, null);
});

test('links externos ignoram o próprio site', () => {
  const html = '<a href="https://futuroagora.tech/artigo/x">i</a><a href="https://www.nasa.gov/">n</a><a href="/artigo/y">r</a>';
  assert.deepEqual(externalLinks(html), ['https://www.nasa.gov/']);
});

test('pendências: artigo completo não gera avisos', () => {
  const warnings = editorialWarnings({
    title: 'NASA prolonga a vida da Voyager 2 com manobra de economia de energia',
    seoTitle: '',
    metaDescription: 'Manobra desligou equipamentos e deve manter três instrumentos ativos por mais um ano.',
    excerpt: 'Resumo.',
    content: '<p>Na terça-feira, 4 de agosto, a <a href="https://www.jpl.nasa.gov/news/x">NASA</a> anunciou...</p>',
    imageUrl: 'https://assets.science.nasa.gov/voyager.jpg',
    imageAlt: 'Ilustração da sonda Voyager',
    credit: 'NASA/JPL-Caltech',
    review: { ...EMPTY_REVIEW, imageAuthor: 'NASA/JPL-Caltech', imageLicense: 'Domínio público (NASA)', imageSourceUrl: 'https://www.jpl.nasa.gov/', checklist: allChecked },
    referenceDate: '2026-08-16',
  });
  assert.deepEqual(warnings, []);
});

test('pendências: fontes, título, descrição, resumo, dia da semana, imagem e checklist', () => {
  const warnings = editorialWarnings({
    title: 'Corrida alucinante: o que poucos comentam sobre os sete novos modelos de inteligência artificial',
    metaDescription: '',
    excerpt: '',
    content: '<p>No domingo, 29 de junho, a empresa anunciou.</p>',
    imageUrl: 'https://i.postimg.cc/x/file-00000000fbcc71f588e96cbbb870c990.png',
    imageAlt: '',
    credit: 'Unsplash / CC0 / Postimages',
    review: EMPTY_REVIEW,
    referenceDate: '2026-07-04',
  }).join('\n');
  for (const expected of [
    /Nenhuma fonte com link/, /Título com \d+ caracteres/, /sensacionalista/, /Sem descrição SEO/, /Resumo vazio/,
    /Dia da semana incoerente: "domingo, 29 de junho" — 29\/06\/2026 é segunda/,
    /sem texto alternativo/, /Unsplash \/ CC0/, /Postimages/, /Licença da capa/, /Autor da capa/, /URL de origem/,
    /gerada por IA/, /Checklist incompleto/,
  ]) assert.match(warnings, expected);
});

test('rel="sponsored" em links externos de conteúdo patrocinado', () => {
  assert.equal(markSponsoredLinks('<a href="https://x.com/a">x</a>'), '<a href="https://x.com/a" rel="sponsored">x</a>');
  assert.equal(markSponsoredLinks('<a href="https://x.com" rel="noopener">x</a>'), '<a href="https://x.com" rel="noopener sponsored">x</a>');
  assert.equal(markSponsoredLinks('<a href="/artigo/y">y</a>'), '<a href="/artigo/y">y</a>');
  assert.equal(markSponsoredLinks("<a rel='sponsored' href='https://x.com'>x</a>"), "<a rel='sponsored' href='https://x.com'>x</a>");
});

const completeDraft = () => ({
  title: 'NASA prolonga a vida da Voyager 2',
  metaDescription: 'Descrição.',
  excerpt: 'Resumo.',
  content: '<p>Segundo a <a href="https://www.jpl.nasa.gov/news/x">NASA</a>, a sonda segue ativa.</p>',
  imageUrl: '',
  review: { ...EMPTY_REVIEW, checklist: allChecked },
  referenceDate: '2026-08-16',
});

test('patrocínio: conteúdo pago sem identificação é detectado; notícias comuns não', () => {
  const draft = completeDraft();
  assert.equal(sponsorshipProblem(draft), null);
  assert.equal(sponsorshipProblem({ ...draft, content: '<p>O evento foi patrocinado por uma empresa. Publicidade digital cresce.</p>' }), null);
  for (const marker of ['Publieditorial', 'publipost', 'Conteúdo patrocinado', 'parceria paga', '#publi']) {
    assert.match(sponsorshipProblem({ ...draft, content: `<p>${marker}: conheça o produto.</p>` }), /marque "Conteúdo patrocinado"/, marker);
  }
  const declared = { ...draft, content: '<p>Publieditorial</p>', review: { ...draft.review, sponsored: true, sponsorName: 'Empresa X' } };
  assert.equal(sponsorshipProblem(declared), null);
  assert.match(sponsorshipProblem({ ...declared, review: { ...declared.review, sponsorName: ' ' } }), /sem o nome do patrocinador/);
});

test('publicação: servidor exige confirmação de cada pendência e identificação de patrocínio', () => {
  const draft = completeDraft();
  const ok = { draft, publishing: true, acknowledged: new Set(), reviewAvailable: true };
  assert.equal(publicationBlock(ok), null);
  const pending = { ...draft, metaDescription: '' };
  assert.equal(publicationBlock({ ...ok, draft: pending }), 'pendencias');
  assert.equal(publicationBlock({ ...ok, draft: pending, acknowledged: new Set(['Outra pendência']) }), 'pendencias');
  assert.equal(publicationBlock({ ...ok, draft: pending, acknowledged: new Set(editorialWarnings(pending)) }), null);
  assert.equal(publicationBlock({ ...ok, draft: pending, publishing: false }), null, 'rascunho não é bloqueado');
  const paid = { ...draft, content: '<p>Publieditorial</p>' };
  assert.equal(publicationBlock({ ...ok, draft: paid, acknowledged: new Set(editorialWarnings(paid)) }), 'patrocinio', 'confirmar não libera patrocínio oculto');
  assert.equal(publicationBlock({ ...ok, draft: paid, reviewAvailable: false }), 'revisao-indisponivel');
});

test('pendências confirmadas: entrada malformada vale como nenhuma confirmação', () => {
  assert.deepEqual([...readAcknowledgedWarnings(JSON.stringify(['a', 'b']))], ['a', 'b']);
  for (const value of [null, '', '{', '{"a":1}', '[1,2]', 'x'.repeat(20_001)]) assert.equal(readAcknowledgedWarnings(value).size, 0);
});

test('rascunho do formulário: mesmo cálculo no navegador e no servidor', () => {
  const data = form([['title', 'Título'], ['content', '<p>Texto</p>'], ['excerpt', ''], ['reviewSources', 'https://example.org/a'], ['reviewChecklist', 'fontes']]);
  const draft = draftFromForm(data, '2026-08-16');
  assert.equal(draft.title, 'Título');
  assert.equal(draft.metaDescription, '');
  assert.deepEqual(draft.review.sources, ['https://example.org/a']);
  assert.deepEqual(editorialWarnings(draft), editorialWarnings(draftFromForm(data, '2026-08-16')));
  assert.deepEqual(draftFromForm(form([['reviewSources', 'invalida']])).review, EMPTY_REVIEW, 'revisão inválida não gera pendência espúria');
});

test('fontes públicas: só HTTP(S), sem repetição, com rótulo legível', () => {
  assert.deepEqual(publicSources(['https://a.org/x', 'javascript:alert(1)', 'https://a.org/x', 'ftp://b']), ['https://a.org/x']);
  assert.deepEqual(publicSources(null), []);
  assert.equal(sourceLabel('https://www.nasa.gov/missions/voyager/'), 'nasa.gov/missions/voyager');
  assert.equal(sourceLabel(`https://example.org/${'a'.repeat(80)}`), `example.org/${'a'.repeat(56)}…`);
});

test('nota de correção: vazia, inválida e normalizada', async () => {
  const { readCorrectionNote, correctionJsonLd } = await import('../src/lib/editorial-checklist.ts');
  assert.equal(readCorrectionNote(null), null);
  assert.equal(readCorrectionNote('   '), null);
  assert.equal(readCorrectionNote('curta'), false);
  assert.equal(readCorrectionNote('x'.repeat(2001)), false);
  assert.equal(readCorrectionNote('Correção: texto\r\ncorrigido.\0'), false);
  assert.equal(readCorrectionNote('  Correção: linha 1\r\nlinha 2  '), 'Correção: linha 1\nlinha 2');
  const date = new Date('2026-12-21T12:00:00.000Z');
  assert.deepEqual(correctionJsonLd([{ note: 'Correção: dado corrigido.', correctedAt: date }]),
    [{ '@type': 'CorrectionComment', text: 'Correção: dado corrigido.', datePublished: '2026-12-21T12:00:00.000Z' }]);
});
