import { imagemNaPagina } from '../lib/site-seo';
import { MiniaturaAdaptavel } from './imagem-adaptavel';

export function ArticleThumbnail({ imageUrl, emoji }: { imageUrl?: string | null; emoji: string }) {
  const src = imagemNaPagina(imageUrl);
  if (!src) return <div className="art-thumb th2" aria-hidden="true">{emoji}</div>;
  return <MiniaturaAdaptavel src={src} />;
}
