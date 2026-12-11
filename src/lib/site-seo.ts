import type { Metadata } from 'next';

export const SITE_URL = 'https://www.futuroagora.tech';
export const SITE_NAME = 'FuturoAgora.tech';
export const SITE_TITLE = 'FuturoAgora.tech — IA, Tecnologia e Ciência do Futuro';
export const SITE_DESCRIPTION = 'Inteligência Artificial, Tecnologia e Ciência explicados de forma simples para o povo brasileiro.';
export const SITE_LOGO = `${SITE_URL}/android-chrome-512x512.png`;
export const RSS_ALTERNATE = { 'application/rss+xml': `${SITE_URL}/rss.xml` };
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function articleUrl(slug: string) {
  return `${SITE_URL}/artigo/${encodeURIComponent(slug)}`;
}

export function socialImage(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value, SITE_URL);
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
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
  };
}
