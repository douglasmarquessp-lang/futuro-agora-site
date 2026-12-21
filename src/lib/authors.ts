import { ORGANIZATION_ID, SITE_NAME, SITE_URL } from './site-seo';

// Perfis de autoria já publicados no site. Não acrescente cargos, formação ou perfis
// sociais sem confirmação de quem assina.
export interface AuthorProfile {
  name: string;
  avatarUrl?: string;
  bio?: string;
  socials?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
  // Perfis pessoais que identificam a pessoa (sameAs). O Instagram acima é o do site.
  personalProfiles?: string[];
  aboutUrl?: string;
}

const AUTHOR_PROFILES = new Map<string, AuthorProfile>(Object.entries({
  'Douglas Marques': {
    name: 'Douglas Marques',
    avatarUrl: '', // Preparado para preenchimento de URL de foto posterior pelo administrador
    bio: 'Jornalista de tecnologia e editor do FuturoAgora.tech. Especializado em traduzir os impactos da inteligência artificial, avanços em física e ciência espacial de forma simples e acessível para o público brasileiro.',
    socials: {
      twitter: 'https://x.com/DouglasMarkes1',
      instagram: 'https://www.instagram.com/futuroagora.tech',
    },
    personalProfiles: ['https://x.com/DouglasMarkes1'],
    aboutUrl: '/sobre-nos#douglas-marques',
  },
}));

export function authorProfile(name?: string | null): { byline?: string; profile: AuthorProfile } {
  const byline = name?.trim() || undefined;
  const displayName = byline || SITE_NAME;
  return { byline, profile: AUTHOR_PROFILES.get(displayName) || { name: displayName } };
}

// Autor no JSON-LD: Person quando há assinatura; sem assinatura, a própria organização.
export function authorJsonLd(name?: string | null) {
  const { byline, profile } = authorProfile(name);
  if (!byline) return { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME };
  return {
    '@type': 'Person',
    name: byline,
    ...(profile.aboutUrl ? { url: `${SITE_URL}${profile.aboutUrl}` } : {}),
    ...(profile.personalProfiles?.length ? { sameAs: profile.personalProfiles } : {}),
  };
}

export function personJsonLd(name: string) {
  const { profile } = authorProfile(name);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}${profile.aboutUrl ?? '/sobre-nos'}`,
    name: profile.name,
    ...(profile.aboutUrl ? { url: `${SITE_URL}${profile.aboutUrl}` } : {}),
    ...(profile.bio ? { description: profile.bio } : {}),
    ...(profile.personalProfiles?.length ? { sameAs: profile.personalProfiles } : {}),
    worksFor: { '@id': ORGANIZATION_ID },
  };
}
