import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';

export const metadata = websiteMetadata(
  '/anuncie-aqui',
  'Anuncie Conosco — FuturoAgora.tech',
  'Formatos de publicidade e conteúdo patrocinado no FuturoAgora.tech, sempre identificados como tal e separados do conteúdo editorial.',
);

export default function AnuncieAquiPage() {
  return (
    <div className="page" style={{ marginTop: '40px', maxWidth: '800px', background: '#fff', padding: '30px', border: '2.5px solid var(--ink)', borderRadius: '6px', marginBottom: '40px' }}>
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '3rem', marginTop: '20px', marginBottom: '10px' }}>
        Anuncie Conosco
      </h1>
      <p style={{ lineHeight: '1.6', fontSize: '1rem', color: 'var(--muted)', marginBottom: '30px' }}>
        Conecte sua marca, produto ou serviço aos leitores do FuturoAgora.tech, interessados em inteligência artificial, tecnologia, inovação e ciência.
      </p>
      
      <div style={{ lineHeight: '1.8', fontSize: '1rem', color: 'var(--ink)' }}>
        <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          Por que anunciar no FuturoAgora.tech?
        </h2>
        <p style={{ marginBottom: '15px' }}>
          O FuturoAgora.tech publica notícias e explicações sobre inteligência artificial, tecnologia e ciência em linguagem simples, para o público brasileiro. Dados de audiência podem ser solicitados pelo e-mail abaixo; quando disponíveis, são informados com a fonte e o período de referência.
        </p>
        <p style={{ marginBottom: '20px' }}>
          Os anúncios do Google AdSense aparecem apenas na página inicial, nas listagens, nas categorias e nos artigos; as páginas institucionais não exibem anúncios. Publicidade e conteúdo patrocinado nunca interferem na pauta nem nas conclusões dos artigos editoriais.
        </p>

        <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          Formatos de Parceria e Publicidade
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '15px' }}>
          <div style={{ padding: '15px', background: 'var(--warm)', border: '2px solid var(--ink)', borderRadius: '4px' }}>
            <h3 style={{ fontWeight: 'bold', fontSize: '1.05rem', marginBottom: '5px' }}>📝 Conteúdo patrocinado</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
              Artigos, análises de ferramentas ou estudos de caso pagos por uma empresa ou instituição. São publicados com o rótulo “Conteúdo patrocinado” no topo, o nome de quem patrocinou e links marcados como patrocinados (rel="sponsored"), conforme a <Link prefetch={false} href="/politica-editorial">Política Editorial</Link>. O conteúdo patrocinado não é apresentado como reportagem independente.
            </p>
          </div>

          <div style={{ padding: '15px', background: 'var(--warm)', border: '2px solid var(--ink)', borderRadius: '4px' }}>
            <h3 style={{ fontWeight: 'bold', fontSize: '1.05rem', marginBottom: '5px' }}>🖼️ Banners publicitários</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
              Espaços no topo do site ou na barra lateral, identificados com o rótulo “Publicidade” e separados do conteúdo editorial.
            </p>
          </div>

          <div style={{ padding: '15px', background: 'var(--warm)', border: '2px solid var(--ink)', borderRadius: '4px' }}>
            <h3 style={{ fontWeight: 'bold', fontSize: '1.05rem', marginBottom: '5px' }}>📬 Patrocínio de Newsletter</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
              Quando houver envio do boletim por e-mail, inserção de banner ou texto promocional para os leitores cadastrados, sempre identificada como publicidade.
            </p>
          </div>
        </div>

        <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '35px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>
          Solicite informações
        </h2>
        <p style={{ marginBottom: '20px' }}>
          Os formatos e valores são combinados caso a caso. Não aceitamos patrocínio condicionado à cobertura editorial nem pedidos para ocultar a natureza paga de um conteúdo.
        </p>
        
        <div style={{ background: 'var(--gold)', padding: '25px', border: '2px solid var(--ink)', borderRadius: '4px', textAlign: 'center', margin: '30px 0' }}>
          <h3 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.6rem', marginBottom: '10px' }}>Fale com a redação</h3>
          <p style={{ fontSize: '0.95rem', marginBottom: '20px', fontWeight: 500 }}>
            Para solicitar valores, dados de audiência disponíveis ou propor um formato, envie um e-mail para:
          </p>
          <p style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '20px' }}>
            📧 contato@futuroagora.tech
          </p>
          <Link prefetch={false} href="/contato" style={{ background: 'var(--ink)', color: 'var(--paper)', textDecoration: 'none', padding: '10px 20px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', display: 'inline-block', border: '2px solid var(--ink)' }}>
            Ir para Formulário de Contato →
          </Link>
        </div>
      </div>
    </div>
  );
}
