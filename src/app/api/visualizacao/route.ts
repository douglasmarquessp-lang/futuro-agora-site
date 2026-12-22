import { recordArticleView } from '../../../lib/article-editorial';

// Contador de visualizações. Fica fora da renderização para que a página do artigo possa ser servida
// do cache (ISR): o navegador chama esta rota uma vez por abertura do artigo.
export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PRIVATE = { 'Cache-Control': 'private, no-store' };

export async function POST(request: Request) {
  // Só páginas do próprio site contam visualizações.
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return Response.json({ error: 'Origem inválida.' }, { status: 403, headers: PRIVATE });
  }
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: 'Requisição inválida.' }, { status: 400, headers: PRIVATE });
  }
  if (typeof id !== 'string' || !UUID.test(id)) {
    return Response.json({ error: 'Requisição inválida.' }, { status: 400, headers: PRIVATE });
  }
  // Atualização atômica restrita a matérias publicadas: rascunho ou id inexistente não conta.
  const views = await recordArticleView(id);
  if (views === undefined) return Response.json({ error: 'Matéria não encontrada.' }, { status: 404, headers: PRIVATE });
  return Response.json({ views }, { headers: PRIVATE });
}
