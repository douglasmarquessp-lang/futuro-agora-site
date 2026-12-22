import Link from 'next/link';
import { ARTICLE_PAGE_SIZE, pageHref } from '../lib/article-list';

export function ArticlePagination({ path, page, total, filters }: {
  path: string;
  page: number;
  total: number;
  filters?: Record<string, string>;
}) {
  const hasNext = page * ARTICLE_PAGE_SIZE < total;
  if (page === 1 && !hasNext) return null;

  return (
    <nav aria-label="Paginação de artigos" className="article-pagination">
      {page > 1 && <Link prefetch={false} className="sec-more" href={pageHref(path, page - 1, filters)}>← Anterior</Link>}
      {hasNext && <Link prefetch={false} className="sec-more" href={pageHref(path, page + 1, filters)}>Próxima →</Link>}
    </nav>
  );
}
