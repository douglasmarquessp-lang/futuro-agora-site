import { HOMOLOGACAO } from '../lib/homologacao';

export function EditorialAds() {
  // Homologação: nenhum script de anúncio, para não gerar impressões nem cliques reais.
  if (HOMOLOGACAO) return null;
  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9706420346764793"
      crossOrigin="anonymous"
    />
  );
}
