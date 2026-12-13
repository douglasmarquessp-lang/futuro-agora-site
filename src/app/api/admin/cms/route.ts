import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { getAdminSession } from '../../../../lib/admin-auth';
import { cmsHtml, wordCount } from '../../../../lib/cms-content';
import { db } from '../../../../lib/db';

const maxUpload = 3_500_000;
const maxStorage = 96 * 1024 * 1024;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin !== new URL(request.url).origin) return Response.json({ error: 'Origem inválida.' }, { status: 403 });
  if (!(await getAdminSession())) return Response.json({ error: 'Sessão encerrada.' }, { status: 401 });

  const size = Number(request.headers.get('content-length'));
  if (!size || size > maxUpload + 8192) return Response.json({ error: 'Envio acima do limite.' }, { status: 413 });
  if (request.headers.get('content-type')?.startsWith('application/json')) {
    if (size > 1_050_000) return Response.json({ error: 'Texto acima do limite.' }, { status: 413 });
    try {
      const { source, format } = await request.json();
      if (typeof source !== 'string' || source.length > 250_000 || !['html', 'markdown', 'legacy'].includes(format)) {
        return Response.json({ error: 'Conteúdo inválido.' }, { status: 400 });
      }
      const html = await cmsHtml(source, format);
      return Response.json({ html, words: wordCount(html) });
    } catch {
      return Response.json({ error: 'Não foi possível preparar o conteúdo.' }, { status: 400 });
    }
  }

  let bytes: Buffer;
  try {
    const form = await request.formData();
    const file = form.get('image');
    if (!(file instanceof File) || !file.size || file.size > maxUpload) throw new Error();
    const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 24_000_000, failOn: 'warning' });
    const metadata = await image.metadata();
    if (!['jpeg', 'png', 'webp'].includes(metadata.format) || (metadata.pages ?? 1) !== 1) throw new Error();
    bytes = await image.rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  } catch {
    return Response.json({ error: 'Envie uma imagem JPEG, PNG ou WebP estática de até 3,5 MB.' }, { status: 400 });
  }
  const id = createHash('sha256').update(bytes).digest('hex');

  try {
    const result = await db.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(721913)`;
      if (await tx.articleMedia.findUnique({ where: { id }, select: { id: true } })) return 'ok';
      const recent = await tx.articleMedia.count({ where: { createdAt: { gte: new Date(Date.now() - 60_000) } } });
      if (recent >= 20) return 'rate';
      const { _sum } = await tx.articleMedia.aggregate({ _sum: { size: true } });
      if ((_sum.size ?? 0) + bytes.length > maxStorage) return 'quota';
      await tx.articleMedia.create({ data: { id, bytes, size: bytes.length } });
      return 'ok';
    });
    if (result === 'rate') return Response.json({ error: 'Aguarde um minuto antes de enviar mais imagens.' }, { status: 429 });
    if (result === 'quota') return Response.json({ error: 'Limite de armazenamento atingido.' }, { status: 409 });
    return Response.json({ url: `/media/${id}` });
  } catch {
    return Response.json({ error: 'Armazenamento indisponível. Confira a configuração do CMS.' }, { status: 503 });
  }
}
