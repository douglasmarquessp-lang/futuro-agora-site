import { db } from '../../../lib/db';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{64}$/.test(id)) return new Response(null, { status: 404 });
  const media = await db.articleMedia.findUnique({ where: { id }, select: { bytes: true } });
  if (!media) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(media.bytes), {
    // O id é o sha256 dos bytes: o conteúdo nunca muda. CDN-Cache-Control deixa a CDN (Vercel ou Netlify) guardar a imagem,
    // e o banco só é lido na primeira requisição de cada região.
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'CDN-Cache-Control': 'public, max-age=31536000, immutable',
      // Netlify: "durable" guarda a imagem no cache compartilhado entre os nós da CDN (a Vercel ignora este cabeçalho).
      'Netlify-CDN-Cache-Control': 'public, durable, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
