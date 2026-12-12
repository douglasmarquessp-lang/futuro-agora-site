import { loadArticlePage, loadHomeArticles, pageNumber } from '../lib/article-list';
import { ArticlePagination } from '../components/article-pagination';
import { ArticleThumbnail } from '../components/article-thumbnail';
import Link from 'next/link';
import { ORGANIZATION_ID, SITE_DESCRIPTION, SITE_LOGO, SITE_NAME, SITE_TITLE, SITE_URL, websiteMetadata } from '../lib/site-seo';
import { serializeJsonLd } from '../lib/json-ld';

export const dynamic = 'force-dynamic';

export const metadata = websiteMetadata('/', SITE_TITLE, SITE_DESCRIPTION);

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: SITE_LOGO,
  sameAs: [
    'https://x.com/DouglasMarkes1',
    'https://www.facebook.com/share/1HBmFNkcdU/',
    'https://www.instagram.com/futuroagora.tech',
    'https://youtube.com/@cienciatecnologia8897',
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'pt-BR',
  publisher: { '@id': ORGANIZATION_ID },
};

export default async function HomePage({ searchParams }: { searchParams: Promise<{ cat?: string | string[]; page?: string | string[] }> }) {
  const { cat, page: requestedPage } = await searchParams;
  const selectedCategory = typeof cat === 'string' ? cat : undefined;
  const page = pageNumber(requestedPage);
  const categoryPage = selectedCategory
    ? await loadArticlePage({ category: { contains: selectedCategory, mode: 'insensitive' } }, page)
    : null;
  const { featured, recent, trending: trendingArticles } = selectedCategory
    ? { featured: undefined, recent: [], trending: [] }
    : await loadHomeArticles();
  const otherArticles = recent.filter((article) => article.id !== featured?.id);
  const sideArticles = otherArticles.slice(0, 3);
  const remainingArticles = otherArticles.slice(3, 9);

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
      />
      {selectedCategory ? (
        /* VISUALIZAÇÃO DE FILTRO POR CATEGORIA */
        <div style={{ marginTop: '30px', marginBottom: '40px' }}>
          <Link href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
            ← Ver todos os destaques (Home)
          </Link>
          <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginTop: '15px', marginBottom: '25px' }}>
            Explorando: <span style={{ color: 'var(--red)' }}>{selectedCategory}</span> ({categoryPage.total})
          </h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {categoryPage.articles.length > 0 ? (
              categoryPage.articles.map((art) => (
                <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="art-row" style={{ background: '#fff', border: '1.5px solid var(--border)', borderRadius: '4px' }}>
                  <ArticleThumbnail imageUrl={art.imageUrl} emoji={art.emoji} />
                  <div className="art-info">
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--red)' }}>{art.category}</span>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 800, margin: '2px 0' }}>{art.title}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{new Date(art.createdAt).toLocaleDateString('pt-BR')} · {art.readTime} · 👁 {art.views}</p>
                  </div>
                </Link>
              ))
            ) : (
              <p style={{ fontStyle: 'italic', color: 'var(--muted)' }}>Nenhum artigo publicado nesta categoria no momento.</p>
            )}
          </div>
          <ArticlePagination path="/" page={page} total={categoryPage.total} filters={{ cat: selectedCategory }} />
        </div>
      ) : (
        /* VISUALIZAÇÃO PADRÃO DA HOMEPAGE COMPLETA (SEM FILTROS) */
        <>
          <div className="sec-head">
            <div className="sec-line"></div>
            <div style={{ fontSize: '.66rem', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
              Destaques do dia
            </div>
            <div className="sec-line"></div>
          </div>

          <div className="hero-grid">
            {featured ? (
              <Link href={`/artigo/${encodeURIComponent(featured.slug)}`} prefetch={false} className="hero-main">
                {featured.imageUrl ? (
                  <div className="hero-img">
                    <img className="hero-cover" src={featured.imageUrl} alt="" fetchPriority="high" />
                    <div className="hero-tag"><span className="live-pulse"></span>Destaque</div>
                  </div>
                ) : (
                  <div className="hero-img">
                    <span className="big-emoji">{featured.emoji}</span>
                    <div className="hero-tag"><span className="live-pulse"></span>Destaque</div>
                  </div>
                )}
                
                <div className="hero-body">
                  <div className="hero-cat" style={{ color: 'var(--cyan)' }}>⚡ {featured.category}</div>
                  <h1 className="hero-title" style={{ fontFamily: 'var(--font-bebas)' }}>{featured.title}</h1>
                  <p className="hero-excerpt" style={{ fontFamily: 'var(--font-lora)' }}>{featured.excerpt}</p>
                  <div className="hero-meta">
                    <span>{new Date(featured.createdAt).toLocaleDateString('pt-BR')}</span>
                    <div className="dot"></div>
                    <span>{featured.readTime}</span>
                    <div className="dot"></div>
                    <span>👁 {featured.views} views</span>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="hero-main" style={{ padding: '40px', color: '#fff', background: 'var(--ink)' }}>
                Nenhum artigo publicado no momento. Visite o painel de administração para cadastrar novas notícias.
              </div>
            )}

            <div className="hero-side">
              {sideArticles.map((art, index) => (
                <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="side-item">
                  <div className="side-num" style={{ fontFamily: 'var(--font-bebas)' }}>{`0${index + 2}`}</div>
                  <div className="side-cat">{art.category}</div>
                  <div className="side-title">{art.title}</div>
                  <div className="side-meta">
                    <span>{new Date(art.createdAt).toLocaleDateString('pt-BR')}</span>
                    <span className="read-badge">{art.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {trendingArticles.length > 0 && (
            <>
              <div className="sec-head">
                <div className="sec-title" style={{ fontFamily: 'var(--font-bebas)' }}>TRENDING AGORA</div>
                <div className="sec-line"></div>
              </div>
              <div className="trending-box">
                <div className="trending-hd">
                  <h2><span className="live-pulse"></span>Mais lidas agora</h2>
                </div>
                <div className="trending-row">
                  {trendingArticles.map((art, idx) => (
                    <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="t-card">
                      <div className="t-num" style={{ fontFamily: 'var(--font-bebas)' }}>{`0${idx + 1}`}</div>
                      <div className="t-cat">{art.category}</div>
                      <div className="t-title">{art.title}</div>
                      <div className="t-views">👁 {art.views} visualizações</div>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="sec-head">
            <div className="sec-title" style={{ fontFamily: 'var(--font-bebas)' }}>ÚLTIMAS NOTÍCIAS</div>
            <div className="sec-line"></div>
            <Link href="/noticias" className="sec-more" style={{ textDecoration: 'none' }}>Ver todas →</Link>
          </div>

          <div className="two-col">
            <div className="col-main">
              <div className="col-head">Notícias Recentes <em>•</em></div>
              {remainingArticles.length > 0 ? (
                remainingArticles.map((art) => (
                  <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="art-row">
                    <ArticleThumbnail imageUrl={art.imageUrl} emoji={art.emoji} />
                    
                    <div className="art-info">
                      <div className="art-cat">{art.category}</div>
                      <div className="art-title">{art.title}</div>
                      <div className="art-meta">{new Date(art.createdAt).toLocaleDateString('pt-BR')} · {art.readTime} · 👁 {art.views}</div>
                    </div>
                  </Link>
                ))
              ) : (
                <div style={{ padding: '24px', fontStyle: 'italic', color: 'var(--muted)' }}>
                  Nenhum outro artigo listado.
                </div>
              )}
            </div>

            <div className="col-side">
              <div className="widget">
                <div className="wid-nl">
                  <h3>📬 NEWSLETTER</h3>
                  <p>Receba as principais notícias de IA e tecnologia todo dia. Grátis.</p>
                  <form action="https://assets.mailerlite.com/jsonp/d/2490045/forms/192095157590426882/subscribe" method="POST" target="_blank" rel="noopener">
                    <input type="email" name="fields[email]" className="nl-in" placeholder="Seu melhor e-mail" aria-label="E-mail para a newsletter" aria-describedby="newsletter-privacy" required />
                    <button type="submit" className="nl-btn">Quero receber ⚡</button>
                  </form>
                  <p id="newsletter-privacy" className="newsletter-privacy">
                    O cadastro é feito pelo MailerLite. Você pode cancelar pelos e-mails. <Link href="/politica-de-privacidade">Política de Privacidade</Link>
                  </p>
                </div>
              </div>

              <div className="widget">
                <div className="wid-head" style={{ fontFamily: 'var(--font-bebas)' }}>🔥 Mais compartilhadas</div>
                <div className="wid-body">
                  <div className="sh-item">
                    <div className="sh-num" style={{ fontFamily: 'var(--font-bebas)' }}>1</div>
                    <div>
                      <div className="sh-title">IA vai substituir sua profissão? Veja a lista completa</div>
                      <div className="sh-cnt">📤 4.2k compartilhamentos</div>
                    </div>
                  </div>
                  <div className="sh-item">
                    <div className="sh-num" style={{ fontFamily: 'var(--font-bebas)' }}>2</div>
                    <div>
                      <div className="sh-title">Computação quântica explicada para leigos</div>
                      <div className="sh-cnt">📤 3.8k compartilhamentos</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
