import Link from 'next/link';
import { websiteMetadata } from '../../lib/site-seo';
import { InstitutionalPage, List, P, Section } from '../../components/institutional-page';

export const metadata = websiteMetadata(
  '/politica-de-correcoes',
  'Política de Correções — FuturoAgora.tech',
  'Como pedir a correção de uma matéria do FuturoAgora.tech e como erros e atualizações são indicados nos artigos.',
);

export default function PoliticaDeCorrecoesPage() {
  return (
    <InstitutionalPage
      title="Política de Correções"
      intro="Erros acontecem. Quando acontecem aqui, corrigimos de forma visível e explicamos o que mudou."
    >
      <Section title="Como pedir uma correção">
        <P>
          Envie um e-mail para <strong>contato@futuroagora.tech</strong> ou use o <Link prefetch={false} href="/contato">formulário de contato</Link>,
          informando o endereço do artigo, o trecho que considera incorreto e, se possível, a fonte que mostra a informação correta.
          Todo pedido é analisado pelo responsável editorial.
        </P>
      </Section>

      <Section title="Como as correções aparecem">
        <List items={[
          <><strong>Correção:</strong> quando uma informação publicada estava errada (data, número, nome, citação, atribuição), o texto é corrigido e recebe, ao final, uma nota “Correção” com a data e a descrição do que foi alterado.</>,
          <><strong>Atualização:</strong> quando um fato evolui depois da publicação (por exemplo, um lançamento que aconteceu ou uma decisão que mudou), o artigo recebe uma nota “Atualização” com a data, e o texto original deixa claro o que valia na época.</>,
          <><strong>Esclarecimento:</strong> quando o texto estava correto, mas podia induzir a uma interpretação errada, acrescentamos uma nota “Esclarecimento”.</>,
          'Correções de digitação, gramática ou formatação que não mudam o sentido do texto são feitas sem nota.',
          'Sempre que houver alteração relevante, a data “Atualizado em” do artigo é revista.',
        ]} />
      </Section>

      <Section title="O que não fazemos">
        <List items={[
          'Não apagamos um erro sem registrar a correção quando ele alterava o sentido da notícia.',
          'Não mudamos o endereço (slug) de um artigo ao corrigi-lo, para não quebrar links já compartilhados.',
          'Não alteramos a data de publicação para fazer um texto antigo parecer novo.',
        ]} />
      </Section>

      <Section title="Remoção de conteúdo">
        <P>
          Um artigo só é retirado do ar em casos excepcionais, como ordem judicial, risco à segurança de pessoas ou erro que
          não possa ser corrigido, sempre por decisão do responsável editorial. O artigo despublicado deixa de aparecer no site,
          nas listagens, no sitemap e no RSS.
        </P>
      </Section>

      <Section title="Veja também">
        <P>
          <Link prefetch={false} href="/politica-editorial">Política Editorial</Link>
        </P>
      </Section>
    </InstitutionalPage>
  );
}
