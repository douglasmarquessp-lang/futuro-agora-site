import { ArticleDate } from '../../components/article-date';
import { EditorialAds } from '../../components/editorial-ads';
import { ARTICLE_PAGE_SIZE, loadArticlePage, pageHref, pageParam } from '../../lib/article-list';
import { ArticlePagination } from '../../components/article-pagination';
import { ArticleThumbnail } from '../../components/article-thumbnail';
import { notFound } from 'next/navigation';
import { formatViews } from '../../lib/contagem';
import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';
import { semBancoNoBuild } from '../../lib/build-sem-banco';

// Mesmas regras das categorias: ?page=1 mostra a página 1 (canonical limpo); valores inválidos respondem 404.
function requestedPage(value?: string | string[]) {
  const page = pageParam(value);
  // ?page=1: página 1 com canonical limpo, sem redirect (a Netlify reanexaria a query e criaria um laço).
  if (page === 'canonical') return 1;
  if (page === 'invalid') notFound();
  return page;
}

// Página 1 (rota em cache) chama sem página; ?page=N chega pela rota dinâmica /noticias/pagina.
export function newsMetadata(value?: string | string[]) {
  const page = requestedPage(value);
  const description = 'Veja todas as notícias publicadas no FuturoAgora.tech sobre Inteligência Artificial, tecnologia, ciência e inovação.';
  return websiteMetadata(
    pageHref('/noticias', page),
    page === 1 ? 'Todas as Notícias — FuturoAgora.tech' : `Notícias — Página ${page} | FuturoAgora.tech`,
    page === 1 ? description : `${description} Página ${page}.`,
  );
}

export async function NewsView({ requestedPage: value }: { requestedPage?: string | string[] }) {
  const page = requestedPage(value);
  const { articles, total } = await semBancoNoBuild(() => loadArticlePage({}, page));
  if (page > 1 && (page - 1) * ARTICLE_PAGE_SIZE >= total) notFound();

  return (
    <div className="page" style={{ marginTop: '40px', marginBottom: '40px' }}>
      {articles.length > 0 ? <EditorialAds /> : null}
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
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
              <h2 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '2px 0' }}>{art.title}</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                <ArticleDate article={art} /> · {art.readTime} · 👁 {formatViews(art.views)}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <ArticlePagination path="/noticias" page={page} total={total} />
    </div>
  );
}
