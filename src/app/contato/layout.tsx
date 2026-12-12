import { websiteMetadata } from '../../lib/site-seo';

export const metadata = websiteMetadata(
  '/contato',
  'Contato — FuturoAgora.tech',
  'Fale com a equipe do FuturoAgora.tech. Envie suas dúvidas, sugestões de pauta, propostas comerciais ou feedback.',
);

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
