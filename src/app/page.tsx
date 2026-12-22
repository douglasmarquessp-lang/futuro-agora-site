import { ArticleDate } from '../components/article-date';
import { EditorialAds } from '../components/editorial-ads';
import { HOMOLOGACAO } from '../lib/homologacao';
import { loadHomeArticles, pageNumber } from '../lib/article-list';
import { ArticleThumbnail } from '../components/article-thumbnail';
import { categoryForName, categoryPath } from '../lib/categories';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import { normalizeImageUrl, ORGANIZATION_ID, SITE_DESCRIPTION, SITE_LOGO, SITE_LOGO_SIZE, SITE_NAME, SITE_TITLE, SITE_URL, websiteMetadata } from '../lib/site-seo';
import { pageParam } from '../lib/pagination';
import { serializeJsonLd } from '../lib/json-ld';

export const dynamic = 'force-dynamic';

export const metadata = websiteMetadata('/', SITE_TITLE, SITE_DESCRIPTION);

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: SITE_LOGO, width: SITE_LOGO_SIZE, height: SITE_LOGO_SIZE },
  description: SITE_DESCRIPTION,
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
  // URLs antigas de categoria (/?cat=) redirecionam permanentemente para /categoria/[slug].
  if (cat !== undefined) {
    if (typeof cat === 'string' && !cat.trim()) permanentRedirect('/');
    const category = typeof cat === 'string' ? categoryForName(cat) : undefined;
    if (!category) notFound();
    permanentRedirect(categoryPath(category.slug, pageNumber(requestedPage)));
  }
  // A home não pagina: /?page=N leva à página N de /noticias; valores inválidos ou 1 voltam à home.
  if (requestedPage !== undefined) {
    const page = pageParam(requestedPage);
    permanentRedirect(typeof page === 'number' && page > 1 ? `/noticias?page=${page}` : '/');
  }
  const { featured, recent, trending: trendingArticles } = await loadHomeArticles();
  const hasArticles = Boolean(featured) || recent.length > 0;
  const otherArticles = recent.filter((article) => article.id !== featured?.id);
  const sideArticles = otherArticles.slice(0, 3);
  const remainingArticles = otherArticles.slice(3, 9);

  return (
    <div className="page">
      {hasArticles && <EditorialAds />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
      />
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
                    <img className="hero-cover" src={normalizeImageUrl(featured.imageUrl)} alt="" fetchPriority="high" />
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
                    <span><ArticleDate article={featured} /></span>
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
                  <div className="side-num" aria-hidden="true" data-num={`0${index + 2}`} style={{ fontFamily: 'var(--font-bebas)' }} />
                  <div className="side-cat">{art.category}</div>
                  <div className="side-title">{art.title}</div>
                  <div className="side-meta">
                    <span><ArticleDate article={art} /></span>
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
                  <h2><span className="live-pulse"></span>Em alta agora</h2>
                </div>
                <div className="trending-row">
                  {trendingArticles.map((art, idx) => (
                    <Link key={art.id} href={`/artigo/${encodeURIComponent(art.slug)}`} prefetch={false} className="t-card">
                      <div className="t-num" aria-hidden="true" data-num={`0${idx + 1}`} style={{ fontFamily: 'var(--font-bebas)' }} />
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
                      <div className="art-meta"><ArticleDate article={art} /> · {art.readTime} · 👁 {art.views}</div>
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
                  {/* Homologação: o formulário aparece, mas não envia nada ao MailerLite. */}
                  <form id="newsletter-desativada" action={HOMOLOGACAO ? undefined : 'https://assets.mailerlite.com/jsonp/d/2490045/forms/192095157590426882/subscribe'} method="POST" target="_blank" rel="noopener">
                    <fieldset disabled={HOMOLOGACAO} style={{ border: 0, padding: 0, margin: 0 }}>
                      <input type="email" name="fields[email]" className="nl-in" placeholder="Seu melhor e-mail" aria-label="E-mail para a newsletter" aria-describedby="newsletter-privacy" required />
                      <button type="submit" className="nl-btn">{HOMOLOGACAO ? 'Desativado na homologação' : 'Quero receber ⚡'}</button>
                    </fieldset>
                  </form>
                  <p id="newsletter-privacy" className="newsletter-privacy">
                    O cadastro é feito pelo MailerLite. Você pode cancelar pelos e-mails. <a href="/politica-de-privacidade">Política de Privacidade</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
      </>
    </div>
  );
}
