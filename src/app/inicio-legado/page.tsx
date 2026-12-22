import { notFound, permanentRedirect } from 'next/navigation';
import { categoryForName, categoryPath } from '../../lib/categories';
import { pageNumber, pageParam } from '../../lib/pagination';
import HomePage from '../page';

// Destino interno de /?cat= e /?page= (rewrite no next.config.mjs), para a home ficar em cache.
// Sem parâmetros (acesso direto ao caminho interno), volta para a home.
export const dynamic = 'force-dynamic';

export { metadata } from '../page';

export default async function LegacyHomeRedirect({ searchParams }: { searchParams: Promise<{ cat?: string | string[]; page?: string | string[] }> }) {
  const { cat, page: requestedPage } = await searchParams;
  // URLs antigas de categoria (/?cat=) redirecionam permanentemente para /categoria/[slug].
  if (cat !== undefined) {
    if (typeof cat === 'string' && !cat.trim()) return <HomePage />;
    const category = typeof cat === 'string' ? categoryForName(cat) : undefined;
    if (!category) notFound();
    permanentRedirect(categoryPath(category.slug, pageNumber(requestedPage)));
  }
  // A home não pagina: /?page=N leva à página N de /noticias. Com ?page=1 ou valor inválido, mostra a
  // própria home (canonical "/"), sem redirect: a Netlify reanexaria a query e /?page=1 voltaria para si mesmo.
  const page = pageParam(requestedPage);
  if (typeof page === 'number' && page > 1) permanentRedirect(`/noticias?page=${page}`);
  if (requestedPage === undefined) permanentRedirect('/');
  return <HomePage />;
}
