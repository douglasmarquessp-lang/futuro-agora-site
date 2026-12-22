// Gerador comum das propostas editoriais dos lotes 03 a 07 (Fase 5.1). Não acessa banco de dados.
// Cada lote chama gerarLote() com as propostas, os originais (lidos do Neon de produção com SELECT)
// e os hashes estado@4 de produção (estado-producao-estado4.json, também lidos com SELECT).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAN_FORMAT, validatePlan } from '../../scripts/editorial-corrections/apply.mjs';

const raiz = dirname(fileURLToPath(import.meta.url));
export const HASH_PRODUCAO = Object.fromEntries(JSON.parse(readFileSync(join(raiz, 'estado-producao-estado4.json'), 'utf8')).artigos);
export const ORDEM = JSON.parse(readFileSync(join(raiz, 'estado-producao-estado4.json'), 'utf8')).artigos.map(([slug]) => slug);

export const a = (href, text) => `<a href="${href}" rel="noopener noreferrer">${text}</a>`;

export const CLASSES_IMAGEM = [
  'Licença comprovada',
  'Material de imprensa com condições de utilização verificadas',
  'Imagem própria',
  'Imagem ilustrativa sintética',
  'Licença não verificada',
  'Substituição recomendada',
];
export const RECOMENDACOES = ['manter', 'corrigir', 'reescrever', 'sugerir despublicação'];

export const LICENCA = {
  unsplash: 'Licença Unsplash (uso gratuito, inclusive comercial; não é CC0 nem domínio público). NÃO VERIFICADA: o Unsplash está inacessível nesta sessão; conferir autor e largura na página da foto.',
  postimg: 'Origem não identificada: o Postimages é apenas hospedagem, não autor nem licença. NÃO VERIFICADA.',
  nasa: 'Diretrizes de mídia da NASA (em geral sem copyright; exigem crédito e proíbem sugerir endosso). NÃO VERIFICADA nesta sessão: o site da NASA está inacessível; conferir a página de origem e se a imagem é de parceiro com outros termos.',
  eso: 'ESO: CC BY 4.0 com crédito obrigatório "ESO/...". NÃO VERIFICADA nesta sessão: o site do ESO está inacessível; conferir a página da imagem.',
  esa: 'ESA/Copernicus: termos da página da imagem (em geral CC BY-SA 3.0 IGO e menção aos dados Copernicus Sentinel). NÃO VERIFICADA nesta sessão; conferir a página.',
  imprensa: 'Material de divulgação da empresa: uso editorial em cobertura jornalística, com crédito "Divulgação/Empresa". NÃO VERIFICADO: os termos da sala de imprensa não puderam ser abertos nesta sessão; não presumir autorização.',
  propria: 'Imagem enviada pelo painel (/media), sem registro de autor e licença. NÃO VERIFICADA: o editor precisa informar a origem.',
};

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const show = (v) => (v === null || v === undefined ? '_(vazio no banco)_' : v === '' ? '_(texto vazio)_' : v);
const cell = (v) => String(v).replaceAll('|', '\\|').replace(/\s*\n\s*/g, ' ');

function check(art, numero) {
  const where = `${numero}. ${art.slug}`;
  if (!HASH_PRODUCAO[art.slug]) throw new Error(`${where}: sem hash de produção`);
  if (ORDEM.indexOf(art.slug) + 1 !== numero) throw new Error(`${where}: fora da ordem de produção (posição ${ORDEM.indexOf(art.slug) + 1})`);
  if (!RECOMENDACOES.includes(art.recomendacao)) throw new Error(`${where}: recomendação inválida`);
  if (!CLASSES_IMAGEM.includes(art.imagem.classificacao)) throw new Error(`${where}: classificação de imagem inválida`);
  if (art.metaDescription.length > 160) throw new Error(`${where}: meta description com ${art.metaDescription.length} caracteres`);
  if (art.seoTitle.length > 70) throw new Error(`${where}: título SEO com ${art.seoTitle.length} caracteres`);
  if (!art.diagnostico?.length || !art.evidencias?.length || !art.fontes?.length) throw new Error(`${where}: diagnóstico, evidências e fontes são obrigatórios`);
  for (const link of art.linksInternos) if (!ORDEM.includes(link.slug) || link.slug === art.slug) throw new Error(`${where}: link interno inválido (${link.slug})`);
  const hrefs = [...art.content.matchAll(/href="([^"]+)"/g)].map(([, href]) => href);
  const listed = new Set(art.fontes.map((fonte) => fonte.url));
  for (const href of hrefs) {
    const interno = href.match(/^\/artigo\/([a-z0-9-]+)$/);
    if (interno) {
      if (!ORDEM.includes(interno[1]) || interno[1] === art.slug) throw new Error(`${where}: link interno no texto inválido (${href})`);
    } else if (!listed.has(href)) throw new Error(`${where}: link no texto sem fonte listada (${href})`);
  }
  if (art.conteudo51 !== undefined && !hrefs.some((href) => href.startsWith('/artigo/'))) throw new Error(`${where}: texto da Fase 5.2 sem link interno`);
  if (/\bCC0\b/.test(art.content + art.imagem.credito)) throw new Error(`${where}: crédito CC0 indevido`);
}

/** Gera os documentos e o plano de um lote. */
export function gerarLote({ dir, lote, primeiro, artigos, originais, contexto, fase = '5.1' }) {
  artigos.forEach((art, i) => check(art, primeiro + i));
  const plano = {
    formato: PLAN_FORMAT,
    lote: `fase${fase.replace('.', '-')}-lote-${lote}`,
    entradas: artigos.map((art) => ({
      slug: art.slug,
      hashAntes: HASH_PRODUCAO[art.slug],
      evidencias: art.evidencias.join(' | ').slice(0, 4000),
      fontes: art.fontes.map((fonte) => fonte.url),
      nota: art.nota,
      alteracoes: {
        title: art.title, excerpt: art.excerpt, content: art.content, metaDescription: art.metaDescription, seoTitle: art.seoTitle, tags: art.tags,
      },
    })),
  };
  validatePlan(plano);
  writeFileSync(join(dir, `lote-${lote}.plano.json`), `${JSON.stringify(plano, null, 1)}\n`);

  const indice = [];
  artigos.forEach((art, i) => {
    const numero = primeiro + i;
    const o = originais[art.slug];
    if (!o) throw new Error(`${art.slug}: original não encontrado`);
    const arquivo = `${String(numero).padStart(2, '0')}-${art.slug}.md`;
    indice.push(`| ${numero} | \`${art.slug}\` | ${cell(art.title)} | ${art.recomendacao} | ${art.imagem.classificacao} | [ver](${arquivo}) |`);
    const md = [
      `# ${numero}. ${art.title}`,
      '',
      '> Proposta para aprovação. Nenhum dado foi alterado no banco. Slug, categoria, autor e datas são preservados.',
      '',
      ...(art.conteudo51 !== undefined ? [
        '## Aprimoramento da Fase 5.2',
        '',
        `Texto 5.1: ${words(art.conteudo51)} palavras · texto 5.2: ${words(art.content)} palavras · original: ${o.palavras} palavras.`,
        '',
        ...art.aprimoramento.map((item) => `- ${item}`),
        '',
        ...(art.rechecagem.length ? [
          '### Pendências e previsões reconferidas',
          '',
          '| Item | Situação em 22/12/2026 |',
          '|---|---|',
          ...art.rechecagem.map(([item, situacao]) => `| ${cell(item)} | ${cell(situacao)} |`),
          '',
        ] : []),
      ] : []),
      '## Recomendação final',
      '',
      `**${art.recomendacao}** — ${art.justificativa}`,
      '',
      '## Diagnóstico editorial',
      '',
      ...art.diagnostico.map((d) => `- ${d}`),
      '',
      '## Identificação',
      '',
      '| Campo | Valor |',
      '|---|---|',
      `| Slug (preservado) | \`${art.slug}\` |`,
      `| URL | /artigo/${art.slug} |`,
      `| Categoria (sem alteração) | ${o.categoria} |`,
      '| Datas editoriais | Sem alteração: a situação da data de publicação em produção (registrada ou desconhecida) é preservada e nada é inventado. A data de cadastro não é usada como data de publicação. |',
      '',
      '## Comparativo: original × revisado',
      '',
      '| Campo | Original (produção) | Proposto |',
      '|---|---|---|',
      `| Título | ${cell(show(o.title))} | ${cell(art.title)} |`,
      `| Título SEO | _(vazio no banco)_ | ${cell(art.seoTitle)} (${art.seoTitle.length} caracteres) |`,
      `| Resumo | ${cell(show(o.excerpt))} | ${cell(art.excerpt)} |`,
      `| Meta description | ${cell(show(o.metaDescription))} | ${cell(art.metaDescription)} (${art.metaDescription.length} caracteres) |`,
      `| Tags | _(nenhuma)_ | ${art.tags.join(', ')} |`,
      `| Estrutura | ${o.palavras} palavras; seções: ${cell(o.secoes ?? '(sem subtítulos)')} | ${words(art.content)} palavras; seções: ${cell([...art.content.matchAll(/<h2>([^<]+)<\/h2>/g)].map(([, h]) => h).join(' | ') || '(sem subtítulos)')} |`,
      `| Imagens no corpo | ${o.imagensNoCorpo}; créditos: ${cell(o.creditos ?? '(nenhum)')} | Nenhuma no corpo (a capa é tratada à parte) |`,
      `| Capa | ${cell(o.imageUrl)} | Ver "Imagem de capa" |`,
      '',
      '## Correções e evidências',
      '',
      ...art.evidencias.map((e) => `- ${e}`),
      '',
      '## Informações não verificadas',
      '',
      ...(art.naoVerificadas.length ? art.naoVerificadas.map((e) => `- ${e}`) : ['- Nenhuma informação não verificada foi mantida no texto proposto.']),
      '',
      '## Fontes verificadas',
      '',
      '| Fonte | Tipo | O que confirma |',
      '|---|---|---|',
      ...art.fontes.map((f) => `| <${f.url}> | ${f.tipo} | ${cell(f.confirma)} |`),
      '',
      '## Nota pública de correção (exibida ao fim do artigo)',
      '',
      `> ${art.nota}`,
      '',
      '## Imagem de capa',
      '',
      '| Campo | Valor |',
      '|---|---|',
      `| Classificação | **${art.imagem.classificacao}** |`,
      `| Imagem atual | ${cell(art.imagem.atual)} |`,
      `| Proposta | ${cell(art.imagem.proposta)} |`,
      `| Licença e autorização | ${cell(art.imagem.licenca)} |`,
      `| Largura mínima | ${art.imagem.larguraMinima} px, sem ampliação artificial |`,
      `| Texto alternativo | ${cell(art.imagem.alt)} |`,
      `| Legenda | ${cell(art.imagem.legenda)} |`,
      `| Crédito | ${cell(art.imagem.credito)} |`,
      ...(art.imagem.observacao ? [`| Observação | ${cell(art.imagem.observacao)} |`] : []),
      '',
      'Os campos de imagem não entram no plano: só serão aplicados depois que a origem e a licença forem conferidas e aprovadas.',
      '',
      '## Links internos sugeridos',
      '',
      ...art.linksInternos.map((l) => `- [${l.ancora}](/artigo/${l.slug})`),
      '',
      `## Texto integral revisado (${words(art.content)} palavras)`,
      '',
      '```html',
      art.content,
      '```',
      '',
    ].join('\n');
    writeFileSync(join(dir, arquivo), md);
  });

  const readme = [
    `# Fase ${fase} — Lote ${lote}: propostas de revisão editorial (artigos ${primeiro} a ${primeiro + artigos.length - 1})`,
    '',
    'Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**',
    '',
    '| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |',
    '|---|---|---|---|---|---|',
    ...indice,
    '',
    '## Como foi feito',
    '',
    '- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).',
    `- Os fatos foram conferidos com a checagem da Fase 5 (\`docs/auditoria-seo/fase5-checagem/lote-${lote}.json\`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.`,
    '- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.',
    '- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.',
    '- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.',
    ...(contexto ? ['', contexto] : []),
    '',
    '## Imagens',
    '',
    'Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.',
    '',
    '## Plano de aplicação futura',
    '',
    `\`lote-${lote}.plano.json\` está no formato \`futuroagora/correcoes@4\` e passa na validação de \`scripts/editorial-corrections/apply.mjs\`. Cada entrada traz o hash \`estado@4\` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: \`docs/auditoria-seo/correcoes-operacao.md\`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.`,
    '',
    fase === '5.1' ? `Para regenerar estes arquivos: \`node docs/auditoria-seo/fase5-1-lote-${lote}/gerar.mjs\`.` : 'Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.',
    '',
  ];
  writeFileSync(join(dir, 'README.md'), readme.join('\n'));
  return { plano, artigos };
}

/**
 * Fase 5.2: aplica o aprimoramento editorial sobre a proposta 5.1, que fica preservada em conteudo51.
 * O aprimoramento substitui o corpo e pode revisar título, resumo, SEO, tags, nota, recomendação e links;
 * fontes e evidências são acumuladas; as pendências passam a ser as que restaram após a reconferência.
 */
export function aplicarAprimoramento(art, ap) {
  const fontes = [...art.fontes.filter((fonte) => !(ap.fontesRemover ?? []).includes(fonte.url))];
  for (const fonte of ap.fontesNovas ?? []) if (!fontes.some((f) => f.url === fonte.url)) fontes.push(fonte);
  const campos = ['title', 'excerpt', 'metaDescription', 'seoTitle', 'tags', 'nota', 'recomendacao', 'justificativa', 'linksInternos'];
  return {
    ...art,
    ...Object.fromEntries(campos.filter((campo) => ap[campo] !== undefined).map((campo) => [campo, ap[campo]])),
    content: typeof ap.content === 'function' ? ap.content(art.content) : ap.content,
    conteudo51: art.content,
    ...(ap.notaAcrescimo ? { nota: `${ap.nota ?? art.nota} ${ap.notaAcrescimo}` } : {}),
    fontes,
    evidencias: [...art.evidencias, ...(ap.evidenciasNovas ?? [])],
    naoVerificadas: ap.naoVerificadas ?? art.naoVerificadas,
    diagnostico: [...art.diagnostico, ...(ap.diagnosticoNovo ?? [])],
    rechecagem: ap.rechecagem ?? [],
    aprimoramento: ap.resumo,
    imagem: ap.imagem ? { ...art.imagem, ...ap.imagem } : art.imagem,
  };
}
