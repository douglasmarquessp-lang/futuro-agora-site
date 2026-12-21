// Hosts autorizados a serem indexados. Qualquer outro host (previews da Vercel, domínios
// temporários) recebe X-Robots-Tag: noindex. Loopback fica liberado para os testes locais.
export const INDEXABLE_HOSTS = '(?:(?:www\\.)?futuroagora\\.tech|localhost|127\\.0\\.0\\.1)';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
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
    }, {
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
    }];
  },
};

export default nextConfig;
