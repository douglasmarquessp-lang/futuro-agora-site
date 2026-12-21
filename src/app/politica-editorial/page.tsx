import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';
import { InstitutionalPage, List, P, Section } from '../../components/institutional-page';

export const metadata = websiteMetadata(
  '/politica-editorial',
  'Política Editorial — FuturoAgora.tech',
  'Como o FuturoAgora.tech escolhe, apura, escreve, ilustra e atualiza as notícias sobre inteligência artificial, tecnologia e ciência.',
);

export default function PoliticaEditorialPage() {
  return (
    <InstitutionalPage
      title="Política Editorial"
      intro="Esta página explica como as notícias do FuturoAgora.tech são escolhidas, apuradas, escritas, ilustradas e atualizadas."
    >
      <Section title="Quem responde pelo conteúdo">
        <P>
          O responsável editorial do FuturoAgora.tech é <strong>Douglas Marques</strong>, que assina os artigos publicados com
          seu nome e responde pelas decisões de publicação, correção e remoção de conteúdo. Contato da redação:{' '}
          <strong>contato@futuroagora.tech</strong> ou pelo <Link href="/contato">formulário de contato</Link>.
        </P>
      </Section>

      <Section title="O que publicamos">
        <P>
          Notícias e explicações sobre inteligência artificial, tecnologia, ciência, espaço, games e inovação no Brasil.
          Cada texto deve informar o leitor sobre um fato verificável, com contexto suficiente para entender por que ele importa.
        </P>
      </Section>

      <Section title="Apuração e fontes">
        <List items={[
          'Damos preferência a fontes primárias: comunicados oficiais, documentos de governo, artigos científicos, relatórios de empresas e declarações públicas das pessoas envolvidas.',
          'Quando a informação vem de outro veículo, citamos o veículo e incluímos o link para a reportagem original.',
          'Números, datas, nomes e citações devem ter fonte identificável no texto. O que não conseguimos confirmar é retirado ou apresentado claramente como não confirmado, com a atribuição a quem fez a afirmação.',
          'Não publicamos citações, fontes, estatísticas ou datas inventadas.',
          'Projeções e estimativas são apresentadas como tais, com a origem e a data em que foram feitas.',
        ]} />
      </Section>

      <Section title="Títulos, resumos e linguagem">
        <List items={[
          'O título deve descrever com precisão o que o texto mostra, sem exagero, sem promessa que o texto não cumpre e sem superlativos que não estejam atribuídos a uma fonte.',
          'Opinião e análise são identificadas como tais e separadas do relato dos fatos.',
          'Linguagem simples e direta, sem jargão desnecessário.',
        ]} />
      </Section>

      <Section title="Datas">
        <P>
          Cada artigo mostra a data de publicação e, quando houver alteração relevante, a data da última atualização.
          Artigos antigos cuja data original não pode ser comprovada exibem a data de cadastro no site, identificada como tal.
        </P>
      </Section>

      <Section title="Imagens">
        <List items={[
          'Toda imagem deve ter origem, autor e licença conhecidos, e o crédito é exibido junto à imagem.',
          'Usamos material oficial de divulgação, imagens de domínio público ou com licença que permita o uso, e bancos de imagens dentro das condições de cada licença.',
          'Imagens ilustrativas que não mostram o fato noticiado são identificadas como ilustração. Imagens geradas por inteligência artificial levam aviso explícito e nunca são usadas para representar pessoas reais ou fatos como se fossem registros.',
        ]} />
      </Section>

      <Section title="Independência, publicidade e conteúdo patrocinado">
        <P>
          O site é mantido com publicidade exibida pelo Google AdSense. Os anúncios são escolhidos pelo sistema do Google e não
          interferem na pauta nem no conteúdo dos artigos. Conteúdo pago por uma empresa ou instituição só é publicado com o
          rótulo <strong>“Conteúdo patrocinado”</strong>, a identificação de quem patrocinou e links marcados como patrocinados.
          Veja também <Link href="/anuncie-aqui">Anuncie aqui</Link>.
        </P>
      </Section>

      <Section title="Uso de inteligência artificial">
        <P>
          As regras de uso de ferramentas de IA na produção do site estão em{' '}
          <Link href="/transparencia-ia">Transparência sobre Uso de IA</Link>.
        </P>
      </Section>

      <Section title="Correções">
        <P>
          Erros são corrigidos de forma visível, conforme a <Link href="/politica-de-correcoes">Política de Correções</Link>.
        </P>
      </Section>
    </InstitutionalPage>
  );
}
