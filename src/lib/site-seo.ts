import type { Metadata } from 'next';
import { HOMOLOGACAO } from './homologacao.ts';

export const SITE_URL = 'https://www.futuroagora.tech';
export const SITE_NAME = 'FuturoAgora.tech';
export const SITE_TITLE = 'FuturoAgora.tech — IA, Tecnologia e Ciência do Futuro';
export const SITE_DESCRIPTION = 'Inteligência Artificial, Tecnologia e Ciência explicados de forma simples para o povo brasileiro.';
export const SITE_LOGO = `${SITE_URL}/android-chrome-512x512.png`;
export const RSS_ALTERNATE = { 'application/rss+xml': `${SITE_URL}/rss.xml` };
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const SITE_LOGO_SIZE = 512;
// Permissão para prévias grandes de imagem (Discover) e trechos sem limite nas páginas indexáveis.
// Na homologação (preview), nenhuma página é indexável, além do X-Robots-Tag enviado por host.
export const INDEXABLE_ROBOTS = HOMOLOGACAO
  ? ({ index: false, follow: false } as const)
  : ({ index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } as const);

export function articleUrl(slug: string) {
  return `${SITE_URL}/artigo/${encodeURIComponent(slug)}`;
}

// URLs de capa gravadas com "&amp;" (HTML escapado) apontam para outro recurso; corrige só a leitura.
export function normalizeImageUrl(value?: string | null) {
  if (!value) return undefined;
  return value.trim().replace(/&amp;/gi, '&') || undefined;
}

export function socialImage(value?: string | null) {
  const normalized = normalizeImageUrl(value);
  if (!normalized) return undefined;
  try {
    const url = new URL(normalized, SITE_URL);
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
}

// Endereço da imagem para exibir na própria página. Imagens do site ficam relativas (/media/...), para que cada
// ambiente (produção, homologação, previews) mostre a imagem do próprio banco. Externas seguem absolutas.
// Open Graph, Twitter, JSON-LD e RSS continuam com socialImage (absoluta no domínio oficial).
export function imagemNaPagina(value?: string | null) {
  const absoluta = socialImage(value);
  if (!absoluta) return undefined;
  const url = new URL(absoluta);
  return url.origin === new URL(SITE_URL).origin ? `${url.pathname}${url.search}` : absoluta;
}

// A capa declarada no JSON-LD, Open Graph e RSS precisa estar visível na página.
// Muitas matérias antigas repetem a capa dentro do texto; nesse caso ela não é exibida de novo.
export function imageAppearsInContent(imageUrl?: string | null, content?: string | null) {
  const normalized = normalizeImageUrl(imageUrl);
  if (!normalized || !content) return false;
  const absolute = socialImage(normalized);
  const candidates = new Set([normalized, normalized.replace(/&/g, '&amp;')]);
  if (absolute) {
    candidates.add(absolute);
    candidates.add(absolute.replace(/&/g, '&amp;'));
  }
  return [...candidates].some((candidate) => content.includes(candidate));
}

export function websiteMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, SITE_URL).href;
  const images = [{ url: SITE_LOGO, alt: SITE_NAME }];
  return {
    title,
    description,
    alternates: { canonical: url, types: RSS_ALTERNATE },
    openGraph: { type: 'website', url, title, description, images, siteName: SITE_NAME, locale: 'pt_BR' },
    twitter: { card: 'summary', title, description, images },
    robots: INDEXABLE_ROBOTS,
  };
}
