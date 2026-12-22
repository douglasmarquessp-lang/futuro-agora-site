// Proteção de acesso da homologação na Netlify.
// Em qualquer host que não seja o domínio oficial (endereços *.netlify.app, deploys de teste, domínios
// ligados por engano), exige login HTTP Basic com a credencial da variável secreta HOMOLOGACAO_ACESSO
// ("usuario:senha"). Sem a variável, nega tudo (falha fechada). Toda resposta leva noindex, nofollow.
// No domínio oficial não faz nada, para que uma futura produção na Netlify não seja afetada, exceto quando
// o projeto está marcado como homologação (FUTURO_AGORA_HOMOLOGACAO=1): aí o domínio oficial ligado por
// engano ao projeto de homologação também exige o login.

const OFICIAIS = new Set(['futuroagora.tech', 'www.futuroagora.tech']);
const NOINDEX = 'noindex, nofollow, noarchive';

async function resumo(texto) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return new Uint8Array(bytes);
}

async function credencialConfere(recebida, esperada) {
  // Compara resumos de tamanho fixo, sem atalho por caractere.
  const [a, b] = await Promise.all([resumo(recebida), resumo(esperada)]);
  let diferenca = 0;
  for (let i = 0; i < a.length; i++) diferenca |= a[i] ^ b[i];
  return diferenca === 0;
}

function negar(status, texto, comDesafio) {
  // A resposta de recusa é texto puro e não carrega nada: política que bloqueia tudo e cabeçalhos de segurança.
  const headers = {
    'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': NOINDEX, 'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  };
  if (comDesafio) headers['WWW-Authenticate'] = 'Basic realm="Homologacao FuturoAgora", charset="UTF-8"';
  return new Response(texto, { status, headers });
}

export default async function acessoHomologacao(request, context) {
  const homologacao = Netlify.env.get('FUTURO_AGORA_HOMOLOGACAO') === '1';
  if (OFICIAIS.has(new URL(request.url).hostname) && !homologacao) return context.next();

  const esperada = Netlify.env.get('HOMOLOGACAO_ACESSO') ?? '';
  if (esperada.length < 20 || !esperada.includes(':')) return negar(503, 'Homologação sem credencial de acesso configurada.', false);

  const cabecalho = request.headers.get('authorization') ?? '';
  let recebida = '';
  if (cabecalho.startsWith('Basic ')) {
    try { recebida = new TextDecoder().decode(Uint8Array.from(atob(cabecalho.slice(6).trim()), (c) => c.charCodeAt(0))); } catch { recebida = ''; }
  }
  if (!recebida || !(await credencialConfere(recebida, esperada))) return negar(401, 'Acesso restrito à homologação.', true);

  const resposta = await context.next();
  resposta.headers.set('X-Robots-Tag', NOINDEX);
  return resposta;
}
