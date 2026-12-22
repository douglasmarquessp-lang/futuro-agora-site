// Gera os documentos de revisão do lote 03 e o plano de correções (somente para dry-run). Não acessa banco de dados.
// Uso: node docs/auditoria-seo/fase5-1-lote-03/gerar.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gerarLote } from '../fase5-1-comum.mjs';
import { artigos1 } from './artigos-1.mjs';
import { artigos2 } from './artigos-2.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const originais = JSON.parse(readFileSync(join(dir, 'originais.json'), 'utf8'));
const { artigos } = gerarLote({ dir, lote: '03', primeiro: 21, artigos: [...artigos1, ...artigos2], originais });
console.log(`OK: ${artigos.length} propostas, plano validado.`);
