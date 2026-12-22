'use client';

import { useEffect, useRef, useState } from 'react';
import { formaDe, type Forma } from '../lib/imagem-forma';

// Descobre a forma da imagem (vertical, quadrada ou horizontal) quando ela carrega, para capas externas
// cujas dimensões o servidor não conhece. A moldura tem tamanho fixo: a troca de enquadramento não move o layout.
function useForma(inicial?: Forma) {
  const ref = useRef<HTMLImageElement>(null);
  const [forma, setForma] = useState<Forma | undefined>(inicial);
  const medir = () => {
    const img = ref.current;
    if (img?.naturalWidth) setForma(formaDe(img.naturalWidth, img.naturalHeight));
  };
  // A imagem pode terminar de carregar antes da hidratação, sem disparar onLoad no React.
  useEffect(() => { if (ref.current?.complete) medir(); }, []);
  return { ref, forma, medir };
}

// Destaque da home: moldura 16:9. Vertical aparece inteira sobre um fundo desfocado da própria imagem;
// quadrada e horizontal preenchem a moldura, com o corte favorecendo a parte de cima (rostos).
export function CapaDestaque({ src, formaInicial }: { src: string; formaInicial?: Forma }) {
  const { ref, forma, medir } = useForma(formaInicial);
  return (
    <span className="capa-moldura" data-forma={forma ?? 'desconhecida'}>
      <img className="capa-fundo" src={src} alt="" aria-hidden="true" decoding="async" />
      <img ref={ref} className="hero-cover" src={src} alt="" fetchPriority="high" onLoad={medir} />
    </span>
  );
}

// Miniatura das listas (86×64): sempre preenchida; em imagens verticais e quadradas o corte sobe para o terço superior.
export function MiniaturaAdaptavel({ src, formaInicial }: { src: string; formaInicial?: Forma }) {
  const { ref, forma, medir } = useForma(formaInicial);
  return <img ref={ref} className="art-thumb article-thumbnail" data-forma={forma ?? 'desconhecida'} src={src} alt="" width={86} height={64}
    loading="lazy" decoding="async" onLoad={medir} />;
}
