import { ArticleDate } from '../../components/article-date';
import { loadArticlePage, pageNumber } from '../../lib/article-list';
import { ArticlePagination } from '../../components/article-pagination';
import { ArticleThumbnail } from '../../components/article-thumbnail';
import Link from 'next/link';

export const metadata = {
  title: 'Pesquisa — FuturoAgora.tech',
  robots: { index: false, follow: true },
};

export default async function PesquisaPage({ searchParams }: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const { q, page: requestedPage } = await searchParams;
  const query = typeof q === 'string' ? q.trim().slice(0, 200) : '';
  const page = pageNumber(requestedPage);
  const contains = { contains: query, mode: 'insensitive' } as const;
  const { articles, total } = query
    ? await loadArticlePage({ OR: [{ title: contains }, { excerpt: contains }, { content: contains }, { category: contains }] }, page)
    : { articles: [], total: 0 };

  return (
    <div className="page" style={{ marginTop: '40px', marginBottom: '40px' }}>
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginTop: '20px', marginBottom: '10px' }}>
        Buscar no Portal
      </h1>
      
      {/* Formulário de Busca Nativo do Next.js */}
      <form action="/pesquisa" method="GET" style={{ display: 'flex', gap: '10px', marginBottom: '30px', marginTop: '15px' }}>
        <input 
          type="text" 
          name="q" 
          placeholder="O que você está procurando?" 
          defaultValue={query}
          maxLength={200}
          className="form-input"
          style={{ flex: 1 }}
          required
        />
        <button type="submit" className="admin-btn">Buscar 🔍</button>
      </form>

      {query && (
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>
          Resultados para: <span style={{ color: 'var(--red)' }}>"{query}"</span> ({total})
        </h2>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {articles.length > 0 ? (
          articles.map((art) => (
            <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="art-row" style={{ background: '#fff', border: '1.5px solid var(--border)', borderRadius: '4px' }}>
              <ArticleThumbnail imageUrl={art.imageUrl} emoji={art.emoji} />
              
              <div className="art-info">
                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--red)' }}>
                  {art.category}
                </span>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '2px 0' }}>{art.title}</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                  <ArticleDate article={art} /> · {art.readTime}
                </p>
              </div>
            </Link>
          ))
        ) : query ? (
          <p style={{ fontStyle: 'italic', color: 'var(--muted)' }}>Nenhum artigo encontrado para esta busca.</p>
        ) : (
          <p style={{ fontStyle: 'italic', color: 'var(--muted)' }}>Digite um termo de pesquisa acima para começar.</p>
        )}
      </div>
      {query && <ArticlePagination path="/pesquisa" page={page} total={total} filters={{ q: query }} />}
    </div>
  );
}
