// Gera os documentos de revisão do lote 01 e o plano de correções (somente para dry-run).
// Uso: node docs/auditoria-seo/fase5-1-lote-01/gerar.mjs
// Não acessa banco de dados. Os hashes "hashAntes" foram calculados em produção por consulta
// SELECT (STATE_HASH_SQL) e garantem que o plano só se aplica se o artigo não mudou desde a leitura.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAN_FORMAT, validatePlan } from '../../../scripts/editorial-corrections/apply.mjs';
import { artigos1 } from './artigos-1.mjs';
import { artigos2 } from './artigos-2.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const artigos = [...artigos1, ...artigos2];

// Estado lido do Neon de produção (SELECT) em 21/12/2026, antes de qualquer alteração.
const HASH_ANTES = {
  'bmw-m4-alto-desempenho': 'a5a52f5644e73b38799ad0a7f2a8350a145ec21f964adde783aefe529decb822',
  '5-funcoes-samsung': '39be7074ca5154939e78547609843b60d3317d0215758144084250699f2e7918',
  'o-esportivo-alemao': '55c9ba85bee4ce43ea41cb6922caa04dbe17a394d592b3330171ee7424bf5996',
  'doj-defende-turbinas-a-gas': '5d70e440fb4ca2671efd238af2af8047db54d66a34f94eaa4b254d610302d2aa',
  'strictlyvc-los-angeles': '56dff14a88c0abaada1a2088f496d3b257ab874c1334e489728eaa75d2b617f4',
  'canada-proibir-empresas-usar-dados': '35750b8d9325d13fa17bc56f0d699a10d5f493b944d67fad1ffb6d6c21f488f1',
  'anthropic-lanca-programa': 'a5e76087a3e361a84c498b85996725b528dcea67cfdec7091f165f7425ad4fe7',
  'ia-data-center': '8de65f5190555a69fda68d79603970ee5db7cc42299ef5cfbad6ed7ceec8e56a',
  'trump-assina-decreto-ia': '3f9aecb30027399904feaa02152ac0d58bad205e6132044b988ae7e61796a91f',
  'ia-armas-biologicas': '3133d2da3d3320b5257a40c1b9d0dac31fc0cc17ffb8f814c25ad476e773fdb3',
};

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const show = (v) => (v === null ? '_(vazio no banco)_' : v === '' ? '_(texto vazio)_' : v);

// Imagens ficam fora do plano até a licença de cada uma ser aprovada.
const plano = {
  formato: PLAN_FORMAT,
  lote: 'fase5-1-lote-01',
  entradas: artigos.map((art) => ({
    slug: art.slug,
    hashAntes: HASH_ANTES[art.slug],
    evidencias: art.evidencias.join(' | '),
    fontes: art.fontes.map((fonte) => fonte.url),
    nota: art.nota,
    alteracoes: {
      title: art.title,
      excerpt: art.excerpt,
      content: art.content,
      metaDescription: art.metaDescription,
      seoTitle: art.seoTitle,
      tags: art.tags,
    },
  })),
};
validatePlan(plano);
for (const art of artigos) {
  if (art.metaDescription.length > 160) throw new Error(`${art.slug}: meta description com ${art.metaDescription.length} caracteres`);
  if (art.seoTitle.length > 70) throw new Error(`${art.slug}: título SEO com ${art.seoTitle.length} caracteres`);
  if (!HASH_ANTES[art.slug]) throw new Error(`${art.slug}: sem hash de produção`);
}
writeFileSync(join(dir, 'lote-01.plano.json'), `${JSON.stringify(plano, null, 1)}\n`);

const linhas = [];
const indice = [];
artigos.forEach((art, i) => {
  const n = String(i + 1).padStart(2, '0');
  const arquivo = `${n}-${art.slug}.md`;
  indice.push(`| ${n} | \`${art.slug}\` | ${art.title} | ${art.recomendacao ? 'Reescrever ou despublicar (decisão sua)' : 'Corrigir'} | [${arquivo}](${arquivo}) |`);
  const md = [
    `# ${n}. ${art.title}`,
    '',
    '> Proposta para aprovação. Nenhum dado foi alterado no banco. Slug, categoria e datas são preservados.',
    '',
    ...(art.recomendacao ? ['## Recomendação', '', art.recomendacao, ''] : []),
    '## Identificação',
    '',
    `| Campo | Valor |`,
    `|---|---|`,
    `| Slug (preservado) | \`${art.slug}\` |`,
    `| URL | /artigo/${art.slug} |`,
    `| Categoria (sem alteração) | ${art.categoria} |`,
    `| Datas editoriais | Sem alteração (data de publicação continua desconhecida; nada é inventado) |`,
    '',
    '## Antes e depois',
    '',
    '| Campo | Original (produção) | Proposto |',
    '|---|---|---|',
    `| Título | ${show(art.original.title)} | ${art.title} |`,
    `| Título SEO | _(vazio no banco)_ | ${art.seoTitle} (${art.seoTitle.length} caracteres) |`,
    `| Resumo | ${show(art.original.excerpt)} | ${art.excerpt} |`,
    `| Meta description | ${show(art.original.metaDescription)} | ${art.metaDescription} (${art.metaDescription.length} caracteres) |`,
    `| Tags | _(nenhuma)_ | ${art.tags.join(', ')} |`,
    `| Imagem | ${art.original.imageUrl} | Ver seção "Imagem de capa" |`,
    '',
    '## Correções e evidências',
    '',
    ...art.evidencias.map((e) => `- ${e}`),
    '',
    '## Fontes verificadas',
    '',
    '| Fonte | Tipo | O que confirma |',
    '|---|---|---|',
    ...art.fontes.map((f) => `| <${f.url}> | ${f.tipo} | ${f.confirma} |`),
    '',
    '## Nota de correção (exibida ao fim do artigo)',
    '',
    `> ${art.nota}`,
    '',
    '## Imagem de capa',
    '',
    `| Campo | Valor |`,
    `|---|---|`,
    `| Imagem atual | ${art.imagem.atual} |`,
    `| Proposta | ${art.imagem.proposta} |`,
    `| Licença e autorização | ${art.imagem.licenca} |`,
    ...(art.imagem.alternativa ? [`| Alternativa | ${art.imagem.alternativa} |`] : []),
    `| Largura mínima | ${art.imagem.larguraMinima} px, sem ampliação artificial |`,
    `| Texto alternativo | ${art.imagem.alt} |`,
    `| Legenda | ${art.imagem.legenda} |`,
    `| Crédito | ${art.imagem.credito} |`,
    ...(art.imagem.observacao ? [`| Observação | ${art.imagem.observacao} |`] : []),
    '',
    'A mesma imagem deve ser usada na página, no Open Graph, no Twitter Card, no RSS e no JSON-LD (o site já deriva todos do campo `imageUrl`).',
    '',
    '## Links internos sugeridos',
    '',
    ...art.linksInternos.map((l) => `- [${l.ancora}](/artigo/${l.slug})`),
    '',
    `## Texto integral corrigido (${words(art.content)} palavras)`,
    '',
    '```html',
    art.content,
    '```',
    '',
  ].join('\n');
  writeFileSync(join(dir, arquivo), md);
  linhas.push(art.slug);
});

const readme = [
  '# Fase 5.1 — Lote 01: propostas de revisão editorial',
  '',
  'Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado.**',
  '',
  '| # | Slug | Título revisado | Recomendação | Proposta |',
  '|---|---|---|---|---|',
  ...indice,
  '',
  '## Como foi feito',
  '',
  '- Os textos originais foram lidos do Neon de produção somente com SELECT.',
  '- Cada número, data, nome e acontecimento mantido tem fonte listada; o que não pôde ser confirmado foi retirado e está registrado em "Correções e evidências".',
  '- Slugs, categorias e datas editoriais não mudam. As 65 datas desconhecidas e a data do BMW M4 continuam sem alteração.',
  '- As fontes aparecem como links no texto. Quando a tabela de revisão editorial existir em produção, as mesmas fontes podem ser cadastradas no painel para a seção pública "Fontes e referências".',
  '',
  '## Imagens',
  '',
  'Nenhuma licença foi dada como comprovada. O acesso a Wikimedia Commons, Unsplash e Postimages está bloqueado na rede desta sessão, então as imagens propostas estão marcadas como **PENDENTE**. Antes de aprovar cada imagem é preciso abrir a página de origem, confirmar autor, licença e largura (mínimo 1200 px) e só então informar `imageUrl`, texto alternativo, legenda e crédito. Por isso os campos de imagem **não estão no plano** abaixo.',
  '',
  '## Plano de aplicação futura',
  '',
  '`lote-01.plano.json` está no formato `futuroagora/correcoes@1` e passa na validação do script `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash do estado atual em produção; se o artigo mudar antes da aplicação, o script recusa a entrada.',
  '',
  'Ele só deve ser usado após sua aprovação, primeiro em dry-run (`npm run editorial:apply -- --plan … --report`). A aplicação em produção exige as confirmações descritas no script e não foi executada.',
  '',
  'Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-1-lote-01/gerar.mjs`.',
  '',
];
writeFileSync(join(dir, 'README.md'), readme.join('\n'));
console.log(`OK: ${linhas.length} propostas, plano validado.`);
