import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';
import { InstitutionalPage, List, P, Section } from '../../components/institutional-page';

export const metadata = websiteMetadata(
  '/transparencia-ia',
  'Transparência sobre Uso de IA — FuturoAgora.tech',
  'Como o FuturoAgora.tech usa ferramentas de inteligência artificial na produção de textos e imagens, e como esse uso é indicado ao leitor.',
);

export default function TransparenciaIaPage() {
  return (
    <InstitutionalPage
      title="Transparência sobre Uso de IA"
      intro="Escrevemos sobre inteligência artificial e também usamos algumas dessas ferramentas. Esta página explica onde, como e com quais limites."
    >
      <Section title="Princípio">
        <P>
          Ferramentas de IA podem apoiar o trabalho, mas não substituem a apuração nem a responsabilidade editorial.
          Todo conteúdo publicado é revisado e assumido pelo responsável editorial, <strong>Douglas Marques</strong>.
        </P>
      </Section>

      <Section title="Onde a IA pode ser usada">
        <List items={[
          'Apoio à pesquisa e à organização de informações, sempre conferidas nas fontes originais antes da publicação.',
          'Tradução e resumo de documentos em outros idiomas, com conferência do trecho original quando ele for citado.',
          'Revisão de ortografia, clareza e tamanho de títulos e descrições.',
          'Criação de imagens ilustrativas, quando não houver foto ou material oficial adequado.',
        ]} />
      </Section>

      <Section title="Onde a IA não é usada">
        <List items={[
          'Para inventar fatos, fontes, citações, números ou datas.',
          'Para criar imagens que pareçam fotos de pessoas reais ou registros de acontecimentos.',
          'Para publicar textos sem revisão humana.',
        ]} />
      </Section>

      <Section title="Como o leitor é informado">
        <List items={[
          <>Imagens geradas por IA trazem o aviso <strong>“Imagem ilustrativa gerada por IA”</strong> na legenda ou no crédito.</>,
          'Quando um texto tiver trechos produzidos com ajuda substancial de IA (por exemplo, a tradução de um documento extenso), isso é informado no próprio artigo.',
          <>Se você encontrar um erro em um conteúdo produzido com apoio de IA, ele é tratado como qualquer outro erro, conforme a <Link href="/politica-de-correcoes">Política de Correções</Link>.</>,
        ]} />
      </Section>

      <Section title="Veja também">
        <P>
          <Link href="/politica-editorial">Política Editorial</Link> · <Link href="/politica-de-correcoes">Política de Correções</Link>
        </P>
      </Section>
    </InstitutionalPage>
  );
}
