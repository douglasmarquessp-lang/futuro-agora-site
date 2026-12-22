// Regras do relatório editorial da Fase 4. Funções puras: recebem os dados
// já lidos do banco (somente leitura) e devolvem pendências. Nada aqui
// escreve no banco nem altera conteúdo publicado.

export const COLUMNS = [
  'slug', 'title', 'titleLength', 'excerptLength', 'metaLength', 'imageHost',
  'imageAmp', 'externalLinks', 'citesCc0', 'aiImageNote', 'publishedAt', 'hasCms',
]

export function rowToArticle(row) {
  return Object.fromEntries(COLUMNS.map((key, index) => [key, row[index]]))
}

// Expressões de tom sensacionalista ou opinativo no título. A lista é
// deliberadamente pequena e literal: cada ocorrência vira só uma sugestão de
// revisão humana, nunca uma alteração automática.
export const SENSATIONAL_PATTERNS = [
  /apaga as luzes/i, /alerta c[óo]smico/i, /corrida alucinante/i, /^hist[óo]rico:/i,
  /alerta em washington/i, /\bfinalmente\b/i, /mas a que custo\?/i, /precisa prestar aten[çc][ãa]o/i,
  /que poucos comentam/i, /mais poderosa do mundo/i, /impressionante/i, /\besconde\b/i,
  /\barmas\b.*golpes/i, /provavelmente n[ãa]o conhece/i,
]

export const LEVELS = { P1: 'P1 — alta', P2: 'P2 — média', P3: 'P3 — baixa' }

function imageFindings(article) {
  const host = article.imageHost || ''
  const found = []
  if (!host) {
    found.push(['P1', 'Sem imagem de capa.'])
  } else if (host === '/media') {
    found.push(['P3', 'Capa enviada ao próprio site: confirmar dimensões mínimas de 1200 px e registrar a origem.'])
  } else if (host === 'i.postimg.cc') {
    found.push(['P2', 'Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.'])
  } else if (host === 'images.unsplash.com') {
    found.push(['P2', 'Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.'])
  } else if (host.includes('rockstargames')) {
    found.push(['P1', 'Capa é material promocional protegido por direitos autorais: confirmar que vem de kit de imprensa com uso editorial permitido e creditar a Rockstar Games.'])
  } else if (/nasa\.gov$/.test(host)) {
    found.push(['P3', 'Imagem da NASA (em geral de domínio público): creditar "NASA" e verificar se há terceiros na imagem.'])
  } else if (/esa\.int$|eso\.org$/.test(host)) {
    found.push(['P2', 'Imagem da ESA/ESO: as licenças exigem crédito específico (ex.: "ESA" ou "ESO/autor"). Registrar o crédito na capa.'])
  } else {
    found.push(['P2', `Imagem de imprensa (${host}): confirmar os termos de uso editorial e registrar o crédito da instituição ou empresa.`])
  }
  if (article.imageAmp) {
    found.push(['P3', 'URL da capa gravada com "&amp;": o site já corrige na leitura, mas o cadastro deve ser corrigido.'])
  }
  if (!article.hasCms) {
    found.push(['P2', 'Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.'])
  }
  return found
}

export function assessArticle(article, context = {}) {
  const findings = []
  const push = (level, text) => findings.push({ level, text })

  if (article.excerptLength === 0) {
    push('P1', 'Resumo vazio. Correção técnica ativa: o site usa a descrição SEO como resumo (sem inventar texto). Aprovar um resumo definitivo.')
  } else if (article.excerptLength < 80) {
    push('P3', `Resumo curto (${article.excerptLength} caracteres): pouco informativo em listagens, RSS e Discover.`)
  }

  if (article.metaLength === 0) {
    push('P1', 'Sem descrição SEO. O site usa o resumo como descrição; cadastrar uma descrição própria.')
  } else if (article.metaLength > 160) {
    push('P3', `Descrição SEO longa (${article.metaLength} caracteres): será cortada nos resultados de busca.`)
  } else if (article.metaLength < 70) {
    push('P3', `Descrição SEO curta (${article.metaLength} caracteres).`)
  }

  if (article.titleLength > 110) {
    push('P2', `Título muito longo (${article.titleLength} caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.`)
  } else if (article.titleLength > 70 && !article.hasCms) {
    push('P3', `Título de ${article.titleLength} caracteres sem título SEO: será cortado nos resultados de busca.`)
  }

  const sensational = SENSATIONAL_PATTERNS.filter((pattern) => pattern.test(article.title))
  if (sensational.length) {
    push('P2', 'Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).')
  }

  if (article.externalLinks === 0) {
    push('P1', 'Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).')
  }
  if (article.citesCc0) {
    push('P2', 'Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".')
  }

  for (const [level, text] of imageFindings(article)) push(level, text)

  if (!article.publishedAt) {
    push('P2', 'Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.')
  }

  for (const note of context.notes?.[article.slug] || []) push(note[0], note[1])

  findings.sort((a, b) => a.level.localeCompare(b.level))
  const priority = findings.length ? findings[0].level : null
  return { slug: article.slug, title: article.title, priority, findings }
}

// Resumo extrativo: frases inteiras da descrição SEO já publicada, até 300
// caracteres. Nunca acrescenta palavras; só pontua o final quando falta.
// Divide em frases só quando a pontuação é seguida de espaço, para não
// quebrar números como "3.200" ou "US$ 1,6".
export function splitSentences(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  return clean ? clean.split(/(?<=[.!?])\s+/) : []
}

export function extractiveSummary(text, max = 300) {
  let summary = ''
  for (const sentence of splitSentences(text)) {
    const next = summary ? `${summary} ${sentence}` : sentence
    if (next.length > max) break
    summary = next
  }
  if (!summary) return ''
  return /[.!?]$/.test(summary) ? summary : `${summary}.`
}
