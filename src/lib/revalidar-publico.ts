import { revalidatePath } from 'next/cache';

// Páginas públicas que dependem do conteúdo dos artigos. RSS e sitemaps são gerados a cada pedido
// (force-dynamic, Cache-Control: no-cache) e entram aqui só por segurança.
export function revalidarPaginasPublicas() {
  revalidatePath('/');
  revalidatePath('/noticias');
  revalidatePath('/categoria/[slug]', 'page');
  revalidatePath('/artigo/[slug]', 'page');
  revalidatePath('/sitemap.xml');
  revalidatePath('/rss.xml');
  revalidatePath('/news-sitemap.xml');
}
