import { EditorialAds } from '../../../components/editorial-ads';
import { db } from '../../../lib/db';
import { getArticleCms, relatedArticles, resolveArticleRedirect } from '../../../lib/article-cms';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { cache } from 'react';
import { articleUrl, ORGANIZATION_ID, RSS_ALTERNATE, SITE_LOGO, SITE_NAME, SITE_URL, socialImage } from '../../../lib/site-seo';
import { sanitizeArticleHtml } from '../../../lib/article-html';
import { getArticleEditorialDates, recordArticleView } from '../../../lib/article-editorial';
import { serializeJsonLd } from '../../../lib/json-ld';
import { categoryForName, categoryPath } from '../../../lib/categories';
import { formatEditorialDate, formatEditorialDateTime } from '../../../lib/editorial-dates';

export const dynamic = 'force-dynamic';

function formatArticleContent(content: string, articleTitle: string): string {
  // 1. Processar tags <img> para garantir alt descritivo
  const imgTagRegex = /<img([^>]*)\/?>/gi;
  const processedContent = content.replace(imgTagRegex, (fullTag, attributes) => {
    if (/alt\s*=\s*["'][^"']+["']/i.test(attributes)) {
      return fullTag;
    }

    const tagIndex = content.indexOf(fullTag);
    const contentAfterImg = tagIndex !== -1 ? content.substring(tagIndex + fullTag.length) : '';
    const legendRegex = /^(?:\s*|<br\s*\/?>)*(?:<p[^>]*style="[^"]*font-size:\s*0\.8rem[^"]*"[^>]*>|<p[^>]*style="[^"]*color:\s*var\(--muted\)[^"]*"[^>]*>|<p[^>]*class="[^"]*legend[^"]*"[^>]*>)([\s\S]*?)<\/p>/i;
    const legendMatch = contentAfterImg.match(legendRegex);
    let altText = '';

    if (legendMatch && legendMatch[1]) {
      let rawLegend = legendMatch[1].replace(/<[^>]+>/g, ' ').trim();
      rawLegend = rawLegend
        .replace(/\(\s*(?:crédito|foto|imagem|fonte)\s*:[^)]*\)/gi, '')
        .replace(/crédito\s*:[^.|)]*/gi, '')
        .trim();
        
      if (rawLegend.length > 3) {
        altText = rawLegend;
      }
    }

    if (!altText) {
      altText = `Ilustração representativa do artigo: ${articleTitle}`;
    }

    altText = altText.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\s+/g, ' ').trim();
    const cleanAttributes = attributes.replace(/alt\s*=\s*["']\s*["']/gi, '').trim();

    return `<img ${cleanAttributes} alt="${altText}" />`;
  });

  return sanitizeArticleHtml(processedContent);
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const findPublishedArticle = cache(async (slug: string) => {
  const find = (value: string) => db.article.findUnique({ where: { slug: value, published: true } });
  const article = await find(slug);
  if (article || !slug.includes('%')) return article;

  let decoded: string;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    return null;
  }
  return decoded === slug ? null : find(decoded);
});

// Geração dinâmica de metadados para SEO, Open Graph e Twitter Cards
export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await findPublishedArticle(slug);

  if (!article) {
    return {
      title: 'Artigo Não Encontrado — FuturoAgora.tech',
      robots: { index: false, follow: false },
    };
  }

  const [{ publishedAt, editedAt }, cms] = await Promise.all([getArticleEditorialDates(article.id), getArticleCms(article.id)]);
  const title = cms?.seoTitle || `${article.title} — FuturoAgora.tech`;
  const description = article.metaDescription || article.excerpt || '';
  const url = articleUrl(article.slug);
  const cover = socialImage(article.imageUrl);
  const images = [{ url: cover || SITE_LOGO, alt: cover ? cms?.imageAlt || article.title : SITE_NAME }];

  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: RSS_ALTERNATE,
    },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      publishedTime: publishedAt?.toISOString(),
      modifiedTime: editedAt?.toISOString(),
      siteName: SITE_NAME,
      locale: 'pt_BR',
      authors: [article.authorName?.trim() || SITE_NAME],
      images,
    },
    twitter: {
      card: cover ? 'summary_large_image' : 'summary',
      title,
      description,
      images,
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': cover ? 'large' : 'standard',
    }
  };
}

interface AuthorProfile {
  name: string;
  avatarUrl?: string;
  bio?: string;
  socials?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
  aboutUrl?: string;
}

const AUTHOR_PROFILES = new Map<string, AuthorProfile>(Object.entries({
  "Douglas Marques": {
    name: "Douglas Marques",
    avatarUrl: "", // Preparado para preenchimento de URL de foto posterior pelo administrador
    bio: "Jornalista de tecnologia e editor do FuturoAgora.tech. Especializado em traduzir os impactos da inteligência artificial, avanços em física e ciência espacial de forma simples e acessível para o público brasileiro.",
    socials: {
      twitter: "https://x.com/DouglasMarkes1",
      instagram: "https://www.instagram.com/futuroagora.tech",
    },
    aboutUrl: "/sobre-nos#douglas-marques"
  }
}));

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await findPublishedArticle(slug);

  if (!article) {
    let target = await resolveArticleRedirect(slug);
    if (!target && slug.includes('%')) {
      let decoded = slug;
      try { decoded = decodeURIComponent(slug); } catch { /* Slug legado com porcentagem literal. */ }
      if (decoded !== slug) target = await resolveArticleRedirect(decoded);
    }
    if (target) permanentRedirect(articleUrl(target));
    notFound();
  }

  const [{ publishedAt, editedAt }, cms] = await Promise.all([getArticleEditorialDates(article.id), getArticleCms(article.id)]);
  // Publicação confirmada; sem ela, a data de cadastro com rótulo próprio (nunca apresentada como publicação).
  const displayDate = publishedAt ?? article.createdAt;
  const dateLabel = publishedAt ? 'Publicado em' : 'Cadastrado em';
  const dateText = publishedAt ? formatEditorialDateTime(publishedAt) : formatEditorialDate(article.createdAt);
  const byline = article.authorName?.trim();
  const authorName = byline || SITE_NAME;
  const author: AuthorProfile = AUTHOR_PROFILES.get(authorName) || { name: authorName };

  const [views, recent] = await Promise.all([
    recordArticleView(article.id).catch(() => undefined),
    relatedArticles(article, cms?.tags ?? []),
  ]);

  // Geração de dados estruturados JSON-LD do tipo NewsArticle com dados 100% reais do banco
  const canonicalUrl = articleUrl(article.slug);
  const cover = socialImage(article.imageUrl);
  // Categorias fora da lista permanente (acervo antigo) apontam para a listagem geral.
  const category = categoryForName(article.category);
  const categoryHref = category ? categoryPath(category.slug) : '/noticias';
  const categoryName = category?.name ?? 'Notícias';
  const categoryUrl = `${SITE_URL}${categoryHref}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    'headline': article.title,
    'description': article.metaDescription || article.excerpt || '',
    ...(cover ? { image: [cover] } : {}),
    'inLanguage': 'pt-BR',
    ...(publishedAt ? { datePublished: publishedAt.toISOString() } : {}),
    ...(editedAt ? { dateModified: editedAt.toISOString() } : {}),
    author: byline
      ? { '@type': 'Person', name: byline, ...(author.aboutUrl ? { url: `${SITE_URL}${author.aboutUrl}` } : {}) }
      : { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME },
    'publisher': {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      'name': SITE_NAME,
      'logo': {
        '@type': 'ImageObject',
        'url': SITE_LOGO,
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    }
  };

  // BreadcrumbList JSON-LD: Home → Categoria → Artigo
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': categoryName,
        'item': categoryUrl,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': article.title,
        'item': canonicalUrl,
      },
    ],
  };

  const displayCover = cover && Boolean(cms?.imageAlt || cms?.caption || cms?.credit);

  return (
    <div className="page" style={{ marginTop: '30px' }}>
      <EditorialAds />
      {/* Script JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <div style={{ marginBottom: '25px', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--muted)', flexWrap: 'wrap', letterSpacing: '0.5px' }}>
        <Link href="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Home</Link>
        <span style={{ color: 'var(--red)' }}>/</span>
        <Link href={categoryHref} style={{ color: 'var(--muted)', textDecoration: 'none' }}>{categoryName}</Link>
        <span style={{ color: 'var(--red)' }}>/</span>
        <span style={{ color: 'var(--ink)' }}>Artigo</span>
      </div>

      <div className="two-col">
        <div className="col-main article-col">
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {article.category}
          </span>
          <h1 className="article-title" style={{ fontFamily: 'var(--font-bebas)', lineHeight: '1.1', marginTop: '10px', marginBottom: '15px' }}>
            {article.title}
          </h1>
          
          {/* Exibição do Autor, Data e Tempo de Leitura Otimizados */}
          <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '20px', display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span>Por {authorName}</span>
            <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--red)' }}></div>
            <time dateTime={displayDate.toISOString()}>{dateLabel} {dateText}</time>
            <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--red)' }}></div>
            <span>{article.readTime}</span>
          </div>

          <p className="article-excerpt" style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', color: 'var(--muted)', marginBottom: '30px', borderLeft: '3px solid var(--red)', paddingLeft: '15px' }}>
            {article.excerpt}
          </p>

          {displayCover && <figure className="cms-article-cover">
            <img src={article.imageUrl} alt={cms?.imageAlt ?? article.title} decoding="async" />
            {(cms?.caption || cms?.credit) && <figcaption>{[cms.caption, cms.credit && `Crédito: ${cms.credit}`].filter(Boolean).join(' · ')}</figcaption>}
          </figure>}
          {Boolean(cms?.tags.length) && <p className="cms-article-tags">{cms.tags.map((tag) => (
            <Link key={tag} href={`/pesquisa?q=${encodeURIComponent(tag)}`}>{tag}</Link>
          ))}</p>}

          <div
            className="article-content"
            style={{ fontFamily: 'var(--font-lora)', lineHeight: '1.8', color: 'var(--ink)' }}
            dangerouslySetInnerHTML={{ __html: formatArticleContent(article.content.replace(/\n/g, '<br />'), article.title) }}
          />

          {/* Bloco de Autoria / EEAT (Estrutura técnica preparada) */}
          {author && (
            <div style={{ marginTop: '40px', padding: '24px', borderTop: '1px solid var(--border)', background: 'var(--warm)', borderRadius: '4px', display: 'flex', gap: '20px', alignItems: 'center' }}>
              {author.avatarUrl ? (
                <img 
                  src={author.avatarUrl} 
                  alt={author.name} 
                  style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }} 
                />
              ) : (
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#fff', flexShrink: 0 }}>
                  ✍️
                </div>
              )}
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800 }}>
                  {author.name}
                </h4>
                {author.bio && (
                  <p style={{ margin: '6px 0 10px 0', fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.5', fontFamily: 'var(--font-lora)', fontStyle: 'italic' }}>
                    {author.bio}
                  </p>
                )}
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {author.aboutUrl && (
                    <Link href={author.aboutUrl} style={{ color: 'var(--red)', textDecoration: 'none' }}>
                      Sobre o Autor
                    </Link>
                  )}
                  {author.socials?.twitter && (
                    <a href={author.socials.twitter} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none' }}>
                      Twitter / X
                    </a>
                  )}
                  {author.socials?.instagram && (
                    <a href={author.socials.instagram} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none' }}>
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="col-side" style={{ padding: '20px', background: 'var(--warm)' }}>
          <div className="widget" style={{ padding: '20px', background: 'var(--warm)' }}>
            <h4 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.2rem', marginBottom: '10px' }}>Dados do Artigo</h4>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>✍️ Autor: {authorName}</div>
              <div>📅 {dateLabel}: {dateText}</div>
              {editedAt && <div>🔄 Atualizado em: <time dateTime={editedAt.toISOString()}>{formatEditorialDateTime(editedAt)}</time></div>}
              <div>👁️ Visualizações: {views ?? article.views}</div>
              <div>⏱️ Tempo de leitura: {article.readTime}</div>
            </div>
          </div>

          <div className="widget">
            <div className="wid-head" style={{ fontFamily: 'var(--font-bebas)' }}>Artigos sugeridos</div>
            <div className="wid-body">
              {recent.map((rec) => (
                <Link href={`/artigo/${encodeURIComponent(rec.slug)}`} prefetch={false} key={rec.id} style={{ display: 'block', padding: '10px 0', borderBottom: '1px solid var(--border)', textDecoration: 'none', color: 'inherit' }}>
                  <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--red)' }}>{rec.category}</span>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, margin: '2px 0 0 0' }}>{rec.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
