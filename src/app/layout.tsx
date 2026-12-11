import './globals.css';
import { Bebas_Neue, Plus_Jakarta_Sans, Lora } from 'next/font/google';
import { db } from '../lib/db';
import Link from 'next/link';
import { RSS_ALTERNATE, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '../lib/site-seo';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { types: RSS_ALTERNATE },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tickerArticles = await db.article.findMany({
    where: { published: true },
    take: 5,
    orderBy: { createdAt: 'desc' },
  }).catch(() => []);

  const tickerItems = tickerArticles.length > 0 
    ? tickerArticles.map(a => a.title)
    : [
        "Google I/O 2026 — IA por voz chega ao Gmail e Docs",
        "Microsoft lança 3 modelos próprios de IA contra OpenAI",
        "Brasil anuncia plano de R$ 23 bilhões em Inteligência Artificial"
      ];

  const newsletterUrl = "https://preview.mailerlite.io/forms/2490045/192095157590426882/share";

  // GERAÇÃO DE DATA AUTOMÁTICA EM TEMPO REAL
  const currentDate = new Date();
  const formattedMonth = currentDate.toLocaleDateString('pt-BR', { month: 'long' });
  const capitalizedMonth = formattedMonth.charAt(0).toUpperCase() + formattedMonth.slice(1);
  const dynamicDateStr = `📅 ${capitalizedMonth} de ${currentDate.getFullYear()}`;

  return (
    <html lang="pt-BR" className={`${bebasNeue.variable} ${plusJakartaSans.variable} ${lora.variable}`}>
      <body style={{ fontFamily: 'var(--font-jakarta)' }}>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9706420346764793" crossOrigin="anonymous"></script>
        
        {/* LETREIRO DINÂMICO COM DATA AUTOMÁTICA */}
        <div className="topbar">
          <span className="topbar-date">{dynamicDateStr}</span>
          <div className="topbar-scroll">
            <div className="ticker-wrap">
              {tickerItems.map((text, idx) => (
                <span key={idx}>
                  <span style={{ color: 'var(--red)', marginRight: '8px' }}>•</span>{text}
                </span>
              ))}
              {tickerItems.map((text, idx) => (
                <span key={`rep-${idx}`} aria-hidden="true">
                  <span style={{ color: 'var(--red)', marginRight: '8px' }}>•</span>{text}
                </span>
              ))}
            </div>
          </div>
          <span className="topbar-right">🔴 AO VIVO</span>
        </div>

        {/* NAV */}
        <nav>
          <div className="nav-wrap">
            <div className="logo">
              <div className="logo-mark">⚡</div>
              <div className="logo-name" style={{ fontFamily: 'var(--font-bebas)' }}>
                Futuro<em>Agora</em>.tech
              </div>
            </div>
            
            <ul className="nav-links">
              <li><Link href="/">Início</Link></li>
              <li><Link href="/?cat=Inteligência Artificial">🤖 Inteligência Artificial</Link></li>
              <li><Link href="/?cat=Tecnologia">💻 Tecnologia</Link></li>
              <li><Link href="/?cat=Ciência">🌌 Ciência e Espaço</Link></li>
              <li><Link href="/?cat=Inovação">💡 Inovação</Link></li>
              <li><Link href="/?cat=Games">🎮 Games</Link></li>
              <li><Link href="/?cat=Brasil">🇧🇷 Brasil</Link></li>
            </ul>

            <div className="nav-right">
              <Link href="/pesquisa" className="btn-srch" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
                🔍
              </Link>
              <a href={newsletterUrl} target="_blank" className="btn-nl" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                Newsletter
              </a>
            </div>
          </div>
        </nav>

        {/* BARRA DESLIZANTE DO CELULAR */}
        <div className="cat-strip">
          <div className="cat-inner">
            <Link href="/" className="cat-pill fire">🔥 Em Alta</Link>
            <Link href="/?cat=Inteligência Artificial" className="cat-pill">🤖 Inteligência Artificial</Link>
            <Link href="/?cat=Tecnologia" className="cat-pill">💻 Tecnologia</Link>
            <Link href="/?cat=Ciência" className="cat-pill">🌌 Ciência e Espaço</Link>
            <Link href="/?cat=Inovação" className="cat-pill">💡 Inovação</Link>
            <Link href="/?cat=Games" className="cat-pill">🎮 Games</Link>
            <Link href="/?cat=Brasil" className="cat-pill">🇧🇷 Brasil</Link>
          </div>
        </div>

        {children}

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
                <a href="https://x.com/DouglasMarkes1" target="_blank" className="soc-btn">𝕏</a>
                <a href="https://www.facebook.com/share/1HBmFNkcdU/" target="_blank" className="soc-btn">f</a>
                <a href="https://www.instagram.com/futuroagora.tech" target="_blank" className="soc-btn">📸</a>
                <a href="https://youtube.com/@cienciatecnologia8897" target="_blank" className="soc-btn">▶</a>
                <a href="https://wa.me/5511933320948" target="_blank" className="soc-btn">💬</a>
              </div>
            </div>
            
            <div className="fc">
              <div className="f-col-ttl">Categorias</div>
              <ul className="f-links">
                <li><Link href="/?cat=Inteligência Artificial">🤖 Inteligência Artificial</Link></li>
                <li><Link href="/?cat=Tecnologia">💻 Tecnologia</Link></li>
                <li><Link href="/?cat=Ciência">🌌 Ciência e Espaço</Link></li>
                <li><Link href="/?cat=Inovação">💡 Inovação</Link></li>
                <li><Link href="/?cat=Games">🎮 Games</Link></li>
                <li><Link href="/?cat=Brasil">🇧🇷 Brasil</Link></li>
              </ul>
            </div>

            <div className="fc">
              <div className="f-col-ttl">Site</div>
              <ul className="f-links">
                <li><Link href="/sobre-nos">Sobre nós</Link></li>
                <li><Link href="/contato">Contato</Link></li>
                <li><a href={newsletterUrl} target="_blank">Newsletter</a></li>
                <li><Link href="/anuncie-aqui">Anuncie aqui</Link></li>
              </ul>
            </div>
            <div className="fc">
              <div className="f-col-ttl">Legal</div>
              <ul className="f-links">
                <li><Link href="/politica-de-privacidade">Política de Privacidade</Link></li>
                <li><Link href="/termos-de-uso">Termos de Uso</Link></li>
                <li><Link href="/politica-de-cookies">Política de Cookies</Link></li>
                <li><Link href="/lgpd">LGPD</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bot">
            <span>© 2026 FuturoAgora.tech — Todos os direitos reservados · Feito no Brasil</span>
            <div className="f-badges">
              <div className="fbadge">SSL</div>
              <div className="fbadge">LGPD</div>
              <div className="fbadge">GOOGLE NEWS</div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
