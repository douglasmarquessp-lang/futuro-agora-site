import { createHash, randomBytes } from 'node:crypto';

// Proteção proporcional do contador de visualizações, sem guardar dados pessoais:
// - o visitante é um hash de IP + navegador com sal aleatório do processo, só em memória e nunca registrado;
// - a mesma matéria conta no máximo uma vez por visitante a cada 30 minutos (repetições não tocam no banco);
// - cada visitante faz no máximo 30 chamadas a cada 10 minutos (acima disso, 429);
// - robôs declarados não contam.
// Em hospedagem serverless cada instância tem a própria memória: é uma barreira de custo, não uma garantia absoluta.
export const JANELA_REPETICAO_MS = 30 * 60 * 1000;
export const JANELA_LIMITE_MS = 10 * 60 * 1000;
export const LIMITE_CHAMADAS = 30;
const MAX_ENTRADAS = 10_000;
const ROBO = /bot\b|bot\/|crawl|spider|slurp|lighthouse|pagespeed|facebookexternalhit|embedly|preview|monitor|curl\/|wget|python-requests|python-urllib|axios|node-fetch|go-http-client|okhttp|java\//i;

export type Decisao = 'contar' | 'repetida' | 'robo' | 'limite';

export function criarGuarda(agora: () => number = Date.now) {
  const sal = randomBytes(16);
  const vistas = new Map<string, number>();
  const chamadas = new Map<string, { inicio: number; total: number }>();
  const podar = (mapa: Map<string, unknown>) => {
    while (mapa.size > MAX_ENTRADAS) mapa.delete(mapa.keys().next().value as string);
  };
  return function decidir(ip: string, navegador: string, artigo: string): Decisao {
    if (!navegador || ROBO.test(navegador)) return 'robo';
    const t = agora();
    const visitante = createHash('sha256').update(sal).update(ip).update('\0').update(navegador).digest('base64url').slice(0, 22);
    const janela = chamadas.get(visitante);
    if (!janela || t - janela.inicio >= JANELA_LIMITE_MS) {
      chamadas.delete(visitante);
      chamadas.set(visitante, { inicio: t, total: 1 });
      podar(chamadas);
    } else if (++janela.total > LIMITE_CHAMADAS) {
      return 'limite';
    }
    const chave = `${visitante}:${artigo}`;
    const ate = vistas.get(chave);
    if (ate !== undefined && ate > t) return 'repetida';
    vistas.delete(chave);
    vistas.set(chave, t + JANELA_REPETICAO_MS);
    podar(vistas);
    return 'contar';
  };
}

// IP do cliente informado pela plataforma: Netlify, depois Vercel e proxies comuns.
export function ipDoCliente(headers: Headers) {
  return headers.get('x-nf-client-connection-ip')
    ?? headers.get('x-real-ip')
    ?? headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    ?? 'desconhecido';
}
