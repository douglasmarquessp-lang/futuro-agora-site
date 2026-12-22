// Consolida as propostas dos 7 lotes da Fase 5.1 e valida os planos. Não acessa banco de dados.
// Uso: node docs/auditoria-seo/fase5-1-consolidar.mjs   (sai com código 1 se alguma validação falhar)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAN_FORMAT, validatePlan } from '../../scripts/editorial-corrections/apply.mjs';
import { CLASSES_IMAGEM, HASH_PRODUCAO, ORDEM, RECOMENDACOES } from './fase5-1-comum.mjs';

const raiz = dirname(fileURLToPath(import.meta.url));
const saida = join(raiz, 'fase5-1-consolidado');
mkdirSync(saida, { recursive: true });
const ler = (p) => JSON.parse(readFileSync(join(raiz, p), 'utf8'));
const cell = (v) => String(v ?? '').replaceAll('|', '\\|').replace(/\s*\n\s*/g, ' ');
const palavras = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const LOTES = ['01', '02', '03', '04', '05', '06', '07'];

// Lotes 01 e 02 foram gerados antes do formato comum: a recomendação e a classe da capa
// são registradas aqui, a partir das propostas de imagem e das decisões já tomadas.
const LOTES_01_02 = {
  'bmw-m4-alto-desempenho': ['corrigir', 'Substituição recomendada', 'Provável imagem sintética representando um carro real; trocar por foto oficial ou identificar como ilustração.'],
  '5-funcoes-samsung': ['reescrever', 'Licença não verificada', 'Reescrita decidida pelo responsável editorial, sem despublicação.'],
  'o-esportivo-alemao': ['corrigir', 'Substituição recomendada', 'Provável imagem sintética que não mostra o carro real.'],
  'doj-defende-turbinas-a-gas': ['corrigir', 'Licença não verificada', ''],
  'strictlyvc-los-angeles': ['corrigir', 'Substituição recomendada', 'Provável imagem sintética; proposta de arte própria.'],
  'canada-proibir-empresas-usar-dados': ['corrigir', 'Licença não verificada', ''],
  'anthropic-lanca-programa': ['corrigir', 'Substituição recomendada', 'Origem desconhecida; proposta de arte própria.'],
  'ia-data-center': ['corrigir', 'Licença não verificada', ''],
  'trump-assina-decreto-ia': ['corrigir', 'Substituição recomendada', 'Foto histórica sem relação com o decreto.'],
  'ia-armas-biologicas': ['corrigir', 'Licença não verificada', ''],
  'revolucao-agentes-autonomo': ['corrigir', 'Licença não verificada', ''],
  'ia-elimina-empregos': ['corrigir', 'Substituição recomendada', 'Origem desconhecida.'],
  'oracle-demite-funcionarios-por-ia': ['corrigir', 'Licença não verificada', ''],
  'meta-lanca-oculos-inteligentes': ['corrigir', 'Substituição recomendada', 'Origem desconhecida.'],
  'openai-lanca-jalapeno': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'ia-mais-poderosa-do-mundo': ['corrigir', 'Licença não verificada', ''],
  'sol-terra-luna': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'usa-china-ia': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'google-corta-acesso-da-meta-ao-gemini': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'aws-amazon-ia-engenheiros': ['corrigir', 'Licença não verificada', ''],
};

const producao = ler('fase5-imagens-producao.json');
const capaProducao = Object.fromEntries(producao.artigos.map((r) => [r[0], r[1]]));
const antes1a20 = Object.fromEntries(ler('fase5-1-producao-antes.json').artigos.map((r) => [r[1], { title: r[2], categoria: r[3], metaLen: r[4], excerptLen: r[5], palavras: r[6], imagensNoCorpo: r[7], cc0: r[8], postimages: r[9] }]));
const linksAntes = ler('fase5-1-producao-antes.json').linksExternosNoCorpo;

const artigos = [];
const planos = [];
const erros = [];
for (const lote of LOTES) {
  const dir = `fase5-1-lote-${lote}`;
  const m1 = await import(`./${dir}/artigos-1.mjs`);
  const m2 = await import(`./${dir}/artigos-2.mjs`);
  const lista = [...Object.values(m1)[0], ...Object.values(m2)[0]];
  const originais = lote >= '03' ? ler(`${dir}/originais.json`) : null;
  for (const art of lista) {
    const n = ORDEM.indexOf(art.slug) + 1;
    let recomendacao = art.recomendacao;
    let classificacao = art.imagem?.classificacao;
    let obsImagem = art.imagem?.observacao ?? '';
    if (lote < '03') {
      const [r, c, obs] = LOTES_01_02[art.slug] ?? [];
      recomendacao = r; classificacao = c; obsImagem = [obs, art.imagem?.observacao].filter(Boolean).join(' ');
    }
    const o = originais?.[art.slug];
    const antes = o
      ? { title: o.title, categoria: o.categoria, metaLen: (o.metaDescription ?? '').length, excerptLen: (o.excerpt ?? '').length, palavras: o.palavras, imagensNoCorpo: o.imagensNoCorpo, cc0: (String(o.creditos).match(/CC0/g) ?? []).length, postimages: (String(o.creditos).match(/Postimages/g) ?? []).length }
      : antes1a20[art.slug];
    artigos.push({ n, lote, art, recomendacao, classificacao, obsImagem, antes, capa: o?.imageUrl ?? capaProducao[art.slug] });
  }
  const plano = ler(`${dir}/lote-${lote}.plano.json`);
  planos.push({ lote, plano });
}
artigos.sort((x, y) => x.n - y.n);

// ---------- Validação ----------
const verif = [];
const ok = (nome, cond, detalhe = '') => { verif.push({ nome, ok: !!cond, detalhe }); if (!cond) erros.push(`${nome}: ${detalhe}`); };
const slugsPlanos = planos.flatMap(({ plano }) => plano.entradas.map((e) => e.slug));
ok('Os 7 planos existem', planos.length === 7, `${planos.length} planos`);
for (const { lote, plano } of planos) {
  let valido = true; let msg = '';
  try { validatePlan(plano); } catch (e) { valido = false; msg = e.message; }
  ok(`Plano do lote ${lote} válido (${PLAN_FORMAT})`, valido && plano.formato === PLAN_FORMAT, msg || `${plano.entradas.length} entradas`);
  const divergentes = plano.entradas.filter((e) => e.hashAntes !== HASH_PRODUCAO[e.slug]).map((e) => e.slug);
  ok(`Lote ${lote}: hashAntes iguais ao retrato estado@4 de produção`, divergentes.length === 0, divergentes.join(', ') || 'todos iguais');
}
const dup = slugsPlanos.filter((s, i) => slugsPlanos.indexOf(s) !== i);
ok('Nenhum slug duplicado entre os planos', dup.length === 0, dup.join(', ') || `${slugsPlanos.length} slugs únicos`);
const faltando = ORDEM.filter((s) => !slugsPlanos.includes(s));
const sobrando = slugsPlanos.filter((s) => !ORDEM.includes(s));
ok('Cobertura dos 69 artigos de produção', ORDEM.length === 69 && faltando.length === 0 && sobrando.length === 0, faltando.length || sobrando.length ? `faltam: ${faltando.join(', ')}; sobram: ${sobrando.join(', ')}` : '69 de 69');
ok('Propostas consolidadas = 69, na ordem de produção', artigos.length === 69 && artigos.every((x, i) => x.n === i + 1), `${artigos.length} propostas`);
ok('Toda proposta tem recomendação válida', artigos.every((x) => RECOMENDACOES.includes(x.recomendacao)), artigos.filter((x) => !RECOMENDACOES.includes(x.recomendacao)).map((x) => x.art.slug).join(', '));
ok('Toda capa tem uma das 6 classes', artigos.every((x) => CLASSES_IMAGEM.includes(x.classificacao)), artigos.filter((x) => !CLASSES_IMAGEM.includes(x.classificacao)).map((x) => x.art.slug).join(', '));
const comCC0 = artigos.filter((x) => /\bCC0\b/.test(x.art.content + (x.art.imagem?.credito ?? '')));
ok('Nenhum texto ou crédito proposto atribui CC0', comCC0.length === 0, comCC0.map((x) => x.art.slug).join(', '));
const metaLonga = artigos.filter((x) => x.art.metaDescription.length > 160);
ok('Meta descriptions propostas com até 160 caracteres', metaLonga.length === 0, metaLonga.map((x) => x.art.slug).join(', '));
const tituloSeoLongo = artigos.filter((x) => x.art.seoTitle.length > 70);
ok('Títulos SEO propostos com até 70 caracteres', tituloSeoLongo.length === 0, tituloSeoLongo.map((x) => x.art.slug).join(', '));
const semFonte = artigos.filter((x) => !x.art.fontes?.length);
ok('Toda proposta tem ao menos uma fonte', semFonte.length === 0, semFonte.map((x) => x.art.slug).join(', '));
const placeholders = artigos.filter((x) => /\[(preencher|completar|data da)/i.test(x.art.content + x.art.nota));
ok('Nenhum texto ou nota com marcador a preencher', placeholders.length === 0, placeholders.map((x) => x.art.slug).join(', '));
const planoAlteraDatas = planos.some(({ plano }) => plano.entradas.some((e) => Object.keys(e.alteracoes).some((k) => /date|publishedAt|createdAt|slug|category|author/i.test(k))));
ok('Nenhum plano altera slug, categoria, autor ou datas', !planoAlteraDatas, planoAlteraDatas ? 'campo proibido encontrado' : 'somente title, excerpt, content, metaDescription, seoTitle e tags');

writeFileSync(join(saida, 'validacao.json'), `${JSON.stringify({ geradoEm: 'execução local, sem banco de dados', verificacoes: verif }, null, 1)}\n`);

// ---------- Relatório consolidado ----------
const contar = (campo) => Object.entries(artigos.reduce((acc, x) => ({ ...acc, [x[campo]]: (acc[x[campo]] ?? 0) + 1 }), {}));
const linkLote = (x) => `../fase5-1-lote-${x.lote}/${String(x.n).padStart(2, '0')}-${x.art.slug}.md`;
const rel = [
  '# Fase 5.1 — Relatório consolidado dos 69 artigos',
  '',
  '> Propostas para aprovação. **Nada foi aplicado em produção.** Slugs, categorias, autores e datas são preservados; as 65 datas desconhecidas continuam desconhecidas.',
  '',
  '## Resumo',
  '',
  '| Recomendação | Artigos |', '|---|---|',
  ...contar('recomendacao').map(([k, v]) => `| ${k} | ${v} |`),
  '',
  '| Classe da capa | Artigos |', '|---|---|',
  ...CLASSES_IMAGEM.map((c) => `| ${c} | ${artigos.filter((x) => x.classificacao === c).length} |`),
  '',
  `Informações não verificadas registradas: ${artigos.reduce((s, x) => s + (x.art.naoVerificadas?.length ?? 0), 0)} (lista em [informacoes-nao-verificadas.md](informacoes-nao-verificadas.md)).`,
  '',
  '## Artigos',
  '',
  '| # | Lote | Slug | Título proposto | Recomendação | Capa | Fontes | Não verificadas | Proposta |',
  '|---|---|---|---|---|---|---|---|---|',
  ...artigos.map((x) => `| ${x.n} | ${x.lote} | \`${x.art.slug}\` | ${cell(x.art.title)} | ${x.recomendacao} | ${x.classificacao} | ${x.art.fontes.length} | ${x.art.naoVerificadas?.length ?? 0} | [ver](${linkLote(x)}) |`),
  '',
];
writeFileSync(join(saida, 'relatorio-69-artigos.md'), rel.join('\n'));

// ---------- Inventário de imagens ----------
const host = (u) => { if (!u) return '(sem imagem)'; if (u.startsWith('/media/')) return 'upload pelo painel (/media)'; try { return new URL(u).host; } catch { return u; } };
const inv = artigos.map((x) => ({
  n: x.n, slug: x.art.slug, capaAtual: x.capa, origem: host(x.capa), classificacao: x.classificacao,
  imagemAtual: x.art.imagem?.atual ?? '', proposta: x.art.imagem?.proposta ?? '', licenca: x.art.imagem?.licenca ?? '',
  larguraMinima: x.art.imagem?.larguraMinima ?? 1200, alt: x.art.imagem?.alt ?? '', legenda: x.art.imagem?.legenda ?? '', credito: x.art.imagem?.credito ?? '', observacao: x.obsImagem,
}));
writeFileSync(join(saida, 'inventario-imagens-capas.json'), `${JSON.stringify({ aviso: 'Nenhuma licença pôde ser comprovada nesta sessão: Unsplash, Pexels, Postimages, Wikimedia, NASA, ESO, ESA e salas de imprensa estavam inacessíveis pela rede. Nenhuma imagem foi substituída, ampliada ou baixada.', capas: inv }, null, 1)}\n`);
const porOrigem = Object.entries(inv.reduce((acc, i) => ({ ...acc, [i.origem]: (acc[i.origem] ?? 0) + 1 }), {})).sort((p, q) => q[1] - p[1]);
writeFileSync(join(saida, 'inventario-imagens-capas.md'), [
  '# Inventário consolidado das 69 imagens de capa',
  '',
  '> Nenhuma imagem foi alterada. A classificação descreve a situação atual de cada capa, com a proposta de ação.',
  '',
  '## Limitação desta verificação',
  '',
  'Nenhuma licença pôde ser comprovada: as páginas de origem (Unsplash, Pexels, Postimages, Wikimedia Commons, NASA, ESO, ESA e salas de imprensa das empresas) estavam inacessíveis pela rede desta sessão. Por isso, nenhuma capa foi classificada como "Licença comprovada" nem como "Material de imprensa com condições de utilização verificadas". Nenhum crédito foi inventado: onde o autor não é conhecido, o crédito proposto diz "a definir". Nenhuma imagem foi ampliada artificialmente; a largura mínima de 1200 px deve ser obtida da origem.',
  '',
  'Regras aplicadas: a licença Unsplash e a licença Pexels não são CC0 nem domínio público; o Postimages é hospedagem, não autor; material de imprensa só com os termos conferidos; imagens da NASA e do ESO têm regras de crédito próprias; imagens sintéticas só como ilustração, com o aviso "Imagem ilustrativa gerada por IA".',
  '',
  '## Resumo por classe',
  '',
  '| Classe | Capas |', '|---|---|',
  ...CLASSES_IMAGEM.map((c) => `| ${c} | ${inv.filter((i) => i.classificacao === c).length} |`),
  '',
  '## Resumo por origem atual',
  '',
  '| Origem | Capas |', '|---|---|',
  ...porOrigem.map(([o, v]) => `| ${o} | ${v} |`),
  '',
  '## Capas repetidas',
  '',
  ...Object.entries(inv.reduce((acc, i) => { const k = (i.capaAtual ?? '').split('?')[0]; (acc[k] ??= []).push(i.slug); return acc; }, {})).filter(([, s]) => s.length > 1).map(([u, s]) => `- ${u}: ${s.join(', ')}`),
  '',
  '## Capas',
  '',
  '| # | Slug | Origem atual | Classe | Proposta | Crédito proposto | Alt proposto |',
  '|---|---|---|---|---|---|---|',
  ...inv.map((i) => `| ${i.n} | \`${i.slug}\` | ${cell(i.origem)} | ${i.classificacao} | ${cell(i.proposta)} | ${cell(i.credito)} | ${cell(i.alt)} |`),
  '',
].join('\n'));

// ---------- Informações não verificadas ----------
writeFileSync(join(saida, 'informacoes-nao-verificadas.md'), [
  '# Informações não verificadas',
  '',
  '> Itens que não puderam ser confirmados em fonte primária. Na proposta, cada um foi retirado do texto ou mantido com atribuição explícita à fonte que o publicou.',
  '',
  ...artigos.filter((x) => x.art.naoVerificadas?.length).flatMap((x) => [`## ${x.n}. ${x.art.title}`, '', `\`${x.art.slug}\``, '', ...x.art.naoVerificadas.map((v) => `- ${v}`), '']),
  '## Artigos sem pendências listadas',
  '',
  artigos.filter((x) => !x.art.naoVerificadas?.length).map((x) => `${x.n}`).join(', ') + '. Nos lotes 01 e 02, as pendências estão registradas nas evidências de cada proposta e em fase4-pendencias-editoriais.md.',
  '',
].join('\n'));

// ---------- Despublicação ----------
const desp = artigos.filter((x) => x.recomendacao === 'sugerir despublicação');
writeFileSync(join(saida, 'recomendacoes-despublicacao.md'), [
  '# Recomendações de despublicação',
  '',
  '> **Nenhum artigo foi despublicado ou excluído.** Qualquer despublicação depende de autorização expressa do responsável editorial.',
  '',
  `Artigos com sugestão de despublicação: **${desp.length}**.`,
  '',
  ...desp.flatMap((x) => [`## ${x.n}. ${x.antes?.title ?? x.art.slug}`, '', `- Slug: \`${x.art.slug}\``, `- Motivo: ${x.art.justificativa}`, '- Alternativa preparada: versão reescrita, restrita aos fatos confirmados, incluída no plano do lote (pode ser aplicada no lugar da despublicação).', '- Se a despublicação for autorizada: usar o recurso existente do painel, que mantém a URL com resposta adequada; não excluir o registro.', '']),
  '## Artigos com recomendação de reescrita (sem despublicação)',
  '',
  ...artigos.filter((x) => x.recomendacao === 'reescrever').map((x) => `- ${x.n}. \`${x.art.slug}\``),
  '',
].join('\n'));

// ---------- Antes e depois ----------
const soma = (f) => artigos.reduce((s, x) => s + f(x), 0);
writeFileSync(join(saida, 'comparativo-antes-depois.md'), [
  '# Comparativo antes × depois (69 artigos)',
  '',
  '> "Antes" é o estado de produção lido com SELECT em 22/12/2026. "Depois" é a proposta, ainda não aplicada.',
  '',
  '## Indicadores',
  '',
  '| Indicador | Antes | Depois (proposto) |', '|---|---|---|',
  `| Artigos com resumo vazio | ${artigos.filter((x) => !x.antes?.excerptLen).length} | ${artigos.filter((x) => !x.art.excerpt).length} |`,
  `| Meta descriptions ausentes ou acima de 160 caracteres | ${artigos.filter((x) => !x.antes?.metaLen || x.antes.metaLen > 160).length} | ${artigos.filter((x) => !x.art.metaDescription || x.art.metaDescription.length > 160).length} |`,
  `| Artigos com título SEO preenchido | 0 | ${artigos.filter((x) => x.art.seoTitle).length} |`,
  `| Artigos com tags | 0 | ${artigos.filter((x) => x.art.tags?.length).length} |`,
  `| Créditos "CC0" no corpo | ${soma((x) => x.antes?.cc0 ?? 0)} | 0 |`,
  `| Créditos que citam o Postimages no corpo | ${soma((x) => x.antes?.postimages ?? 0)} | 0 |`,
  `| Imagens no corpo (sem licença verificada) | ${soma((x) => x.antes?.imagensNoCorpo ?? 0)} | 0 |`,
  `| Links externos para fontes no corpo | ${linksAntes.reduce((s, v) => s + v, 0)} | ${soma((x) => (x.art.content.match(/href="https?:\/\//g) ?? []).length)} |`,
  `| Artigos com ao menos um link de fonte no corpo | ${linksAntes.filter((v) => v > 0).length} | ${artigos.filter((x) => /href="https?:\/\//.test(x.art.content)).length} |`,
  `| Palavras (total) | ${soma((x) => x.antes?.palavras ?? 0)} | ${soma((x) => palavras(x.art.content))} |`,
  '',
  'A redução de palavras é intencional: saem afirmações sem fonte, repetições e seções opinativas; entram datas, atribuições e links.',
  '',
  '## Títulos',
  '',
  '| # | Antes | Depois |', '|---|---|---|',
  ...artigos.map((x) => `| ${x.n} | ${cell(x.antes?.title)} | ${cell(x.art.title)} |`),
  '',
].join('\n'));

const falhas = verif.filter((v) => !v.ok);
console.log(`${verif.length - falhas.length}/${verif.length} verificações aprovadas.`);
for (const f of falhas) console.log(`FALHA: ${f.nome} — ${f.detalhe}`);
process.exit(falhas.length ? 1 : 0);
