import { normalizeImageUrl } from '../lib/site-seo';

export function ArticleThumbnail({ imageUrl, emoji }: { imageUrl?: string | null; emoji: string }) {
  if (!imageUrl) return <div className="art-thumb th2" aria-hidden="true">{emoji}</div>;
  return <img className="art-thumb article-thumbnail" src={normalizeImageUrl(imageUrl)} alt="" width={86} height={64} loading="lazy" decoding="async" />;
}
