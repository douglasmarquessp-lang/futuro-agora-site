import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';

export const metadata = websiteMetadata(
  '/lgpd',
  'Privacidade e LGPD — FuturoAgora.tech',
  'Saiba como solicitar informações e exercer seus direitos previstos na LGPD junto ao FuturoAgora.tech.',
);

export default function LgpdPage() {
  return (
    <div className="page" style={{ marginTop: '40px', maxWidth: '800px', background: '#fff', padding: '30px', border: '2.5px solid var(--ink)', borderRadius: '6px', marginBottom: '40px' }}>
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginTop: '20px', marginBottom: '20px' }}>
        Privacidade e LGPD
      </h1>
      
      <div style={{ lineHeight: '1.8', fontSize: '1rem', color: 'var(--ink)' }}>
        <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>
          Última revisão: dezembro de 2026
        </p>
        <p style={{ marginBottom: '15px' }}>
          A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) prevê direitos em relação ao tratamento de dados pessoais. A <Link prefetch={false} href="/politica-de-privacidade">Política de Privacidade</Link> descreve como o portal usa dados de contato e da newsletter e quais serviços participam da hospedagem e da publicidade.
        </p>
        <h2 style={{ fontSize: '1.2rem' }}>Controlador</h2>
        <p style={{ marginBottom: '15px' }}>
          O controlador dos dados tratados pelo portal é Douglas Marques, pessoa física, responsável legal e editorial do FuturoAgora.tech, que atende às solicitações pelo e-mail <a href="mailto:contato@futuroagora.tech">contato@futuroagora.tech</a>.
        </p>
        <h2 style={{ fontSize: '1.2rem' }}>Seus direitos</h2>
        <ul style={{ paddingLeft: '20px', marginBottom: '15px' }}>
          <li>Solicitar confirmação de tratamento e acesso aos dados.</li>
          <li>Solicitar a correção de dados incompletos, inexatos ou desatualizados.</li>
          <li>Solicitar informações sobre o compartilhamento de dados.</li>
          <li>Solicitar anonimização, bloqueio ou eliminação quando cabível.</li>
          <li>Revogar consentimento nos tratamentos que dependam dele. Na newsletter, use o link de descadastro que acompanha as mensagens.</li>
        </ul>
        <h2 style={{ fontSize: '1.2rem' }}>Solicitações de privacidade</h2>
        <p style={{ marginBottom: '15px' }}>
          Escreva para <a href="mailto:contato@futuroagora.tech">contato@futuroagora.tech</a> e descreva sua solicitação.
        </p>
      </div>
    </div>
  );
}
