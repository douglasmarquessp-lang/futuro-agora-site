import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const INSTITUTIONAL = ['sobre-nos', 'contato', 'anuncie-aqui', 'politica-editorial', 'politica-de-correcoes',
  'politica-de-privacidade', 'politica-de-cookies', 'termos-de-uso', 'lgpd'];

test('ads.txt: registro válido do Google com o mesmo publisher do script de anúncios', () => {
  const lines = read('public/ads.txt').split('\n').map((line) => line.replace(/#.*/, '').trim()).filter(Boolean);
  assert.ok(lines.length >= 1);
  for (const line of lines) {
    assert.match(line, /^[a-z0-9.-]+\.[a-z]{2,}, [A-Za-z0-9-]+, (DIRECT|RESELLER)(, [a-f0-9]+)?$/, line);
  }
  const google = lines.find((line) => line.startsWith('google.com,'));
  assert.match(google, /^google\.com, pub-\d{16}, DIRECT, f08c47fec0942fa0$/);
  const publisher = google.split(', ')[1];
  assert.ok(read('src/components/editorial-ads.tsx').includes(`client=ca-${publisher}`), 'ads.txt e o script devem usar o mesmo publisher');
});

test('anúncios: só nas páginas editoriais; nunca no painel nem nas institucionais', () => {
  for (const page of [...INSTITUTIONAL, 'admin']) {
    const source = read(`src/app/${page}/page.tsx`);
    assert.doesNotMatch(source, /EditorialAds|adsbygoogle|googlesyndication/, page);
  }
  assert.doesNotMatch(read('src/app/layout.tsx'), /EditorialAds|adsbygoogle|googlesyndication/, 'o layout global não carrega anúncios');
  assert.equal(existsSync(new URL('../src/app/transparencia-ia/page.tsx', import.meta.url)), false);
});

test('institucionais: responsável identificado e sem alegações removidas', () => {
  const all = INSTITUTIONAL.map((page) => read(`src/app/${page}/page.tsx`)).join('\n');
  for (const page of ['sobre-nos', 'politica-de-privacidade', 'termos-de-uso', 'lgpd']) {
    assert.match(read(`src/app/${page}/page.tsx`), /Douglas Marques<?\/?(strong>)?,? pessoa física/, page);
  }
  for (const claim of [/24 horas/, /100% acess/, /audiência mais qualificada/, /parceir[oa] (oficial )?do Google/i, /certificad/i,
    /aprovad[oa] pelo Google/i, /transparencia-ia/, /może/, /CPF/]) {
    assert.doesNotMatch(all, claim, String(claim));
  }
  const privacy = read('src/app/politica-de-privacidade/page.tsx');
  assert.match(privacy, /Fornecedores terceiros, incluindo o Google, usam cookies/);
  assert.match(privacy, /aboutads\.info/);
  assert.match(privacy, /myadcenter\.google\.com/);
});
