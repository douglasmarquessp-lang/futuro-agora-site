import { notFound, permanentRedirect } from 'next/navigation';
import { categoryForName, categoryPath } from '../../lib/categories';
import { pageNumber, pageParam } from '../../lib/pagination';

// Destino interno de /?cat= e /?page= (rewrite no next.config.mjs), para a home ficar em cache.
// Só redireciona: sem parâmetros, volta para a home.
export const dynamic = 'force-dynamic';

export const metadata = { robots: { index: false, follow: true } };

export default async function LegacyHomeRedirect({ searchParams }: { searchParams: Promise<{ cat?: string | string[]; page?: string | string[] }> }) {
  const { cat, page: requestedPage } = await searchParams;
  // URLs antigas de categoria (/?cat=) redirecionam permanentemente para /categoria/[slug].
  if (cat !== undefined) {
    if (typeof cat === 'string' && !cat.trim()) permanentRedirect('/');
    const category = typeof cat === 'string' ? categoryForName(cat) : undefined;
    if (!category) notFound();
    permanentRedirect(categoryPath(category.slug, pageNumber(requestedPage)));
  }
  // A home não pagina: /?page=N leva à página N de /noticias; valores inválidos ou 1 voltam à home.
  const page = pageParam(requestedPage);
  permanentRedirect(typeof page === 'number' && page > 1 ? `/noticias?page=${page}` : '/');
}
