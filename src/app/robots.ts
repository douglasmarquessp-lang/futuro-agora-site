import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site-seo';

export default function robots(): MetadataRoute.Robots {
  // Admin e pesquisa são rastreáveis para que os robôs possam ler o noindex.
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/news-sitemap.xml`],
  };
}
