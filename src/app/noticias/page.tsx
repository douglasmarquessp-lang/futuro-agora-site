import { newsMetadata, NewsView } from './vista';

// Página 1 em cache (ISR), invalidada pelo painel ao salvar. ?page=N é reescrito para /noticias/pagina.
export const revalidate = 3600;

export function generateMetadata() {
  return newsMetadata();
}

export default function NoticiasPage() {
  return <NewsView />;
}
