import { db } from '../../lib/db';
import { sitemapResponse } from '../../lib/sitemap-xml';

export const dynamic = 'force-dynamic';

export function GET() {
  return sitemapResponse(() => db.article.findMany({
    where: { published: true },
    select: { slug: true },
    orderBy: { slug: 'asc' },
  }));
}
