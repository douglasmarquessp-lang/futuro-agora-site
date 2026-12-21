import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  classifyCover, detectOrigin, markDuplicates, requestedWidth, rowsFromSnapshot,
} from '../scripts/editorial-audit/image-inventory-lib.mjs';
import { correctionPriority, countStatuses, relatedArticles } from '../scripts/editorial-audit/fase5-report.mjs';

const row = (imageUrl, extra = {}) => ({
  slug: 'teste', imageUrl, creditoNoCorpo: null, imagensNoCorpo: 0, cmsAlt: null, cmsCredito: null, cmsLegenda: null, ...extra,
});

test('detecta a origem a partir da URL sem presumir autor', () => {
  assert.equal(detectOrigin('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800').origem, 'unsplash');
  assert.equal(detectOrigin('https://i.postimg.cc/x/amanz-mz-NVf-DZMUPA-unsplash.jpg').origem, 'unsplash-rehospedada');
  assert.equal(detectOrigin('https://i.postimg.cc/x/pexels-media-21954329.jpg').origem, 'pexels-rehospedada');
  assert.match(detectOrigin('https://i.postimg.cc/x/pexels-media-21954329.jpg').detalhe, /21954329/);
  assert.equal(detectOrigin('https://i.postimg.cc/x/file-00000000fbcc71f588e96cbbb870c990.png').origem, 'ia-provavel');
  assert.equal(detectOrigin('https://i.postimg.cc/x/PIA22355.jpg').origem, 'nasa-rehospedada');
  assert.equal(detectOrigin('https://i.postimg.cc/x/1781865522480.png').origem, 'desconhecida');
  assert.equal(detectOrigin('/media/abc').origem, 'upload-proprio');
  assert.equal(detectOrigin('https://cdn.eso.org/images/screen/eso2612a.jpg').origem, 'eso');
  assert.equal(detectOrigin('https://www.nasa.gov/wp-content/uploads/a.jpg').origem, 'nasa');
  assert.equal(detectOrigin('https://assets.science.nasa.gov/a.jpg').origem, 'nasa');
});

test('largura solicitada na URL, medida conhecida e ausência de informação', () => {
  assert.deepEqual(requestedWidth('https://images.unsplash.com/photo-1?q=80&amp;w=800'), { largura: 800, medida: false });
  assert.deepEqual(requestedWidth('https://storage.googleapis.com/gweb-uniblog-publish-prod/images/gemini-3-7-flash.width-1300.png'), { largura: 1300, medida: true });
  assert.deepEqual(requestedWidth('https://i.postimg.cc/x/a.jpg'), { largura: null, medida: false });
});

test('créditos: CC0 incorreto, hospedagem citada, divergência e ausência', () => {
  const unsplash = classifyCover(row('https://images.unsplash.com/photo-1?w=800', { creditoNoCorpo: 'Unsplash / CC0' }));
  assert.ok(unsplash.problemas.includes('credito-cc0-incorreto'));
  assert.ok(unsplash.problemas.includes('largura-abaixo-de-1200'));
  assert.equal(unsplash.acao, 'manter-e-corrigir');

  const wrongOrg = classifyCover(row('https://images.unsplash.com/photo-2?w=1600', { creditoNoCorpo: 'divulgação/Apple / Postimages' }));
  assert.ok(wrongOrg.problemas.includes('credito-diverge-da-capa'));
  assert.ok(wrongOrg.problemas.includes('credito-cita-hospedagem'));

  const lro = classifyCover(row('https://assets.science.nasa.gov/content/dam/science/missions/lro/x.gif', { creditoNoCorpo: 'NASA/JPL-Caltech' }));
  assert.ok(lro.problemas.includes('credito-diverge-da-capa'));

  const none = classifyCover(row('https://www.nasa.gov/wp-content/uploads/a.jpg'));
  assert.ok(none.problemas.includes('sem-credito'));
});

test('ação: substituir quando a licença não é comprovada; manter capa própria com crédito', () => {
  const ai = classifyCover(row('https://i.postimg.cc/x/file-000000007abc720e8975a7ef0f2d819c.png'));
  assert.equal(ai.statusLicenca, 'nao-comprovada');
  assert.equal(ai.acao, 'substituir');
  assert.ok(ai.problemas.includes('sem-aviso-de-ia'));

  const rehosted = classifyCover(row('https://i.postimg.cc/x/PIA22355.jpg', { creditoNoCorpo: 'NASA / PIA22355 / Postimages' }));
  assert.equal(rehosted.acao, 'substituir-pela-origem');

  const own = classifyCover(row('/media/abc', { cmsAlt: 'Descrição', cmsCredito: 'Roque de Sá/Agência Senado — CC BY 2.0' }));
  assert.equal(own.acao, 'manter');
  assert.deepEqual(own.problemas, []);
});

test('capas repetidas são marcadas nos dois artigos', () => {
  const items = markDuplicates([
    classifyCover(row('https://images.unsplash.com/photo-9?q=80&w=800', { slug: 'a', creditoNoCorpo: 'Foto: X/Unsplash' })),
    classifyCover(row('https://images.unsplash.com/photo-9?q=80&amp;w=800', { slug: 'b', creditoNoCorpo: 'Foto: X/Unsplash' })),
    classifyCover(row('https://images.unsplash.com/photo-10?w=1600', { slug: 'c', creditoNoCorpo: 'Foto: X/Unsplash', cmsAlt: 'alt' })),
  ]);
  assert.deepEqual(items[0].repetidaEm, ['b']);
  assert.deepEqual(items[1].repetidaEm, ['a']);
  assert.equal(items[2].repetidaEm, undefined);
});

test('instantâneo de produção: 69 capas classificadas, propostas e links para todos os artigos', () => {
  const snapshot = JSON.parse(readFileSync('docs/auditoria-seo/fase5-imagens-producao.json', 'utf8'));
  const items = rowsFromSnapshot(snapshot).map(classifyCover);
  assert.equal(items.length, 69);
  for (const item of items) assert.ok(item.acao && item.licenca, item.slug);

  const proposals = JSON.parse(readFileSync('docs/auditoria-seo/fase5-imagens-propostas.json', 'utf8')).propostas;
  const groups = JSON.parse(readFileSync('docs/auditoria-seo/fase5-links-internos.json', 'utf8')).grupos;
  const slugs = new Set(items.map((i) => i.slug));
  assert.deepEqual(new Set(proposals.map((p) => p.slug)), slugs);
  for (const p of proposals) {
    assert.match(p.fonteSugerida, /^https:\/\//, p.slug);
    assert.ok(p.alt.length >= 20 && p.alt.length <= 160, `${p.slug}: alt com tamanho inadequado`);
    assert.ok(!/^(imagem|foto) de /i.test(p.alt), `${p.slug}: alt redundante`);
    assert.ok(p.legenda && p.credito, p.slug);
    assert.ok(!/postimages|cc0/i.test(p.credito), `${p.slug}: crédito proposto não pode citar hospedagem ou CC0`);
  }
  for (const group of groups) for (const slug of group.artigos) assert.ok(slugs.has(slug), `slug inexistente em links: ${slug}`);
  for (const slug of slugs) assert.ok(relatedArticles(slug, groups).length > 0, `${slug} sem links internos`);
});

test('prioridade de correção e contagem por status', () => {
  const claims = [{ status: 'confirmada' }, { status: 'nao-verificavel' }];
  assert.deepEqual(countStatuses(claims), { confirmada: 1, incorreta: 0, desatualizada: 0, 'nao-verificavel': 1 });
  assert.equal(correctionPriority(claims), 'P3');
  assert.equal(correctionPriority([...claims, { status: 'desatualizada' }]), 'P2');
  assert.equal(correctionPriority([...claims, { status: 'incorreta' }]), 'P1');
  assert.equal(correctionPriority([{ status: 'confirmada' }]), null);
});
