/**
 * Ambiente de homologação. Ligado quando:
 * - é um deploy de Preview da Vercel (VERCEL_ENV=preview);
 * - FUTURO_AGORA_HOMOLOGACAO=1 (testes locais, projeto de homologação na Netlify);
 * - o build roda na Netlify e o endereço principal do projeto não é o domínio oficial.
 * O next.config.mjs calcula o valor no build e o fixa no código (env), para que funções e páginas
 * nunca dependam de variáveis que só existem em tempo de build. Em produção nada muda.
 * Nele, anúncios e a inscrição real na newsletter ficam desligados, as páginas levam noindex e um
 * aviso identifica o ambiente.
 */
export const HOMOLOGACAO = process.env.VERCEL_ENV === 'preview' || process.env.FUTURO_AGORA_HOMOLOGACAO === '1';

export const HOMOLOGACAO_AVISO = 'Ambiente de homologação: não indexado, sem anúncios e sem inscrições reais na newsletter.';
