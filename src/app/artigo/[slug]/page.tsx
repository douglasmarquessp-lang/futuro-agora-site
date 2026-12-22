import { EditorialAds } from '../../../components/editorial-ads';
import { db } from '../../../lib/db';
import { getArticleCms, relatedArticles, resolveArticleRedirect } from '../../../lib/article-cms';
import { getEditorialReview } from '../../../lib/editorial-review';
import { getCorrectionNotes } from '../../../lib/correction-notes';
import { AI_IMAGE_NOTICE, correctionJsonLd, markSponsoredLinks, publicSources, sourceLabel } from '../../../lib/editorial-checklist';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { cache } from 'react';
import { articleUrl, imageAppearsInContent, INDEXABLE_ROBOTS, ORGANIZATION_ID, RSS_ALTERNATE, SITE_LOGO, SITE_LOGO_SIZE, SITE_NAME, SITE_URL, imagemNaPagina, socialImage } from '../../../lib/site-seo';
import { dimensoesDaCapa } from '../../../lib/capa-dimensoes';
import { articleDescription } from '../../../lib/article-summary';
import { authorJsonLd, authorProfile } from '../../../lib/authors';
import { sanitizeArticleHtml } from '../../../lib/article-html';
import { getArticleEditorialDates } from '../../../lib/article-editorial';
import { ArticleViews } from '../../../components/article-views';
import { serializeJsonLd } from '../../../lib/json-ld';
import { categoryForName, categoryPath } from '../../../lib/categories';
import { formatEditorialDate, formatEditorialDateTime } from '../../../lib/editorial-dates';

// Artigo em cache (ISR). O painel invalida todos os artigos ao salvar, publicar, despublicar ou excluir;
// o tempo abaixo é só uma rede de segurança. As visualizações são contadas pelo navegador (ArticleViews).
export const revalidate = 86400;

// Lista vazia: nenhum artigo é gerado no build (os previews não têm banco); cada um entra no cache no primeiro acesso.
export function generateStaticParams() {
  return [];
}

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
  const description = articleDescription(article);
  const url = articleUrl(article.slug);
  const cover = socialImage(article.imageUrl);
  // Mesma imagem da página, com as dimensões reais quando é uma capa enviada pelo painel.
  const dims = cover ? await dimensoesDaCapa(article.imageUrl) : null;
  const images = [{ url: cover || SITE_LOGO, alt: cover ? cms?.imageAlt || article.title : SITE_NAME, ...(dims ?? {}) }];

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
    robots: INDEXABLE_ROBOTS,
  };
}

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

  const [{ publishedAt, editedAt }, cms, { review }, { notes: corrections }] = await Promise.all([
    getArticleEditorialDates(article.id), getArticleCms(article.id), getEditorialReview(article.id), getCorrectionNotes(article.id),
  ]);
  // Publicação confirmada; sem ela, a data de cadastro com rótulo próprio (nunca apresentada como publicação).
  const displayDate = publishedAt ?? article.createdAt;
  const dateLabel = publishedAt ? 'Publicado em' : 'Cadastrado em';
  const dateText = publishedAt ? formatEditorialDateTime(publishedAt) : formatEditorialDate(article.createdAt);
  const { profile: author } = authorProfile(article.authorName);
  const authorName = author.name;

  const recent = await relatedArticles(article, cms?.tags ?? []);

  // Geração de dados estruturados JSON-LD do tipo NewsArticle com dados 100% reais do banco
  const canonicalUrl = articleUrl(article.slug);
  const description = articleDescription(article);
  const cover = socialImage(article.imageUrl);
  // Na página a capa do próprio site é relativa (cada ambiente lê do próprio banco); nos metadados, absoluta.
  const capaPagina = imagemNaPagina(article.imageUrl);
  const dimsCapa = cover ? await dimensoesDaCapa(article.imageUrl) : null;
  // Categorias fora da lista permanente (acervo antigo) apontam para a listagem geral.
  const category = categoryForName(article.category);
  const categoryHref = category ? categoryPath(category.slug) : '/noticias';
  const categoryName = category?.name ?? 'Notícias';
  const categoryUrl = `${SITE_URL}${categoryHref}`;

  // Fontes cadastradas na revisão editorial (painel); exibidas ao fim do artigo e citadas no JSON-LD.
  const sources = publicSources(review?.sources);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    'headline': article.title,
    ...(description ? { description } : {}),
    ...(cover ? { image: [{
      '@type': 'ImageObject', url: cover,
      ...(dimsCapa ? { width: dimsCapa.width, height: dimsCapa.height } : {}),
      ...(cms?.caption ? { caption: cms.caption } : {}),
      ...(cms?.credit ? { creditText: cms.credit } : {}),
    }] } : {}),
    'url': canonicalUrl,
    'inLanguage': 'pt-BR',
    'articleSection': categoryName,
    ...(cms?.tags?.length ? { keywords: cms.tags } : {}),
    ...(sources.length ? { citation: sources } : {}),
    ...(corrections.length ? { correction: correctionJsonLd(corrections) } : {}),
    'isAccessibleForFree': true,
    ...(publishedAt ? { datePublished: publishedAt.toISOString() } : {}),
    ...(editedAt ? { dateModified: editedAt.toISOString() } : {}),
    author: authorJsonLd(article.authorName),
    'publisher': {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      'name': SITE_NAME,
      'logo': {
        '@type': 'ImageObject',
        'url': SITE_LOGO,
        'width': SITE_LOGO_SIZE,
        'height': SITE_LOGO_SIZE,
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

  // A imagem declarada nos dados estruturados é sempre a mesma exibida ao leitor:
  // a capa aparece no topo, salvo quando o próprio texto já a mostra.
  const aiCover = Boolean(review?.imageAiGenerated);
  const displayCover = cover && (Boolean(cms?.imageAlt || cms?.caption || cms?.credit) || aiCover || !imageAppearsInContent(article.imageUrl, article.content));
  const coverCaption = [cms?.caption, cms?.credit && `Crédito: ${cms.credit}`, aiCover && AI_IMAGE_NOTICE].filter(Boolean).join(' · ');
  const sponsor = review?.sponsored && review.sponsorName?.trim() ? review.sponsorName.trim() : null;
  const contentHtml = formatArticleContent(article.content.replace(/\n/g, '<br />'), article.title);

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
        <Link prefetch={false} href="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Home</Link>
        <span style={{ color: 'var(--red)' }}>/</span>
        <Link prefetch={false} href={categoryHref} style={{ color: 'var(--muted)', textDecoration: 'none' }}>{categoryName}</Link>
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

          {sponsor && <p className="sponsored-label" role="note" style={{ border: '2px solid var(--ink)', background: 'var(--gold)', padding: '10px 14px', fontWeight: 800, marginBottom: '20px' }}>
            Conteúdo patrocinado por {sponsor}. <Link prefetch={false} href="/politica-editorial">Saiba como tratamos conteúdo patrocinado</Link>.
          </p>}
          {/* Sem resumo cadastrado, o bloco não é exibido (nenhum texto é criado no lugar). */}
          {article.excerpt.trim() && <p className="article-excerpt" style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', color: 'var(--muted)', marginBottom: '30px', borderLeft: '3px solid var(--red)', paddingLeft: '15px' }}>
            {article.excerpt}
          </p>}

          {displayCover && capaPagina && <figure className="cms-article-cover">
            {/* Com dimensões conhecidas, a moldura já nasce na proporção real (sem salto de layout) e a imagem aparece
                inteira, limitada em altura; sem elas (capa externa), moldura 16:9 até carregar e imagem inteira, contida. */}
            <div className="capa-materia" data-dimensoes={dimsCapa ? 'sim' : 'nao'}
              style={dimsCapa ? ({ '--razao': dimsCapa.width / dimsCapa.height } as React.CSSProperties) : undefined}>
              <img src={capaPagina} alt={cms?.imageAlt || article.title} decoding="async" fetchPriority="high"
                {...(dimsCapa ? { width: dimsCapa.width, height: dimsCapa.height } : {})} />
            </div>
            {coverCaption && <figcaption>{coverCaption}</figcaption>}
          </figure>}
          {Boolean(cms?.tags.length) && <p className="cms-article-tags">{cms.tags.map((tag) => (
            <Link prefetch={false} key={tag} href={`/pesquisa?q=${encodeURIComponent(tag)}`}>{tag}</Link>
          ))}</p>}

          <div
            className="article-content"
            style={{ fontFamily: 'var(--font-lora)', lineHeight: '1.8', color: 'var(--ink)' }}
            dangerouslySetInnerHTML={{ __html: sponsor ? markSponsoredLinks(contentHtml) : contentHtml }}
          />

          {corrections.length > 0 && (
            <section className="article-corrections" aria-labelledby="correcoes-titulo" style={{ marginTop: '32px', padding: '16px', borderLeft: '4px solid var(--accent, #c00)', background: 'var(--warm)' }}>
              <h2 id="correcoes-titulo" style={{ fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 10px' }}>Correções e atualizações</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>
                {corrections.map((item) => (
                  <li key={String(item.id)} style={{ marginBottom: '8px' }}>
                    <time dateTime={item.correctedAt.toISOString()}>{formatEditorialDate(item.correctedAt)}</time>: {item.note}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', margin: '8px 0 0' }}>
                Saiba como corrigimos erros na <a href="/politica-de-correcoes">Política de Correções</a>.
              </p>
            </section>
          )}

          {sources.length > 0 && (
            <section className="article-sources" aria-labelledby="fontes-titulo" style={{ marginTop: '32px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
              <h2 id="fontes-titulo" style={{ fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 10px' }}>Fontes e referências</h2>
              <ol style={{ paddingLeft: '20px', fontSize: '0.85rem', lineHeight: 1.6, overflowWrap: 'anywhere' }}>
                {sources.map((source) => (
                  <li key={source}><a href={source} rel={sponsor ? 'noopener noreferrer sponsored' : 'noopener noreferrer'}>{sourceLabel(source)}</a></li>
                ))}
              </ol>
            </section>
          )}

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
                <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800 }}>
                  {author.name}
                </p>
                {author.bio && (
                  <p style={{ margin: '6px 0 10px 0', fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.5', fontFamily: 'var(--font-lora)', fontStyle: 'italic' }}>
                    {author.bio}
                  </p>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 12px', whiteSpace: 'nowrap', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {author.aboutUrl && (
                    <Link prefetch={false} href={author.aboutUrl} style={{ color: 'var(--red)', textDecoration: 'none' }}>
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
            <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.2rem', marginBottom: '10px' }}>Dados do Artigo</h2>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>✍️ Autor: {authorName}</div>
              <div>📅 {dateLabel}: {dateText}</div>
              {editedAt && <div>🔄 Atualizado em: <time dateTime={editedAt.toISOString()}>{formatEditorialDateTime(editedAt)}</time></div>}
              <div>👁️ Visualizações: <ArticleViews articleId={article.id} initial={article.views} /></div>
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
