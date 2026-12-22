import { permanentRedirect } from 'next/navigation';
import { newsMetadata, NewsView } from '../vista';

// Destino interno de /noticias?page=N (rewrite no next.config.mjs). Dinâmica: a página vem da query.
export const dynamic = 'force-dynamic';

type PagedNewsProps = { searchParams: Promise<{ page?: string | string[] }> };

async function requested(searchParams: PagedNewsProps['searchParams']) {
  const { page } = await searchParams;
  // Acesso direto ao caminho interno, sem página: volta para /noticias.
  if (page === undefined) permanentRedirect('/noticias');
  return page;
}

export async function generateMetadata({ searchParams }: PagedNewsProps) {
  return newsMetadata(await requested(searchParams));
}

export default async function PagedNewsPage({ searchParams }: PagedNewsProps) {
  return <NewsView requestedPage={await requested(searchParams)} />;
}
