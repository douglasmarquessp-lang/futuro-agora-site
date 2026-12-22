import { revalidateTag } from 'next/cache';
import { ARTICLE_LIST_TAG } from '../../../lib/article-list';
import { revalidarPaginasPublicas } from '../../../lib/revalidar-publico';
import { assinaturaValida, SEGREDO_MINIMO, VALIDADE_MS } from '../../../lib/revalidacao-assinatura';

// Revalidação remota do cache público, chamada pelo script de correções editoriais depois de aplicar ou reverter
// um lote (o script grava direto no banco e não passa pelo painel). Desligada sem REVALIDACAO_SEGREDO.
// Só invalida cache: não lê nem grava conteúdo e não devolve dados.
export const dynamic = 'force-dynamic';

const PRIVATE = { 'Cache-Control': 'private, no-store' };
const usadas = new Map<string, number>();

export async function POST(request: Request) {
  const segredo = process.env.REVALIDACAO_SEGREDO ?? '';
  if (segredo.length < SEGREDO_MINIMO) return new Response(null, { status: 404, headers: PRIVATE });
  const corpo = await request.text();
  const assinatura = request.headers.get('x-revalidacao-assinatura');
  const agora = Date.now();
  for (const [chave, ate] of usadas) if (ate < agora) usadas.delete(chave);
  if (corpo.length > 1024 || !assinaturaValida(segredo, request.headers.get('x-revalidacao-data'), assinatura, corpo, agora)
    || usadas.has(assinatura!)) {
    return Response.json({ error: 'Não autorizado.' }, { status: 401, headers: PRIVATE });
  }
  usadas.set(assinatura!, agora + VALIDADE_MS);
  revalidateTag(ARTICLE_LIST_TAG, { expire: 0 });
  revalidarPaginasPublicas();
  return Response.json({ revalidado: true }, { headers: PRIVATE });
}
