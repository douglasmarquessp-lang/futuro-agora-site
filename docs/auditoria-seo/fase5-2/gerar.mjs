// Fase 5.2: gera as propostas aprimoradas dos sete lotes e os planos de correção (formato 4). Não acessa banco de dados.
// Base: a proposta 5.1 de cada artigo (fase5-1-lote-XX/artigos-*.mjs), preservada em `conteudo51`.
// Aprimoramento: fase5-2/aprimoramento-XX.mjs (um objeto por slug).
// Uso: node docs/auditoria-seo/fase5-2/gerar.mjs [--parcial]
//   --parcial aceita artigos ainda sem aprimoramento (mantêm o texto 5.1) e informa quantos faltam.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { aplicarAprimoramento, gerarLote } from '../fase5-1-comum.mjs';
import { normalizar0102 } from './lotes-01-02.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const parcial = process.argv.includes('--parcial');
const LOTES = [['01', 1], ['02', 11], ['03', 21], ['04', 31], ['05', 41], ['06', 51], ['07', 61]];
const pendentes = [];

for (const [lote, primeiro] of LOTES) {
  const base = join(raiz, `fase5-1-lote-${lote}`);
  const m1 = await import(join(base, 'artigos-1.mjs'));
  const m2 = await import(join(base, 'artigos-2.mjs'));
  let artigos = [...Object.values(m1)[0], ...Object.values(m2)[0]];
  if (lote === '01' || lote === '02') artigos = artigos.map(normalizar0102);
  const arquivo = join(aqui, `aprimoramento-${lote}.mjs`);
  const mapa = existsSync(arquivo) ? (await import(arquivo)).aprimoramento : {};
  artigos = artigos.map((art) => {
    if (mapa[art.slug]) return aplicarAprimoramento(art, mapa[art.slug]);
    pendentes.push(art.slug);
    return art;
  });
  const extras = Object.keys(mapa).filter((slug) => !artigos.some((art) => art.slug === slug));
  if (extras.length) throw new Error(`Lote ${lote}: aprimoramento para artigos fora do lote: ${extras.join(', ')}`);
  const originais = JSON.parse(readFileSync(join(base, 'originais.json'), 'utf8'));
  const dir = join(aqui, `lote-${lote}`);
  mkdirSync(dir, { recursive: true });
  const contexto = [
    '## Fase 5.2',
    '',
    'Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.',
  ].join('\n');
  const { artigos: gerados } = gerarLote({ dir, lote, primeiro, artigos, originais, contexto, fase: '5.2' });
  console.log(`Lote ${lote}: ${gerados.length} propostas, plano validado (${gerados.filter((art) => art.conteudo51 !== undefined).length} aprimoradas).`);
}
if (pendentes.length) {
  if (!parcial) throw new Error(`Sem aprimoramento da Fase 5.2: ${pendentes.join(', ')}`);
  console.log(`Parcial: ${pendentes.length} artigo(s) ainda com o texto 5.1.`);
}
