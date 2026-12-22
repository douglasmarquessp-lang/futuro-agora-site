import type { Metadata } from 'next';
import { categoryMetadata, CategoryView } from './vista';

// Página 1 da categoria em cache (ISR). O painel invalida ao salvar; o tempo abaixo é só uma rede de segurança.
// ?page=N é reescrito no next.config.mjs para /categoria/[slug]/pagina, que continua dinâmica.
export const revalidate = 3600;

// Lista vazia: nada é gerado no build (os previews não têm banco); cada categoria entra no cache no primeiro acesso.
export function generateStaticParams() {
  return [];
}

type CategoryProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: CategoryProps): Promise<Metadata> {
  return categoryMetadata((await params).slug);
}

export default async function CategoryPage({ params }: CategoryProps) {
  return <CategoryView slug={(await params).slug} />;
}
