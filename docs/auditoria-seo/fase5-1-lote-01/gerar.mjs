// Gera os documentos de revisão do lote 01 e o plano de correções (somente para dry-run).
// Uso: node docs/auditoria-seo/fase5-1-lote-01/gerar.mjs
// Não acessa banco de dados. Os hashes "hashAntes" foram calculados em produção por consulta
// SELECT (STATE_HASH_SQL_LEGADO, formato estado@2, esquema atual de produção) e garantem que o plano só se aplica se o artigo não mudou desde a leitura.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAN_FORMAT, validatePlan } from '../../../scripts/editorial-corrections/apply.mjs';
import { artigos1 } from './artigos-1.mjs';
import { artigos2 } from './artigos-2.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const artigos = [...artigos1, ...artigos2];

// Estado estado@2 lido do Neon de produção (somente SELECT, STATE_HASH_SQL_LEGADO) em 21/12/2026.
const HASH_ANTES = {
  'bmw-m4-alto-desempenho': '3be30b40351ff1d2ee94552c979249d4afe916e549339ba1125275bf31a01240',
  '5-funcoes-samsung': 'b3ec002b1e4103f62fe2455cd48030e3c3c6e947da9631ca08be5fe28ca7d25f',
  'o-esportivo-alemao': 'c7f920051508993106960b47dd7a15083c36931a83e8b1fc5d3238f258b795cc',
  'doj-defende-turbinas-a-gas': '56d50dab94809e1f37fdbeb807e40d8fc8f7b9ecd345a963e5cbeef4d9a78be1',
  'strictlyvc-los-angeles': '373e7f4eeb86f47aca007e4258c4c1a55695d2857185096a59720e3e079da5dc',
  'canada-proibir-empresas-usar-dados': 'f961f8eee6b4ae7a383adbeb9536e322b54d99b0cba61b42f363dbb438aae092',
  'anthropic-lanca-programa': '37a5a0389022c2be2ac6ae4e19c8cb67cfbd0688608245095c6fd0b1785096ed',
  'ia-data-center': '1b5215a1fefe53b0560cc8bfacbb73d1277513ef37771a9a23fe083764e86ae4',
  'trump-assina-decreto-ia': 'f8a3558eb195a19656d7f9fdab9e816a8014febb35b45a5c657fb3172701c28a',
  'ia-armas-biologicas': '9fde618791ee1feefa4ccfe71bb022d063c7302a473928c8f1fc628fc3c1ad82',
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
  indice.push(`| ${n} | \`${art.slug}\` | ${art.title} | ${art.recomendacao ? 'Reescrever (decidido)' : 'Corrigir'} | [${arquivo}](${arquivo}) |`);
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
  '- As fontes aparecem como links no texto e também entram no plano (`fontes`): na aplicação, são somadas às fontes do checklist editorial (`ArticleEditorialReview.sources`), alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão.',
  '- Cada artigo recebe uma nota pública de correção (`ArticleCorrectionNote`), exibida ao fim da matéria na seção "Correções e atualizações", com a data real da aplicação, e publicada no JSON-LD como `CorrectionComment`. A data de atualização (`dateModified`) passa a ser a da nota.',
  '- Fatos confirmados nesta revisão final: tração traseira do BMW M4 no Brasil; ficha oficial do Bovensiepen 05 GT (305 km/h, não 306); palestrante de abertura do StrictlyVC; prazos da ordem executiva 14409; datas do Claude Corps; signatários da carta sobre biossegurança; decisões de 19 e 30 de outubro de 2026 no caso xAI. A Samsung foi reescrita com cinco funções documentadas pela própria fabricante.',
  '',
  '## Imagens',
  '',
  'Nenhuma licença foi dada como comprovada. O acesso a Wikimedia Commons, Unsplash e Postimages está bloqueado na rede desta sessão, então as imagens propostas estão marcadas como **NÃO VERIFICADA** e nenhuma foi aprovada. Antes de aprovar cada imagem é preciso abrir a página de origem, confirmar autor, licença e largura (mínimo 1200 px) e só então informar `imageUrl`, texto alternativo, legenda e crédito. Por isso os campos de imagem **não estão no plano** abaixo.',
  '',
  '## Plano de aplicação futura',
  '',
  '`lote-01.plano.json` está no formato `futuroagora/correcoes@2` e passa na validação do script `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@2` do artigo em produção, que cobre textos, SEO, tags, imagem, slug, categoria, status, autor, data de publicação, patrocínio, fontes e notas de correção. Se qualquer um desses itens mudar entre a aprovação e a aplicação, o script recusa a entrada.',
  '',
  'Antes de gravar, o script faz um backup por artigo. A reversão é feita campo a campo: só desfaz o que continua igual ao que o plano gravou, preserva edições feitas depois no painel (textos, fontes, data de atualização) e registra na auditoria o que foi preservado.',
  '',
  'Gravar exige as tabelas `ArticleEditorialReview` e `ArticleCorrectionNote`, que **não existem em produção** e não foram criadas. Por isso, hoje, só o dry-run funciona contra produção.',
  '',
  'Ele só deve ser usado após sua aprovação, primeiro em dry-run (`npm run editorial:apply -- --plan … --report`). A aplicação em produção exige as confirmações descritas no script e não foi executada.',
  '',
  'Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-1-lote-01/gerar.mjs`.',
  '',
];
writeFileSync(join(dir, 'README.md'), readme.join('\n'));
console.log(`OK: ${linhas.length} propostas, plano validado.`);
