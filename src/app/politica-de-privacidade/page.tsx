import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';

export const metadata = websiteMetadata(
  '/politica-de-privacidade',
  'Política de Privacidade — FuturoAgora.tech',
  'Entenda quais dados são usados no FuturoAgora.tech, para que servem e como solicitar informações sobre sua privacidade.',
);

export default function PoliticaPrivacidadePage() {
  return (
    <div className="page" style={{ marginTop: '40px', maxWidth: '800px', background: '#fff', padding: '30px', border: '2.5px solid var(--ink)', borderRadius: '6px', marginBottom: '40px' }}>
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginTop: '20px', marginBottom: '20px' }}>
        Política de Privacidade
      </h1>
      <div style={{ lineHeight: '1.8', fontSize: '1rem', color: 'var(--ink)' }}>
        
        <p style={{ marginBottom: '15px' }}>Última revisão: dezembro de 2026.</p>
        <h2 style={{ fontSize: '1.2rem' }}>Responsável pelo tratamento</h2>
        <p style={{ marginBottom: '15px' }}>
          O FuturoAgora.tech é mantido por Douglas Marques, pessoa física, responsável pelo site e pelo tratamento dos dados descritos nesta política. Contato: <a href="mailto:contato@futuroagora.tech">contato@futuroagora.tech</a>.
        </p>
        <h2 style={{ fontSize: '1.2rem' }}>Dados e finalidades</h2>
        <ul style={{ paddingLeft: '20px', marginBottom: '15px' }}>
          <li><strong>Newsletter:</strong> quando você solicita a inscrição pelo portal, seu e-mail é enviado ao MailerLite, que recebe o cadastro e envia as mensagens. Você pode cancelar a inscrição pelo link de descadastro dos e-mails.</li>
          <li><strong>Contato:</strong> o formulário prepara uma mensagem no seu aplicativo de e-mail. Se você enviá-la, a redação recebe as informações que você incluir para responder ao pedido. Se preferir o WhatsApp, a conversa ocorre nesse serviço.</li>
          <li><strong>Operação do portal:</strong> a infraestrutura de hospedagem pode processar dados técnicos, como IP e informações do navegador, para atender às requisições. O portal registra um total de visualizações por matéria.</li>
          <li><strong>Publicidade:</strong> usamos Google AdSense para exibir anúncios. O Google pode processar identificadores, cookies e informações de navegação para veiculação e medição de publicidade, conforme as configurações aplicáveis.</li>
        </ul>
        <h2 style={{ fontSize: '1.2rem' }}>Cookies publicitários e anúncios personalizados</h2>
        <ul style={{ paddingLeft: '20px', marginBottom: '15px' }}>
          <li>Fornecedores terceiros, incluindo o Google, usam cookies para exibir anúncios com base em visitas anteriores do usuário a este e a outros sites.</li>
          <li>Com os cookies de publicidade, o Google e seus parceiros podem exibir anúncios com base nas visitas a este site e a outros sites na internet. Terceiros também podem ler e gravar cookies no seu navegador ou usar web beacons e endereços IP para coletar informações em decorrência da exibição de anúncios.</li>
          <li>Você pode desativar a publicidade personalizada nas <a href="https://myadcenter.google.com/">configurações de anúncios do Google</a> e desativar cookies de publicidade personalizada de fornecedores terceiros em <a href="https://www.aboutads.info/">www.aboutads.info</a>. Saiba mais sobre <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR">como o Google usa dados de sites parceiros</a>.</li>
          <li>Os anúncios são exibidos apenas na página inicial, nas listagens de notícias, nas categorias e nos artigos. As páginas institucionais e o painel administrativo não carregam anúncios.</li>
        </ul>
        <h2 style={{ fontSize: '1.2rem' }}>Serviços de terceiros</h2>
        <p style={{ marginBottom: '15px' }}>
          Os serviços de hospedagem, inscrição por e-mail e publicidade processam dados para as finalidades acima. Veja as políticas do <a href="https://www.mailerlite.com/legal/privacy-policy">MailerLite</a> e do <a href="https://policies.google.com/privacy?hl=pt-BR">Google</a>. Consulte a <Link prefetch={false} href="/politica-de-cookies">Política de Cookies</Link> para conhecer os controles disponíveis.
        </p>
        <h2 style={{ fontSize: '1.2rem' }}>Direitos e contato</h2>
        <p style={{ marginBottom: '15px' }}>
          Para saber como solicitar informações, corrigir dados ou pedir a revogação de consentimento quando aplicável, consulte a <Link prefetch={false} href="/lgpd">página sobre a LGPD</Link> ou escreva para <a href="mailto:contato@futuroagora.tech">contato@futuroagora.tech</a>.
        </p>
      </div>
    </div>
  );
}
