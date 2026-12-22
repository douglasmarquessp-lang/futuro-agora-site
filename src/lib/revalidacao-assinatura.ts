import { createHmac, timingSafeEqual } from 'node:crypto';

// Assinatura das chamadas de revalidação remota (POST /api/revalidar), usada pela rota e pelo script de correções.
// HMAC-SHA256 de "<data em ms>.<corpo>" com REVALIDACAO_SEGREDO; vale por 5 minutos e não pode ser reutilizada.
export const VALIDADE_MS = 5 * 60 * 1000;
export const SEGREDO_MINIMO = 32;

export function assinar(segredo: string, data: string, corpo: string) {
  return createHmac('sha256', segredo).update(`${data}.${corpo}`).digest('hex');
}

export function cabecalhosAssinados(segredo: string, corpo: string, agora = Date.now()) {
  const data = String(agora);
  return { 'x-revalidacao-data': data, 'x-revalidacao-assinatura': assinar(segredo, data, corpo) };
}

export function assinaturaValida(segredo: string, data: string | null, assinatura: string | null, corpo: string, agora = Date.now()) {
  if (!data || !assinatura || !/^\d{13}$/.test(data) || !/^[0-9a-f]{64}$/.test(assinatura)) return false;
  if (Math.abs(agora - Number(data)) > VALIDADE_MS) return false;
  const esperada = Buffer.from(assinar(segredo, data, corpo), 'hex');
  return timingSafeEqual(esperada, Buffer.from(assinatura, 'hex'));
}
