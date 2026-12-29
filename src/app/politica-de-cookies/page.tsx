import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';

export const metadata = websiteMetadata(
  '/politica-de-cookies',
  'Política de Cookies — FuturoAgora.tech',
  'Confira a nossa Política de Cookies e compreenda quais cookies utilizamos e como você pode gerenciar suas preferências no portal FuturoAgora.tech.',
);

export default function PoliticaCookiesPage() {
  return (
    <div className="page" style={{ marginTop: '40px', maxWidth: '800px', background: '#fff', padding: '30px', border: '2.5px solid var(--ink)', borderRadius: '6px', marginBottom: '40px' }}>
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginTop: '20px', marginBottom: '20px' }}>
        Política de Cookies
      </h1>
      
      <div style={{ lineHeight: '1.8', fontSize: '1rem', color: 'var(--ink)' }}>
        <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>
          Última revisão: dezembro de 2026
        </p>
        <p style={{ marginBottom: '15px' }}>
          Cookies e outras formas de armazenamento permitem a um site ou serviço reconhecer um navegador e guardar informações entre acessos.
        </p>
        <h2 style={{ fontSize: '1.2rem' }}>Cookies e serviços do portal</h2>
        <ul style={{ paddingLeft: '20px', marginBottom: '15px' }}>
          <li><strong>Sessão administrativa:</strong> o painel usa um cookie para manter a sessão de pessoas autorizadas e outro, por até 180 dias, para reconhecer o aparelho que já entrou. Leitores não recebem esses cookies.</li>
          <li><strong>Publicidade:</strong> a página inicial, as listagens, as categorias e os artigos carregam o Google AdSense. Fornecedores terceiros, incluindo o Google, usam cookies para exibir anúncios com base em visitas anteriores a este e a outros sites, e para medir os anúncios. As páginas institucionais e o painel não carregam anúncios.</li>
          <li><strong>Serviços externos:</strong> ao abrir o formulário hospedado da newsletter, um link externo ou um conteúdo incorporado, o serviço correspondente pode usar suas próprias tecnologias de armazenamento.</li>
        </ul>
        <h2 style={{ fontSize: '1.2rem' }}>Escolhas de privacidade</h2>
        <p style={{ marginBottom: '15px' }}>
          Quando uma escolha de privacidade for apresentada, use os controles exibidos para registrá-la. O portal não interpreta a continuidade da navegação como consentimento.
        </p>
        <p style={{ marginBottom: '15px' }}>
          Você pode bloquear ou apagar cookies nas configurações do navegador. Para entender o uso de dados na publicidade, consulte <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR">como o Google usa dados de sites parceiros</a> e as <a href="https://myadcenter.google.com/">configurações de anúncios do Google</a>, onde é possível desativar a publicidade personalizada. Cookies de publicidade personalizada de fornecedores terceiros podem ser desativados em <a href="https://www.aboutads.info/">www.aboutads.info</a>.
        </p>
        <p style={{ marginBottom: '15px' }}>
          Consulte a <Link prefetch={false} href="/politica-de-privacidade">Política de Privacidade</Link> ou envie dúvidas para <a href="mailto:contato@futuroagora.tech">contato@futuroagora.tech</a>.
        </p>
      </div>
    </div>
  );
}
