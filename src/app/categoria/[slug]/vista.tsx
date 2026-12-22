import { ArticleDate } from '../../../components/article-date';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { cache } from 'react';
import { ArticlePagination } from '../../../components/article-pagination';
import { ArticleThumbnail } from '../../../components/article-thumbnail';
import { EditorialAds } from '../../../components/editorial-ads';
import { ARTICLE_PAGE_SIZE, loadArticlePage, pageParam } from '../../../lib/article-list';
import { categoryBySlug, categoryPath } from '../../../lib/categories';
import { storedValuesForCategory } from '../../../lib/category-data';
import { serializeJsonLd } from '../../../lib/json-ld';
import { SITE_NAME, SITE_URL, websiteMetadata } from '../../../lib/site-seo';

// Valida slug e página: slug desconhecido ou página inválida/fora do intervalo resultam em 404.
const loadCategoryPage = cache(async (slug: string, requestedPage: string | string[] | undefined) => {
  const parsed = pageParam(requestedPage);
  if (parsed === 'invalid') notFound();
  const category = categoryBySlug(slug);
  if (!category) {
    // Slug com maiúsculas: redireciona para o slug canônico preservando a página.
    const lower = categoryBySlug(slug.toLowerCase());
    if (lower) permanentRedirect(categoryPath(lower.slug, parsed === 'canonical' ? 1 : parsed));
    notFound();
  }
  // ?page=1 mostra a página 1 com canonical na URL limpa. Não redireciona: a Netlify reanexa a query
  // original a todo redirect sem query própria, e /categoria/x?page=1 voltaria para si mesmo.
  const page = parsed === 'canonical' ? 1 : parsed;

  const values = await storedValuesForCategory(category.slug);
  const { articles, total } = values.length
    ? await loadArticlePage({ category: { in: values } }, page)
    : { articles: [], total: 0 };
  if (page > 1 && (page - 1) * ARTICLE_PAGE_SIZE >= total) notFound();
  return { category, page, articles, total };
});

// Página 1 (rota em cache) chama sem página; ?page=N chega pela rota dinâmica /categoria/[slug]/pagina.
export async function categoryMetadata(slug: string, requestedPage?: string | string[]): Promise<Metadata> {
  const { category, page, total } = await loadCategoryPage(slug, requestedPage);
  const title = page === 1
    ? `${category.name}: últimas notícias — ${SITE_NAME}`
    : `${category.name} — Página ${page} | ${SITE_NAME}`;
  const description = page === 1 ? category.description : `${category.description} Página ${page}.`;
  const metadata = websiteMetadata(categoryPath(category.slug, page), title, description);
  // Categoria sem matérias públicas continua acessível, mas não é indexada nem vai ao sitemap.
  return total === 0 ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export async function CategoryView({ slug, requestedPage }: { slug: string; requestedPage?: string | string[] }) {
  const { category, page, articles, total } = await loadCategoryPage(slug, requestedPage);
  const canonicalUrl = new URL(categoryPath(category.slug, page), SITE_URL).href;
  const categoryUrl = new URL(categoryPath(category.slug), SITE_URL).href;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: category.name, item: categoryUrl },
      ...(page > 1 ? [{ '@type': 'ListItem', position: 3, name: `Página ${page}`, item: canonicalUrl }] : []),
    ],
  };
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page === 1 ? category.name : `${category.name} — Página ${page}`,
    description: category.description,
    url: canonicalUrl,
    inLanguage: 'pt-BR',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
  };

  return (
    <div className="page" style={{ marginTop: '30px', marginBottom: '40px' }}>
      {articles.length > 0 ? <EditorialAds /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }} />

      <nav aria-label="Navegação estrutural" style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', display: 'flex', gap: '8px', color: 'var(--muted)', letterSpacing: '0.5px' }}>
        <Link prefetch={false} href="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Home</Link>
        <span style={{ color: 'var(--red)' }}>/</span>
        {page > 1
          ? <Link prefetch={false} href={categoryPath(category.slug)} style={{ color: 'var(--muted)', textDecoration: 'none' }}>{category.name}</Link>
          : <span style={{ color: 'var(--ink)' }}>{category.name}</span>}
      </nav>

      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginTop: '15px', marginBottom: '10px' }}>
        <span aria-hidden="true">{category.emoji} </span>{category.name}{page > 1 ? ` — Página ${page}` : ''}
      </h1>
      <p style={{ fontFamily: 'var(--font-lora)', color: 'var(--muted)', marginBottom: '25px' }}>
        {category.description} {total > 0 ? `${total} ${total === 1 ? 'matéria publicada' : 'matérias publicadas'}.` : ''}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {articles.length > 0 ? articles.map((art) => (
          <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="art-row" style={{ background: '#fff', border: '1.5px solid var(--border)', borderRadius: '4px' }}>
            <ArticleThumbnail imageUrl={art.imageUrl} emoji={art.emoji} />
            <div className="art-info">
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--red)' }}>{art.category}</span>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '2px 0' }}>{art.title}</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}><ArticleDate article={art} /> · {art.readTime} · 👁 {art.views}</p>
            </div>
          </Link>
        )) : (
          <p style={{ fontStyle: 'italic', color: 'var(--muted)' }}>Nenhuma matéria publicada nesta categoria no momento.</p>
        )}
      </div>
      <ArticlePagination path={categoryPath(category.slug)} page={page} total={total} />
    </div>
  );
}
