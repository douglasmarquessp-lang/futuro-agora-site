import { formatEditorialDate, listingDate } from '../lib/editorial-dates';

type DatedArticle = { createdAt: Date | string; publication?: { publishedAt: Date | string | null } | null };

// Data das listagens: publicação confirmada ou, sem ela, o cadastro com rótulo explícito.
export function ArticleDate({ article }: { article: DatedArticle }) {
  const { label, date } = listingDate(article);
  return <time dateTime={date.toISOString()}>{label} {formatEditorialDate(date)}</time>;
}
