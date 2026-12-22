// Gera os documentos de revisão do lote 02 e o plano de correções (somente para dry-run).
// Uso: node docs/auditoria-seo/fase5-1-lote-02/gerar.mjs
// Não acessa banco de dados. Os hashes "hashAntes" foram calculados em produção por consulta
// SELECT (STATE_HASH_SQL_LEGADO, formato estado@3, esquema atual de produção) e garantem que o plano só se aplica se o artigo não mudou desde a leitura.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAN_FORMAT, validatePlan } from '../../../scripts/editorial-corrections/apply.mjs';
import { artigos1 } from './artigos-1.mjs';
import { artigos2 } from './artigos-2.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const originais = JSON.parse(readFileSync(join(dir, 'originais.json'), 'utf8'));
const artigos = [...artigos1, ...artigos2].map((art) => {
  const o = originais[art.slug];
  if (!o) throw new Error(`${art.slug}: original não encontrado`);
  return { ...art, categoria: o.categoria.trim(), original: o };
});

// Estado estado@3 lido do Neon de produção (somente SELECT, STATE_HASH_SQL_LEGADO) em 22/12/2026.
const HASH_ANTES = Object.fromEntries(JSON.parse(readFileSync(join(dir, '..', 'estado-producao-estado3.json'), 'utf8')).artigos);

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const show = (v) => (v === null ? '_(vazio no banco)_' : v === '' ? '_(texto vazio)_' : v);

// Imagens ficam fora do plano até a licença de cada uma ser aprovada.
const plano = {
  formato: PLAN_FORMAT,
  lote: 'fase5-1-lote-02',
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
writeFileSync(join(dir, 'lote-02.plano.json'), `${JSON.stringify(plano, null, 1)}\n`);

const linhas = [];
const indice = [];
artigos.forEach((art, i) => {
  const n = String(i + 1).padStart(2, '0');
  const arquivo = `${n}-${art.slug}.md`;
  indice.push(`| ${n} | \`${art.slug}\` | ${art.title} | ${art.recomendacao ? 'Reescrever' : 'Corrigir'} | [${arquivo}](${arquivo}) |`);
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
  '# Fase 5.1 — Lote 02: propostas de revisão editorial',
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
  '- As 10 matérias foram conferidas com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-02.json`) e novas buscas: desatualizações (liberação do GPT-5.6 em 9/07/2026, fim das restrições à Anthropic em 30/06/2026, corte de preços de 30/07/2026) foram incorporadas, e trechos sem fonte foram retirados.',
  '',
  '## Imagens',
  '',
  'Nenhuma licença foi dada como comprovada. O acesso a Wikimedia Commons, Unsplash e Postimages está bloqueado na rede desta sessão, então as imagens propostas estão marcadas como **NÃO VERIFICADA** e nenhuma foi aprovada. Antes de aprovar cada imagem é preciso abrir a página de origem, confirmar autor, licença e largura (mínimo 1200 px) e só então informar `imageUrl`, texto alternativo, legenda e crédito. Por isso os campos de imagem **não estão no plano** abaixo.',
  '',
  '## Plano de aplicação futura',
  '',
  '`lote-02.plano.json` está no formato `futuroagora/correcoes@3` e passa na validação do script `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@3` do artigo em produção (codificação canônica com prefixo de tamanho), que cobre identidade, textos, SEO, tags, dados da capa (endereço, alt, crédito, legenda, autor, licença, origem e identificação sintética), slug, categoria, status, autor, datas de publicação e de atualização, patrocínio, checklist, fontes, evidências internas e notas de correção com seus metadados. Se qualquer item mudar entre a aprovação e a aplicação, o lote inteiro é recusado; um artigo só pode ficar de fora por exclusão explícita (`--excluir`), que exige novo dry-run.',
  '',
  'Antes de gravar, o script exige as quatro tabelas e grava e relê um backup selado. Na reversão, um artigo editado depois no painel vai para revisão manual sem nenhuma alteração (texto, fontes e nota pública ficam); fontes citadas pelo texto restaurado ou acrescentadas pelo editor são mantidas; a data real da reversão é registrada. Procedimento completo em `docs/auditoria-seo/correcoes-operacao.md`.',
  '',
  'Gravar exige as tabelas `ArticleEditorialReview` e `ArticleCorrectionNote`, que **não existem em produção** e não foram criadas. Por isso, hoje, só o dry-run funciona contra produção.',
  '',
  'Ele só deve ser usado após sua aprovação, primeiro em dry-run (`npm run editorial:apply -- --plan … --report`). A aplicação em produção exige as confirmações descritas no script e não foi executada.',
  '',
  'Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-1-lote-02/gerar.mjs`.',
  '',
];
writeFileSync(join(dir, 'README.md'), readme.join('\n'));
console.log(`OK: ${linhas.length} propostas, plano validado.`);
