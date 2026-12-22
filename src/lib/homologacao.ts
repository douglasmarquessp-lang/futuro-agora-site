/**
 * Ambiente de homologação: deploys de Preview da Vercel (VERCEL_ENV=preview) ou testes locais com
 * FUTURO_AGORA_HOMOLOGACAO=1. Nele, anúncios e a inscrição real na newsletter ficam desligados,
 * as páginas levam noindex e um aviso identifica o ambiente. Em produção (VERCEL_ENV=production) nada muda.
 */
export const HOMOLOGACAO = process.env.VERCEL_ENV === 'preview' || process.env.FUTURO_AGORA_HOMOLOGACAO === '1';

export const HOMOLOGACAO_AVISO = 'Ambiente de homologação: não indexado, sem anúncios e sem inscrições reais na newsletter.';
