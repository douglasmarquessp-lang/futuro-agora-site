import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { dimensoesWebp, formaDe, idDaMidia } from '../src/lib/imagem-forma.ts';
import { imagemNaPagina, socialImage } from '../src/lib/site-seo.ts';

const ID = 'a'.repeat(64);
const gerar = (width, height, alpha) => sharp({ create: { width, height, channels: alpha ? 4 : 3, background: alpha ? { r: 1, g: 2, b: 3, alpha: 0.5 } : '#123456' } });

test('dimensões lidas do cabeçalho WebP: com perdas, sem perdas e estendido (transparência), como gravado pelo painel', async () => {
  for (const [w, h] of [[1210, 1920], [1920, 1080], [800, 800], [1, 1], [1920, 1919]]) {
    assert.deepEqual(dimensoesWebp(await gerar(w, h).webp({ quality: 82 }).toBuffer()), { width: w, height: h }, `VP8 ${w}x${h}`);
    assert.deepEqual(dimensoesWebp(await gerar(w, h).webp({ lossless: true }).toBuffer()), { width: w, height: h }, `VP8L ${w}x${h}`);
    assert.deepEqual(dimensoesWebp(await gerar(w, h, true).webp({ quality: 82 }).toBuffer()), { width: w, height: h }, `VP8X ${w}x${h}`);
  }
  // Só os 32 primeiros bytes, como na consulta ao banco.
  const cheio = await gerar(1210, 1920).webp({ quality: 82 }).toBuffer();
  assert.deepEqual(dimensoesWebp(cheio.subarray(0, 32)), { width: 1210, height: 1920 });
  assert.equal(dimensoesWebp(await gerar(10, 10).png().toBuffer()), null, 'PNG não é WebP');
  assert.equal(dimensoesWebp(new Uint8Array(10)), null);
});

test('forma da imagem: vertical, quadrada e horizontal', () => {
  assert.equal(formaDe(1210, 1920), 'vertical');
  assert.equal(formaDe(800, 800), 'quadrada');
  assert.equal(formaDe(1296, 1080), 'quadrada', 'limite de 1,2');
  assert.equal(formaDe(1297, 1080), 'horizontal');
  assert.equal(formaDe(899, 1000), 'vertical');
  assert.equal(formaDe(1920, 1080), 'horizontal');
  assert.equal(formaDe(0, 10), undefined);
});

test('capa na página é relativa para imagens do site; metadados continuam absolutos no domínio oficial', () => {
  assert.equal(imagemNaPagina(`/media/${ID}`), `/media/${ID}`);
  assert.equal(imagemNaPagina(`https://www.futuroagora.tech/media/${ID}`), `/media/${ID}`);
  assert.equal(socialImage(`/media/${ID}`), `https://www.futuroagora.tech/media/${ID}`);
  assert.equal(imagemNaPagina('https://upload.wikimedia.org/a.jpg?x=1&amp;y=2'), 'https://upload.wikimedia.org/a.jpg?x=1&y=2');
  assert.equal(imagemNaPagina('javascript:alert(1)'), undefined);
  assert.equal(imagemNaPagina('https://u:p@exemplo.com/a.jpg'), undefined);
  assert.equal(imagemNaPagina(''), undefined);
  assert.equal(idDaMidia(`/media/${ID}`), ID);
  assert.equal(idDaMidia(`https://www.futuroagora.tech/media/${ID}`), ID);
  assert.equal(idDaMidia('https://exemplo.com/foto.jpg'), undefined);
  assert.equal(idDaMidia(`/media/${ID}/extra`), undefined);
});
