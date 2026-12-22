import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { categoryPath } from '../../../../lib/categories';
import { categoryMetadata, CategoryView } from '../vista';

// Destino interno de /categoria/[slug]?page=N (rewrite no next.config.mjs). Dinâmica: a página vem da query.
export const dynamic = 'force-dynamic';

type PagedCategoryProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
};

async function resolve({ params, searchParams }: PagedCategoryProps) {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  // Acesso direto ao caminho interno, sem página: volta para a URL pública da categoria.
  if (page === undefined) permanentRedirect(categoryPath(slug));
  return { slug, page };
}

export async function generateMetadata(props: PagedCategoryProps): Promise<Metadata> {
  const { slug, page } = await resolve(props);
  return categoryMetadata(slug, page);
}

export default async function PagedCategoryPage(props: PagedCategoryProps) {
  const { slug, page } = await resolve(props);
  return <CategoryView slug={slug} requestedPage={page} />;
}
