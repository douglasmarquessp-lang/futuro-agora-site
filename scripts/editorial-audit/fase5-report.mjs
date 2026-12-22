#!/usr/bin/env node
// Gera os relatórios da Fase 5 a partir de arquivos já exportados (somente
// leitura da produção). Não acessa o banco e não altera artigos nem imagens.
//   docs/auditoria-seo/fase5-relatorio-artigos.md   (relatório individual, em lotes de até 10)
//   docs/auditoria-seo/fase5-inventario-imagens.md  (inventário de licenças das capas)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { assessArticle, rowToArticle, LEVELS } from './report-lib.mjs'
import { classifyCover, markDuplicates, rowsFromSnapshot, MIN_COVER_WIDTH } from './image-inventory-lib.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const docs = join(root, 'docs', 'auditoria-seo')
const read = (name) => JSON.parse(readFileSync(join(docs, name), 'utf8'))

export const STATUS_LABEL = {
  confirmada: 'Confirmada',
  incorreta: 'Incorreta',
  desatualizada: 'Desatualizada',
  'nao-verificavel': 'Não verificável',
}

export const PROBLEM_LABEL = {
  'sem-credito': 'sem crédito',
  'credito-cc0-incorreto': 'crédito "CC0" incorreto (Unsplash não é CC0)',
  'credito-cita-hospedagem': 'crédito cita a hospedagem (Postimages) em vez do autor',
  'credito-diverge-da-capa': 'crédito não corresponde à imagem exibida',
  'largura-abaixo-de-1200': `largura solicitada abaixo de ${MIN_COVER_WIDTH} px`,
  'amp-na-url': 'URL com "&amp;" gravado no banco',
  'rehospedagem-postimages': 'imagem re-hospedada no Postimages (origem não rastreável pelo leitor)',
  'imagem-sem-relacao-com-o-tema': 'imagem sem relação com o tema',
  'sem-aviso-de-ia': 'possível imagem gerada por IA sem aviso',
  'sem-alt-especifico': 'sem texto alternativo específico',
  'capa-repetida': 'capa repetida em outro artigo',
}

export const ACTION_LABEL = {
  manter: 'Manter',
  'manter-e-corrigir': 'Manter e corrigir crédito/resolução',
  'substituir-pela-origem': 'Substituir pela imagem servida da origem oficial',
  substituir: 'Substituir (licença não comprovada)',
}

export function loadFactChecks(dir = join(docs, 'fase5-checagem')) {
  const files = readdirSync(dir).filter((f) => /^lote-\d{2}\.json$/.test(f)).sort()
  return files.map((file) => ({ lote: file.replace('.json', ''), artigos: JSON.parse(readFileSync(join(dir, file), 'utf8')) }))
}

export function countStatuses(claims) {
  const counts = { confirmada: 0, incorreta: 0, desatualizada: 0, 'nao-verificavel': 0 }
  for (const claim of claims) counts[claim.status] += 1
  return counts
}

// Prioridade da correção: incorreta > desatualizada > não verificável.
export function correctionPriority(claims) {
  const counts = countStatuses(claims)
  if (counts.incorreta) return 'P1'
  if (counts.desatualizada) return 'P2'
  if (counts['nao-verificavel']) return 'P3'
  return null
}

export function relatedArticles(slug, groups, limit = 4) {
  const related = []
  for (const group of groups) {
    if (!group.artigos.includes(slug)) continue
    for (const other of group.artigos) if (other !== slug && !related.includes(other)) related.push(other)
  }
  return related.slice(0, limit)
}

const link = (url) => `[${url.replace(/^https:\/\//, '').slice(0, 70)}](${url})`
const md = (text) => String(text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')

function main() {
  const editorial = read('fase4-producao-editorial.json')
  const articles = new Map(editorial.artigos.map((row) => { const a = rowToArticle(row); return [a.slug, a] }))
  const images = markDuplicates(rowsFromSnapshot(read('fase5-imagens-producao.json')).map(classifyCover))
  const imageBySlug = new Map(images.map((item) => [item.slug, item]))
  const proposals = new Map(read('fase5-imagens-propostas.json').propostas.map((p) => [p.slug, p]))
  const groups = read('fase5-links-internos.json').grupos
  const lots = loadFactChecks()

  const allClaims = lots.flatMap((lot) => lot.artigos.flatMap((a) => a.afirmacoes))
  const totals = countStatuses(allClaims)
  const out = []
  out.push('# Fase 5 — Relatório individual dos 69 artigos')
  out.push('')
  out.push('Gerado por `npm run editorial:fase5` a partir de dados exportados da produção em modo somente leitura. **Nenhum artigo foi alterado.** As propostas abaixo aguardam aprovação, lote a lote (até 10 artigos por lote).')
  out.push('')
  out.push('Metodologia: cada afirmação verificável relevante (datas, números, nomes, citações, títulos) foi comparada com fontes primárias (comunicados oficiais, documentos de governo, artigos científicos, empresas envolvidas) ou, na falta delas, com reportagens de veículos reconhecidos. Afirmações sem fonte localizada foram marcadas como **não verificáveis**, nunca como confirmadas. Os links abaixo foram vistos nos resultados de busca ou são páginas oficiais canônicas; nenhum link foi deduzido.')
  out.push('')
  out.push(`Totais: ${totals.confirmada} confirmadas · ${totals.incorreta} incorretas · ${totals.desatualizada} desatualizadas · ${totals['nao-verificavel']} não verificáveis (em ${allClaims.length} afirmações).`)
  out.push('')
  out.push('Dias da semana: o verificador automático (`scripts/editorial-audit/weekday-check.mjs`) encontrou 2 incoerências no acervo — `ia-elimina-empregos` ("segunda-feira, 23 de junho": foi terça) e `usa-china-ia` ("domingo, 29 de junho": foi segunda).')
  out.push('')

  const summaryRows = []
  for (const lot of lots) {
    for (const entry of lot.artigos) {
      const counts = countStatuses(entry.afirmacoes)
      summaryRows.push([lot.lote, entry.slug, correctionPriority(entry.afirmacoes) ?? '—', counts, imageBySlug.get(entry.slug)])
    }
  }
  out.push('## Resumo por artigo')
  out.push('')
  out.push('| Lote | Artigo | Prioridade da correção | Conf. | Incor. | Desat. | N/verif. | Capa |')
  out.push('|---|---|---|---|---|---|---|---|')
  for (const [lote, slug, prio, c, img] of summaryRows) {
    out.push(`| ${lote} | \`${slug}\` | ${prio} | ${c.confirmada} | ${c.incorreta} | ${c.desatualizada} | ${c['nao-verificavel']} | ${ACTION_LABEL[img.acao]} |`)
  }
  out.push('')
  out.push('Prioridade: P1 = há afirmação incorreta (corrigir com nota de correção); P2 = há informação desatualizada (atualização datada); P3 = há afirmação sem fonte (citar fonte ou remover).')
  out.push('')

  let index = 0
  for (const lot of lots) {
    out.push(`## ${lot.lote.replace('lote-', 'Lote ')} — propostas para aprovação`)
    out.push('')
    for (const entry of lot.artigos) {
      index += 1
      const article = articles.get(entry.slug)
      const image = imageBySlug.get(entry.slug)
      const proposal = proposals.get(entry.slug)
      const assessment = assessArticle(article)
      out.push(`### ${index}. ${article.title}`)
      out.push('')
      out.push(`Slug (preservado): \`${entry.slug}\``)
      out.push('')
      const counts = countStatuses(entry.afirmacoes)
      out.push(`**Checagem:** ${counts.confirmada} confirmada(s), ${counts.incorreta} incorreta(s), ${counts.desatualizada} desatualizada(s), ${counts['nao-verificavel']} não verificável(is).`)
      out.push('')
      out.push('| Afirmação | Classificação | Evidência | Fontes |')
      out.push('|---|---|---|---|')
      for (const claim of entry.afirmacoes) {
        out.push(`| ${md(claim.afirmacao)} | ${STATUS_LABEL[claim.status]} | ${md(claim.evidencia)} | ${claim.fontes.map(link).join('<br>') || '—'} |`)
      }
      out.push('')
      out.push(`**Proposta de correção:** ${entry.correcao}`)
      out.push('')
      out.push(`**Capa:** ${ACTION_LABEL[image.acao]}. Origem: ${image.detalhe}. Licença: ${image.licenca}.${image.problemas.length ? ` Problemas: ${image.problemas.map((p) => PROBLEM_LABEL[p]).join('; ')}.` : ''}`)
      out.push('')
      out.push(`- Texto alternativo proposto: "${proposal.alt}"`)
      out.push(`- Legenda proposta: "${proposal.legenda}"`)
      out.push(`- Crédito proposto: ${proposal.credito}`)
      out.push(`- Fonte sugerida para a imagem: ${link(proposal.fonteSugerida)}`)
      out.push('')
      const related = relatedArticles(entry.slug, groups)
      if (related.length) out.push(`**Links internos sugeridos:** ${related.map((s) => `\`/artigo/${s}\``).join(', ')}`)
      out.push('')
      if (assessment.findings.length) {
        out.push('**Pendências editoriais da Fase 4 (título, resumo, descrição, datas):**')
        for (const finding of assessment.findings) out.push(`- ${LEVELS[finding.level]}: ${finding.text}`)
        out.push('')
      }
    }
  }
  writeFileSync(join(docs, 'fase5-relatorio-artigos.md'), `${out.join('\n')}\n`)

  // Inventário de imagens.
  const inv = []
  const tally = (key) => images.reduce((acc, item) => ({ ...acc, [item[key]]: (acc[item[key]] || 0) + 1 }), {})
  inv.push('# Fase 5 — Inventário de licenças das imagens de capa')
  inv.push('')
  inv.push('Gerado por `npm run editorial:fase5`. Fonte: consulta somente leitura ao banco de produção (`fase5-imagens-producao.json`). **Nenhuma imagem foi alterada.**')
  inv.push('')
  inv.push('Limitações declaradas: o ambiente de auditoria só alcança parte dos hosts de imagem; por isso a resolução real só foi medida onde indicado. Nos demais casos, a coluna "Largura" mostra a largura **solicitada na URL** (ex.: `w=800` do Unsplash), não a do original. Autor, URL original e permissões de fotos de banco precisam ser confirmados na página da foto antes da publicação; nenhum autor foi presumido.')
  inv.push('')
  inv.push('## Resumo')
  inv.push('')
  for (const [action, count] of Object.entries(tally('acao'))) inv.push(`- ${ACTION_LABEL[action]}: ${count}`)
  inv.push('')
  const problemCount = {}
  for (const item of images) for (const p of item.problemas) problemCount[p] = (problemCount[p] || 0) + 1
  inv.push('Problemas encontrados:')
  for (const [p, n] of Object.entries(problemCount).sort((a, b) => b[1] - a[1])) inv.push(`- ${PROBLEM_LABEL[p]}: ${n}`)
  inv.push('')
  inv.push('## Regras de licença aplicadas')
  inv.push('')
  inv.push('- **Unsplash**: licença própria do Unsplash — uso comercial permitido, sem exigência de atribuição, mas **não é CC0** e proíbe compilar as fotos para replicar serviço semelhante. Recomenda-se creditar "Foto: Nome/Unsplash".')
  inv.push('- **Pexels**: licença própria do Pexels, semelhante à do Unsplash.')
  inv.push('- **NASA**: em geral sem copyright, conforme as diretrizes de mídia da NASA; exige crédito e proíbe sugerir endosso. Imagens de parceiros (ESA, universidades) seguem os termos do parceiro.')
  inv.push('- **ESO**: CC BY 4.0, crédito "ESO/..." obrigatório. **ESA**: CC BY-SA 3.0 IGO ou termos da página; dados Copernicus exigem a menção "contém dados Copernicus Sentinel modificados".')
  inv.push('- **Material de divulgação de empresas** (Google, OpenAI, Rockstar, CD Projekt etc.): uso editorial em cobertura jornalística, com crédito "Divulgação/Empresa"; servir a partir da página oficial ou de cópia própria com registro da origem.')
  inv.push('- **Imagens geradas por IA**: só como ilustração, com aviso visível "Imagem ilustrativa gerada por IA" e nunca representando fatos ou pessoas reais.')
  inv.push('- **Postimages** é só hospedagem: não é autor nem licença. Toda capa re-hospedada deve ter a origem identificada ou ser substituída.')
  inv.push('')
  inv.push('## Inventário por artigo')
  inv.push('')
  inv.push('| Artigo | Origem identificada | Licença | Situação | Crédito atual | Largura | Problemas | Ação |')
  inv.push('|---|---|---|---|---|---|---|---|')
  for (const item of images) {
    const width = item.largura ? `${item.largura} px${item.larguraMedida ? ' (medida)' : ' (solicitada)'}` : 'não medida'
    inv.push(`| \`${item.slug}\` | ${md(item.detalhe)} | ${md(item.licenca)} | ${item.statusLicenca} | ${md(item.creditoAtual) || '—'} | ${width} | ${item.problemas.map((p) => PROBLEM_LABEL[p]).join('; ') || '—'} | ${ACTION_LABEL[item.acao]} |`)
  }
  inv.push('')
  inv.push('## Propostas de substituição, texto alternativo, legenda e crédito')
  inv.push('')
  inv.push('O texto alternativo descreve a imagem **recomendada** e deve ser conferido visualmente quando a imagem definitiva for escolhida.')
  inv.push('')
  inv.push('| Artigo | Fonte sugerida | Texto alternativo | Legenda | Crédito |')
  inv.push('|---|---|---|---|---|')
  for (const item of images) {
    const p = proposals.get(item.slug)
    inv.push(`| \`${item.slug}\` | ${link(p.fonteSugerida)} | ${md(p.alt)} | ${md(p.legenda)} | ${md(p.credito)} |`)
  }
  writeFileSync(join(docs, 'fase5-inventario-imagens.md'), `${inv.join('\n')}\n`)
  console.log(`Relatórios gerados: ${index} artigos, ${images.length} capas.`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
