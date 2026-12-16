import { EditorialAds } from '../../components/editorial-ads';
import { ARTICLE_PAGE_SIZE, loadArticlePage, pageHref, pageNumber } from '../../lib/article-list';
import { ArticlePagination } from '../../components/article-pagination';
import { ArticleThumbnail } from '../../components/article-thumbnail';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';

type NewsProps = { searchParams: Promise<{ page?: string | string[] }> };

export async function generateMetadata({ searchParams }: NewsProps) {
  const page = pageNumber((await searchParams).page);
  return websiteMetadata(
    pageHref('/noticias', page),
    page === 1 ? 'Todas as Notícias — FuturoAgora.tech' : `Notícias — Página ${page} | FuturoAgora.tech`,
    'Veja todas as notícias publicadas no FuturoAgora.tech sobre Inteligência Artificial, tecnologia, ciência e inovação.',
  );
}

export default async function NoticiasPage({ searchParams }: NewsProps) {
  const page = pageNumber((await searchParams).page);
  const { articles, total } = await loadArticlePage({}, page);
  if (page > 1 && (page - 1) * ARTICLE_PAGE_SIZE >= total) notFound();

  return (
    <div className="page" style={{ marginTop: '40px', marginBottom: '40px' }}>
      {articles.length > 0 ? <EditorialAds /> : null}
      <Link href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '3rem', marginTop: '20px', marginBottom: '20px', borderBottom: '2.5px solid var(--ink)', paddingBottom: '10px' }}>
        Todas as Notícias ({total})
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {articles.map((art) => (
          <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="art-row" style={{ background: '#fff', border: '1.5px solid var(--border)', borderRadius: '4px' }}>
            <ArticleThumbnail imageUrl={art.imageUrl} emoji={art.emoji} />
            
            <div className="art-info">
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--red)' }}>{art.category}</span>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '2px 0' }}>{art.title}</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                {new Date(art.createdAt).toLocaleDateString('pt-BR')} · {art.readTime} · 👁 {art.views} views
              </p>
            </div>
          </Link>
        ))}
      </div>
      <ArticlePagination path="/noticias" page={page} total={total} />
    </div>
  );
}
