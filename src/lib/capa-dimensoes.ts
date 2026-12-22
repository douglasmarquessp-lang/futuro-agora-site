import { unstable_cache } from 'next/cache';
import { db } from './db';
import { dimensoesWebp, idDaMidia, type Dimensoes } from './imagem-forma';

// Dimensões de uma capa enviada pelo painel, lidas do cabeçalho do WebP no banco (32 bytes por imagem).
// O id é o sha256 dos bytes, então o resultado nunca muda e fica em cache sem prazo.
// Capas externas (URL de outro site) não são baixadas no servidor: a página usa uma moldura padrão.
const lerCabecalho = unstable_cache(async (id: string): Promise<Dimensoes | null> => {
  const [linha] = await db.$queryRaw<{ cabecalho: Uint8Array }[]>`
    SELECT substring("bytes" FROM 1 FOR 32) AS cabecalho FROM "ArticleMedia" WHERE "id" = ${id}
  `;
  const dimensoes = linha ? dimensoesWebp(new Uint8Array(linha.cabecalho)) : null;
  // Imagem ausente ou ilegível não entra no cache: se for enviada depois, as dimensões aparecem.
  if (!dimensoes) throw new Error('dimensões indisponíveis');
  return dimensoes;
}, ['dimensoes-midia-v1'], { revalidate: false });

export async function dimensoesDaCapa(url?: string | null): Promise<Dimensoes | null> {
  const id = idDaMidia(url);
  if (!id) return null;
  try {
    return await lerCabecalho(id);
  } catch {
    return null; // sem dimensões a página continua com a moldura padrão
  }
}
