// Dimensões e forma das capas. Sem dependências de servidor: usado também por componentes de cliente.
export type Dimensoes = { width: number; height: number };
export type Forma = 'vertical' | 'quadrada' | 'horizontal';

// Vertical abaixo de 0,9 (largura/altura), horizontal acima de 1,2; entre os dois, quadrada.
export function formaDe(width: number, height: number): Forma | undefined {
  if (!(width > 0 && height > 0)) return undefined;
  const razao = width / height;
  return razao < 0.9 ? 'vertical' : razao <= 1.2 ? 'quadrada' : 'horizontal';
}

// Lê largura e altura do cabeçalho de um WebP (VP8 com perdas, VP8L sem perdas e VP8X estendido).
// As imagens enviadas pelo painel são sempre convertidas para WebP; bastam os primeiros 30 bytes.
export function dimensoesWebp(bytes: Uint8Array): Dimensoes | null {
  if (bytes.length < 30) return null;
  const texto = (inicio: number, fim: number) => String.fromCharCode(...bytes.subarray(inicio, fim));
  if (texto(0, 4) !== 'RIFF' || texto(8, 12) !== 'WEBP') return null;
  const bloco = texto(12, 16);
  let width = 0;
  let height = 0;
  if (bloco === 'VP8X') {
    width = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
    height = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
  } else if (bloco === 'VP8L') {
    if (bytes[20] !== 0x2f) return null;
    const b = bytes.subarray(21, 25);
    width = 1 + (((b[1] & 0x3f) << 8) | b[0]);
    height = 1 + (((b[3] & 0x0f) << 10) | (b[2] << 2) | ((b[1] & 0xc0) >> 6));
  } else if (bloco === 'VP8 ') {
    if (bytes[23] !== 0x9d || bytes[24] !== 0x01 || bytes[25] !== 0x2a) return null;
    width = (bytes[26] | (bytes[27] << 8)) & 0x3fff;
    height = (bytes[28] | (bytes[29] << 8)) & 0x3fff;
  } else {
    return null;
  }
  return width > 0 && height > 0 ? { width, height } : null;
}

// Identificador de uma imagem do próprio site (/media/<sha256>), com ou sem domínio.
export function idDaMidia(url?: string | null) {
  return url?.match(/(?:^|^https?:\/\/[^/]+)\/media\/([a-f0-9]{64})(?:[?#].*)?$/)?.[1];
}
