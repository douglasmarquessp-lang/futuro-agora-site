// Hosts autorizados a serem indexados. Qualquer outro host (previews da Vercel, domínios
// temporários) recebe X-Robots-Tag: noindex. Loopback fica liberado para os testes locais.
export const INDEXABLE_HOSTS = '(?:(?:www\\.)?futuroagora\\.tech|localhost|127\\.0\\.0\\.1)';

const OFFICIAL_URL = /^https:\/\/(?:www\.)?futuroagora\.tech\/?$/;
const NETLIFY_BUILD = process.env.NETLIFY === 'true';

// Modo homologação decidido no build e fixado no código: Preview da Vercel, variável explícita ou
// build na Netlify que não seja do contexto Production com o domínio oficial como endereço principal.
// Na Netlify, URL é o endereço principal do projeto também nos deploy previews e branch deploys; por isso
// o contexto (CONTEXT) também é exigido.
export const HOMOLOGACAO_BUILD = process.env.VERCEL_ENV === 'preview'
  || process.env.FUTURO_AGORA_HOMOLOGACAO === '1'
  || (NETLIFY_BUILD && (process.env.CONTEXT !== 'production' || !OFFICIAL_URL.test(process.env.URL ?? '')));

// Endereços citados em links de matérias antigas que nunca existiram ou mudaram: destino conferido, mesmo assunto.
// "era-pos-smartphone-oculos-ia" fica de fora de propósito: nenhuma matéria publicada trata do mesmo tema.
export const ARTIGOS_REDIRECIONADOS = {
  'meta-lanca-oculos-inteligentes-com-ia-e-camera': 'meta-lanca-oculos-inteligentes',
  'era-gpt-5-6-chatgpt-work-openai': 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work',
  'resgate-no-espaco-robo-inedito-da-nasa-tenta-salvar-telescopio': 'nasa-missao-resgate-telescopio-swift-robo-link',
  'assassins-creed-black-flag-remake-polêmica-microtransacoes': 'assassins-creed-black-flag-remake',
  'gta-6-data-de-lancamento-confirmada-preco-de-us-80-e-tudo-o-que-se-sabe-sobre-o-jogo-mais-esperado-da-decada': 'gta-6-data-lancamento-preco-tudo-que-se-sabe',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  env: {
    FUTURO_AGORA_HOMOLOGACAO: HOMOLOGACAO_BUILD ? '1' : '0',
    FUTURO_AGORA_PLATAFORMA: NETLIFY_BUILD ? 'netlify' : process.env.VERCEL === '1' ? 'vercel' : 'local',
  },
  // Permanentes (308). O navegador envia acentos codificados, por isso o encodeURIComponent.
  async redirects() {
    return Object.entries(ARTIGOS_REDIRECIONADOS).map(([antigo, atual]) => ({
      source: `/artigo/${encodeURIComponent(antigo)}`, destination: `/artigo/${atual}`, permanent: true,
    }));
  },
  // Páginas públicas em cache (ISR) não leem a query. As variações com parâmetro vão para rotas
  // dinâmicas próprias, com as mesmas regras de antes (redirects 308 e 404 para valores inválidos).
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: [{ type: 'query', key: 'cat' }], destination: '/inicio-legado' },
        { source: '/', has: [{ type: 'query', key: 'page' }], destination: '/inicio-legado' },
        { source: '/noticias', has: [{ type: 'query', key: 'page' }], destination: '/noticias/pagina' },
        { source: '/categoria/:slug', has: [{ type: 'query', key: 'page' }], destination: '/categoria/:slug/pagina' },
      ],
    };
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://assets.mailerlite.com https://preview.mailerlite.io" },
      ],
    }, ...(NETLIFY_BUILD ? ['/', '/noticias', '/categoria/:slug'].map((source) => ({
      // Na Netlify, o adaptador só inclui _rsc na chave do cache das páginas em cache: sem isto,
      // /categoria/x?page=2 receberia a página 1 guardada na CDN em vez de chegar ao rewrite acima.
      source,
      headers: [{ key: 'Netlify-Vary', value: 'query=page|cat' }],
    })) : []), {
      source: '/admin/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }, {
      // A pesquisa segue links só no domínio oficial; em previews vale a regra abaixo.
      source: '/pesquisa/:path*',
      has: [{ type: 'host', value: INDEXABLE_HOSTS }],
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
    }, {
      // Última regra: em qualquer host não oficial, nenhuma regra anterior pode afrouxar o noindex.
      source: '/:path*',
      missing: [{ type: 'host', value: INDEXABLE_HOSTS }],
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }, ...(HOMOLOGACAO_BUILD ? [{
      // Homologação: noindex em qualquer host, inclusive se um domínio for ligado por engano.
      source: '/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }] : [])];
  },
};

export default nextConfig;
