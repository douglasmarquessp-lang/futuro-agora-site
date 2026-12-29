import './globals.css';
import { Bebas_Neue, Plus_Jakarta_Sans, Lora } from 'next/font/google';
import { loadTickerArticles } from '../lib/article-list';
import Link from 'next/link';
import { INDEXABLE_ROBOTS, RSS_ALTERNATE, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '../lib/site-seo';
import { CATEGORIES, categoryPath } from '../lib/categories';
import { EDITORIAL_TIME_ZONE } from '../lib/editorial-dates';
import { HOMOLOGACAO, HOMOLOGACAO_AVISO } from '../lib/homologacao';

// As reservas ajustadas que o next/font gera usam só local("Arial") e local("Times New Roman"), ausentes no
// Android e no Linux. Lá o texto aparecia na fonte padrão, com outra largura, e a página pulava quando a fonte
// carregava (CLS 0,47 no artigo piloto). As faces "Reserva" (globals.css) repetem as mesmas métricas sobre
// fontes equivalentes de cada sistema.
const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
  fallback: ['Bebas Neue Reserva'],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  fallback: ['Plus Jakarta Sans Reserva'],
});

const lora = Lora({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
  fallback: ['Lora Reserva', 'Lora Reserva Android'],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { types: RSS_ALTERNATE },
  robots: INDEXABLE_ROBOTS,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tickerArticles = await loadTickerArticles().catch(() => []);

  // Somente manchetes reais do banco. Sem matérias (ou com o banco indisponível), o letreiro fica vazio.
  const tickerItems = tickerArticles.map(a => a.title);

  const newsletterUrl = "https://preview.mailerlite.io/forms/2490045/192095157590426882/share";

  // GERAÇÃO DE DATA AUTOMÁTICA EM TEMPO REAL
  const currentDate = new Date();
  const formattedMonth = currentDate.toLocaleDateString('pt-BR', { month: 'long', timeZone: EDITORIAL_TIME_ZONE });
  const capitalizedMonth = formattedMonth.charAt(0).toUpperCase() + formattedMonth.slice(1);
  const currentYear = currentDate.toLocaleDateString('pt-BR', { year: 'numeric', timeZone: EDITORIAL_TIME_ZONE });
  const dynamicDateStr = `📅 ${capitalizedMonth} de ${currentYear}`;

  return (
    <html lang="pt-BR" className={`${bebasNeue.variable} ${plusJakartaSans.variable} ${lora.variable}`}>
      <body style={{ fontFamily: 'var(--font-jakarta)' }}>
        <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
        {HOMOLOGACAO && <div className="homolog-banner" role="note">{HOMOLOGACAO_AVISO}</div>}
        
        {/* LETREIRO DINÂMICO COM DATA AUTOMÁTICA */}
        <div className="topbar" role="region" aria-label="Últimas notícias">
          <span className="topbar-date">{dynamicDateStr}</span>
          <div className="topbar-scroll" role="group" aria-label="Manchetes recentes" tabIndex={0}>
            <div className="ticker-wrap">
              {tickerItems.map((text, idx) => (
                <span key={idx}>
                  <span aria-hidden="true" style={{ color: 'var(--red-claro)', marginRight: '8px' }}>•</span>{text}
                </span>
              ))}
              {tickerItems.map((text, idx) => (
                <span key={`rep-${idx}`} className="ticker-copia" aria-hidden="true">
                  <span aria-hidden="true" style={{ color: 'var(--red-claro)', marginRight: '8px' }}>•</span>{text}
                </span>
              ))}
            </div>
          </div>
          <span className="topbar-right">Últimas notícias</span>
        </div>

        {/* NAV */}
        <nav aria-label="Principal">
          <div className="nav-wrap">
            <Link prefetch={false} href="/" className="logo" aria-label="FuturoAgora.tech, página inicial">
              <span className="logo-mark" aria-hidden="true">⚡</span>
              <span className="logo-name" style={{ fontFamily: 'var(--font-bebas)' }}>
                Futuro<em>Agora</em>.tech
              </span>
            </Link>
            
            <ul className="nav-links">
              <li><Link prefetch={false} href="/">Início</Link></li>
              {CATEGORIES.map((category) => (
                <li key={category.slug}><Link prefetch={false} href={categoryPath(category.slug)}>{category.emoji} {category.name}</Link></li>
              ))}
            </ul>

            <div className="nav-right">
              <a href="/pesquisa" aria-label="Pesquisar" className="btn-srch" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
                🔍
              </a>
              <a href={HOMOLOGACAO ? '#newsletter-desativada' : newsletterUrl} target={HOMOLOGACAO ? undefined : '_blank'} title={HOMOLOGACAO ? 'Newsletter desativada na homologação' : undefined} className="btn-nl" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                Newsletter
              </a>
            </div>
          </div>
        </nav>

        {/* BARRA DESLIZANTE DO CELULAR */}
        <div className="cat-strip" role="navigation" aria-label="Categorias">
          <div className="cat-inner">
            <Link prefetch={false} href="/" className="cat-pill fire">🔥 Em Alta</Link>
            {CATEGORIES.map((category) => (
              <Link prefetch={false} key={category.slug} href={categoryPath(category.slug)} className="cat-pill">{category.emoji} {category.name}</Link>
            ))}
          </div>
        </div>

        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>

        {/* FOOTER */}
        <footer>
          <div className="footer-top">
            <div className="fc">
              <div className="f-logo" style={{ fontFamily: 'var(--font-bebas)' }}>
                Futuro<em>Agora</em>.tech
              </div>
              <p className="f-desc">
                IA, Tecnologia e Ciência explicados de forma simples para o povo brasileiro. O futuro está acontecendo agora — fique por dentro.
              </p>
              <div className="f-soc">
                <a href="https://x.com/DouglasMarkes1" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="X (Twitter) de Douglas Marques (abre em nova aba)"><span aria-hidden="true">𝕏</span></a>
                <a href="https://www.facebook.com/share/1HBmFNkcdU/" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="Facebook (abre em nova aba)"><span aria-hidden="true">f</span></a>
                <a href="https://www.instagram.com/futuroagora.tech" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="Instagram (abre em nova aba)"><span aria-hidden="true">📸</span></a>
                <a href="https://youtube.com/@cienciatecnologia8897" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="YouTube (abre em nova aba)"><span aria-hidden="true">▶</span></a>
                <a href="https://wa.me/5511933320948" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="WhatsApp (abre em nova aba)"><span aria-hidden="true">💬</span></a>
              </div>
            </div>
            
            <div className="fc">
              <div className="f-col-ttl">Categorias</div>
              <ul className="f-links">
                {CATEGORIES.map((category) => (
                  <li key={category.slug}><Link prefetch={false} href={categoryPath(category.slug)}>{category.emoji} {category.name}</Link></li>
                ))}
              </ul>
            </div>

            <div className="fc">
              <div className="f-col-ttl">Site</div>
              <ul className="f-links">
                <li><a href="/sobre-nos">Sobre nós</a></li>
                <li><a href="/contato">Contato</a></li>
                <li><a href={newsletterUrl} target="_blank">Newsletter</a></li>
                <li><a href="/anuncie-aqui">Anuncie aqui</a></li>
                <li><a href="/politica-editorial">Política Editorial</a></li>
                <li><a href="/politica-de-correcoes">Política de Correções</a></li>
              </ul>
            </div>
            <div className="fc">
              <div className="f-col-ttl">Legal</div>
              <ul className="f-links">
                <li><a href="/politica-de-privacidade">Política de Privacidade</a></li>
                <li><a href="/termos-de-uso">Termos de Uso</a></li>
                <li><a href="/politica-de-cookies">Política de Cookies</a></li>
                <li><a href="/lgpd">LGPD</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bot">
            <span>© 2026 FuturoAgora.tech — Todos os direitos reservados · Feito no Brasil</span>
            <div className="f-badges">
              <div className="fbadge">SSL</div>
              <div className="fbadge">LGPD</div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
