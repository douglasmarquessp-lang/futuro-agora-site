import { recordArticleView } from '../../../lib/article-editorial';
import { criarGuarda, ipDoCliente } from '../../../lib/visualizacao-guarda';

// Contador de visualizações. Fica fora da renderização para que a página do artigo possa ser servida
// do cache (ISR): o navegador chama esta rota uma vez por abertura do artigo (e no máximo uma vez por aba).
// Proteção contra abuso e escrita desnecessária: src/lib/visualizacao-guarda.ts.
export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PRIVATE = { 'Cache-Control': 'private, no-store' };
const MAX_CORPO = 256;
const decidir = criarGuarda();

// A origem do navegador precisa ser o próprio site: a URL da requisição ou o host pedido.
function mesmaOrigem(request: Request) {
  const origem = request.headers.get('origin');
  if (!origem) return false;
  if (origem === new URL(request.url).origin) return true;
  try {
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    return Boolean(host) && new URL(origem).host === host;
  } catch {
    return false;
  }
}

const resposta = (status: number, body: object, extra: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { ...PRIVATE, ...extra } });

export async function POST(request: Request) {
  // Só páginas do próprio site contam visualizações.
  const site = request.headers.get('sec-fetch-site');
  if (!mesmaOrigem(request) || (site && site !== 'same-origin')) {
    return resposta(403, { error: 'Origem inválida.' });
  }
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')
    || Number(request.headers.get('content-length') ?? 0) > MAX_CORPO) {
    return resposta(400, { error: 'Requisição inválida.' });
  }
  let id: unknown;
  try {
    const texto = await request.text();
    if (texto.length > MAX_CORPO) throw new Error('corpo grande');
    ({ id } = JSON.parse(texto));
  } catch {
    return resposta(400, { error: 'Requisição inválida.' });
  }
  if (typeof id !== 'string' || !UUID.test(id)) return resposta(400, { error: 'Requisição inválida.' });

  const decisao = decidir(ipDoCliente(request.headers), request.headers.get('user-agent') ?? '', id.toLowerCase());
  if (decisao === 'limite') return resposta(429, { error: 'Muitas requisições.' }, { 'Retry-After': '600' });
  // Repetições e robôs recebem resposta sem tocar no banco; a página mantém o total do cache.
  if (decisao !== 'contar') return resposta(202, { contada: false });

  // Atualização atômica restrita a matérias publicadas: rascunho ou id inexistente não conta.
  const views = await recordArticleView(id);
  if (views === undefined) return resposta(404, { error: 'Matéria não encontrada.' });
  return resposta(200, { views });
}
