import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';
import { personJsonLd } from '../../lib/authors';
import { serializeJsonLd } from '../../lib/json-ld';

export const metadata = websiteMetadata(
  '/sobre-nos',
  'Sobre Nós — FuturoAgora.tech',
  'Conheça a missão do FuturoAgora.tech, quem responde pelo conteúdo e como entrar em contato com a redação.',
);

export default function SobreNosPage() {
  return (
    <div className="page" style={{ marginTop: '40px', maxWidth: '800px', background: '#fff', padding: '30px', border: '2.5px solid var(--ink)', borderRadius: '6px', marginBottom: '40px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd('Douglas Marques')) }} />
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '3rem', marginTop: '20px', marginBottom: '20px' }}>
        Sobre Nós
      </h1>
      
      <div style={{ lineHeight: '1.8', fontSize: '1.05rem', color: 'var(--ink)' }}>
        <p style={{ marginBottom: '20px', fontSize: '1.1rem', fontWeight: 600, color: 'var(--red-dark)' }}>
          O FuturoAgora.tech é um site brasileiro de notícias e explicações sobre inteligência artificial, tecnologia, ciência, inovação e games, escrito em português para leitores do Brasil.
        </p>
        
        <p style={{ marginBottom: '20px' }}>
          Estamos vivendo em uma das épocas mais aceleradas da história humana. A Inteligência Artificial, a tecnologia de ponta e as novas descobertas científicas estão redesenhando tudo ao nosso redor — o mercado de trabalho, a saúde, a educação e até a forma como nos comunicamos. No entanto, a maioria das notícias sobre esses temas é excessivamente complexa, técnica e distante da realidade da maioria das pessoas.
        </p>
        
        <p style={{ marginBottom: '20px' }}>
          Acreditamos que o acesso ao conhecimento sobre inovação não deve ser restrito a especialistas ou programadores. Foi exatamente por isso que criamos o <strong>FuturoAgora.tech</strong>.
        </p>

        <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          Nossa Missão
        </h2>
        <p style={{ marginBottom: '20px' }}>
          Explicar temas de tecnologia e ciência em linguagem simples e direta, para quem tem ou não conhecimento técnico prévio.
        </p>

        <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          O Que Você Encontra Aqui
        </h2>
        <ul style={{ paddingLeft: '0', listStyleType: 'none', marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <li>🤖 <strong>Inteligência Artificial:</strong> O avanço das IAs e algoritmos explicados sem termos complicados.</li>
          <li>💻 <strong>Tecnologia e Trabalho:</strong> Novidades, gadgets e como as novas ferramentas impactam a sua rotina produtiva.</li>
          <li>⚛️ <strong>Ciência do Futuro:</strong> Descobertas científicas e o que elas significam, explicadas com base nos estudos publicados.</li>
          <li>🇧🇷 <strong>Brasil Tech:</strong> O impacto, as tendências e o avanço da inovação tecnológica no cenário brasileiro.</li>
          <li>🔮 <strong>Tendências:</strong> Visões claras e descomplicadas sobre o que esperar das próximas décadas.</li>
        </ul>

        <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          Nossos Compromissos
        </h2>
        <p style={{ marginBottom: '25px' }}>
          Buscamos informar com base em fontes primárias, citadas com link, e escrever de forma clara, sem jargões desnecessários. Quando erramos, corrigimos de forma visível. As regras estão na <Link prefetch={false} href="/politica-editorial">Política Editorial</Link> e na <Link prefetch={false} href="/politica-de-correcoes">Política de Correções</Link>.
        </p>
        
        <p style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '30px', borderLeft: '4px solid var(--red)', paddingLeft: '15px' }}>
          O futuro está acontecendo agora — e você merece estar por dentro.
        </p>

        <h2 id="douglas-marques" style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          Redação
        </h2>
        <p style={{ marginBottom: '20px' }}>
          O FuturoAgora.tech é mantido por <strong>Douglas Marques</strong>, pessoa física, que é o responsável legal e editorial do site. Ele escreve e assina os artigos publicados com seu nome e responde pelas decisões de publicação, correção e remoção de conteúdo.
        </p>

        <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          Contato
        </h2>
        <p style={{ marginBottom: '12px' }}>
          Para sugerir uma pauta, pedir a correção de uma matéria ou tratar de publicidade, escreva para:
        </p>
        <p style={{ marginBottom: '5px' }}>
          📧 E-mail: <strong>contato@futuroagora.tech</strong>
        </p>
        <p>
          Também é possível usar o <Link prefetch={false} href="/contato">formulário de contato</Link>. Informações sobre anúncios e conteúdo patrocinado estão em <Link prefetch={false} href="/anuncie-aqui">Anuncie aqui</Link>.
        </p>
      </div>
    </div>
  );
}
