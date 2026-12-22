// Fase 5.2: gera as propostas aprimoradas dos sete lotes e os planos de correção (formato 4). Não acessa banco de dados.
// Base: a proposta 5.1 de cada artigo (fase5-1-lote-XX/artigos-*.mjs), preservada em `conteudo51`.
// Aprimoramento: fase5-2/aprimoramento-XX.mjs (um objeto por slug).
// Uso: node docs/auditoria-seo/fase5-2/gerar.mjs [--parcial]
//   --parcial aceita artigos ainda sem aprimoramento (mantêm o texto 5.1) e informa quantos faltam.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { aplicarAprimoramento, gerarLote } from '../fase5-1-comum.mjs';
import { normalizar0102 } from './lotes-01-02.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const parcial = process.argv.includes('--parcial');
const LOTES = [['01', 1], ['02', 11], ['03', 21], ['04', 31], ['05', 41], ['06', 51], ['07', 61]];
const pendentes = [];
const todos = [];
const palavras = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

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
  const base51 = [...Object.values(m1)[0], ...Object.values(m2)[0]];
  gerados.forEach((art, i) => todos.push({
    n: primeiro + i, lote, slug: art.slug, title: art.title, recomendacao: art.recomendacao,
    original: originais[art.slug].palavras, v51: palavras(art.conteudo51 ?? art.content), v52: palavras(art.content),
    internos: [...art.content.matchAll(/href="\/artigo\//g)].length,
    externos: [...art.content.matchAll(/href="https?:/g)].length,
    fontesNovas: art.fontes.length - base51[i].fontes.length,
    pend51: base51[i].naoVerificadas ?? [], pend52: art.naoVerificadas, rechecagem: art.rechecagem ?? [], resumo: art.aprimoramento ?? [],
  }));
  console.log(`Lote ${lote}: ${gerados.length} propostas, plano validado (${gerados.filter((art) => art.conteudo51 !== undefined).length} aprimoradas).`);
}
if (!pendentes.length) consolidar(todos);
if (pendentes.length) {
  if (!parcial) throw new Error(`Sem aprimoramento da Fase 5.2: ${pendentes.join(', ')}`);
  console.log(`Parcial: ${pendentes.length} artigo(s) ainda com o texto 5.1.`);
}

function consolidar(lista) {
  const dir = join(aqui, 'consolidado');
  mkdirSync(dir, { recursive: true });
  const soma = (campo) => lista.reduce((t, art) => t + art[campo], 0);
  const cell = (t) => String(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const pend51 = lista.flatMap((art) => art.pend51.map((item) => [art, item]));
  const pend52 = lista.flatMap((art) => art.pend52.map((item) => [art, item]));
  const rech = lista.flatMap((art) => art.rechecagem.map(([item, sit]) => [art, item, sit]));
  const total = { artigos: lista.length, palavrasOriginal: soma('original'), palavras51: soma('v51'), palavras52: soma('v52'), linksInternos: soma('internos'), linksExternos: soma('externos'), fontesNovas: soma('fontesNovas'), pendencias51: pend51.length, pendencias52: pend52.length, itensReconferidos: rech.length, recomendacoes: Object.fromEntries(['manter', 'corrigir', 'reescrever', 'sugerir despublicação'].map((r) => [r, lista.filter((art) => art.recomendacao === r).length])) };
  writeFileSync(join(dir, 'validacao.json'), JSON.stringify({ geradoEm: 'Fase 5.2', total, artigos: lista.map(({ resumo, rechecagem, pend51, pend52, ...resto }) => ({ ...resto, pendencias52: pend52.length })) }, null, 1) + '\n');
  writeFileSync(join(dir, 'relatorio-69-artigos.md'), [
    '# Fase 5.2 — Relatório dos 69 artigos aprimorados', '',
    `Palavras: original ${total.palavrasOriginal} · Fase 5.1 ${total.palavras51} · Fase 5.2 ${total.palavras52}. Links internos no texto: ${total.linksInternos}. Fontes acrescentadas: ${total.fontesNovas}.`, '',
    'Não há meta de palavras: notícias simples continuaram curtas; os acréscimos vêm de desdobramentos verificados, explicações para o leitor e informações úteis recuperadas do original.', '',
    `Recomendações: ${Object.entries(total.recomendacoes).map(([r, q]) => `${r} ${q}`).join(' · ')}. Nenhum artigo tem recomendação de despublicação: o artigo 38 foi reescrito mantendo a URL.`, '',
    '| # | Artigo | Recomendação | Palavras (orig. → 5.1 → 5.2) | Links internos | Fontes novas | O que mudou na 5.2 |', '|---|---|---|---|---|---|---|',
    ...lista.map((art) => `| ${art.n} | [${cell(art.title)}](../lote-${art.lote}/${String(art.n).padStart(2, '0')}-${art.slug}.md) | ${art.recomendacao} | ${art.original} → ${art.v51} → ${art.v52} | ${art.internos} | ${art.fontesNovas} | ${cell(art.resumo.join(' '))} |`),
    '',
  ].join('\n'));
  writeFileSync(join(dir, 'comparativo-5-1-5-2.md'), [
    '# Fase 5.2 — Comparativo editorial (5.1 → 5.2)', '',
    '| Lote | Palavras 5.1 | Palavras 5.2 | Variação | Links internos | Fontes novas |', '|---|---|---|---|---|---|',
    ...['01', '02', '03', '04', '05', '06', '07'].map((l) => { const g = lista.filter((art) => art.lote === l); const a51 = g.reduce((t, x) => t + x.v51, 0); const a52 = g.reduce((t, x) => t + x.v52, 0); return `| ${l} | ${a51} | ${a52} | +${Math.round((a52 / a51 - 1) * 100)}% | ${g.reduce((t, x) => t + x.internos, 0)} | ${g.reduce((t, x) => t + x.fontesNovas, 0)} |`; }),
    `| **Total** | ${total.palavras51} | ${total.palavras52} | +${Math.round((total.palavras52 / total.palavras51 - 1) * 100)}% | ${total.linksInternos} | ${total.fontesNovas} |`, '',
    'O texto 5.1 de cada artigo permanece nas propostas da Fase 5.1 (`fase5-1-lote-XX/`); o texto 5.2 e a lista de aprimoramentos estão nas propostas desta fase (`fase5-2/lote-XX/`, seção "Aprimoramento da Fase 5.2"). O texto original de produção aparece na tabela "Antes e depois" de cada proposta.', '',
  ].join('\n'));
  writeFileSync(join(dir, 'reconferencia-pendencias.md'), [
    '# Fase 5.2 — Reconferência das pendências e previsões', '',
    `A Fase 5.1 deixou ${pend51.length} informações sem verificação registradas nas propostas. Depois da reconferência, restam ${pend52.length}. Também foram reconferidas previsões e afirmações datadas dos textos (total de ${rech.length} itens).`, '',
    '## Itens reconferidos', '', '| # | Artigo | Item | Situação em 22/12/2026 |', '|---|---|---|---|',
    ...rech.map(([art, item, sit]) => `| ${art.n} | ${art.slug} | ${cell(item)} | ${cell(sit)} |`), '',
    '## Pendências factuais remanescentes', '', '| # | Artigo | Pendência |', '|---|---|---|',
    ...pend52.map(([art, item]) => `| ${art.n} | ${art.slug} | ${cell(item)} |`), '',
  ].join('\n'));
  console.log(`Consolidado: ${total.palavras51} → ${total.palavras52} palavras; ${total.linksInternos} links internos; pendências ${pend51.length} → ${pend52.length}; ${rech.length} itens reconferidos.`);
}
