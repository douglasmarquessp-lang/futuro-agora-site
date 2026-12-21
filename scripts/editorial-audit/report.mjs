#!/usr/bin/env node
// Gera docs/auditoria-seo/fase4-pendencias-editoriais.md a partir do retrato
// somente leitura da produção (fase4-producao-editorial.json). Não acessa o
// banco e não altera nenhum artigo: apenas escreve o relatório em Markdown.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LEVELS, assessArticle, extractiveSummary, rowToArticle, splitSentences } from './report-lib.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const docs = join(root, 'docs', 'auditoria-seo')
const snapshot = JSON.parse(readFileSync(join(docs, 'fase4-producao-editorial.json'), 'utf8'))
const articles = snapshot.artigos.map(rowToArticle)

// Descrições SEO já publicadas dos 6 artigos sem resumo (lidas em produção).
const EMPTY_EXCERPT_META = {
  'ia-armas-biologicas': 'Em um movimento que reforça as crescentes preocupações com os riscos existenciais da inteligência artificial, as gigantes do setor OpenAI e Anthropic uniram forças com outros laboratórios de IA, executivos e cientistas para assinar uma carta aberta endereçada a legisladores americanos. O documento pede medidas urgentes para melhorar o rastreamento de sequências de DNA sintético que poderiam ser utilizadas no desenvolvimento de armas biológicas com auxílio de sistemas de inteligência artificial.',
  'ia-elimina-empregos': 'Demissões no setor de tecnologia, compra de startups e o papel da inteligência artificial no mercado de trabalho em 2026.',
  'oracle-demite-funcionarios-por-ia': 'Gigante de tecnologia admite em documento oficial que a adoção da inteligência artificial substituiu milhares de trabalhadores — e avisa que os cortes podem continuar. O Brasil precisa prestar atenção.',
  'openai-lanca-jalapeno': 'Em parceria com a Broadcom, a criadora do ChatGPT apresentou seu primeiro processador customizado para inteligência artificial — um ASIC desenvolvido em tempo recorde e projetado do zero para inferência de grandes modelos de linguagem',
  'android-12-novas-armas-golpes-roubo-celular-pix': 'Entenda os 12 novos recursos do Android 17 contra roubo de celular, senhas de uso único e o golpe do Pix falso, focados na segurança de dados do brasileiro.',
  'xbox-demissoes-3200-cortes-ocultos-estudios-vendidos': 'Entenda os bastidores da maior reestruturação da história do Xbox pela Microsoft, os cortes de 3.200 empregos e as revelações de demissões em estúdios parceiros.',
}

const SUMMARY_REMARKS = {
  'ia-armas-biologicas': 'A primeira frase ultrapassa 300 caracteres; proposta usa a segunda frase, que descreve o fato. A primeira traz avaliação ("riscos existenciais") e deve ser reescrita pelo editor se for mantida.',
  'oracle-demite-funcionarios-por-ia': 'A frase "O Brasil precisa prestar atenção." é opinativa; sugere-se removê-la do resumo.',
  'openai-lanca-jalapeno': 'A descrição original não termina com ponto final; a proposta só acrescenta o ponto.',
  'android-12-novas-armas-golpes-roubo-celular-pix': 'Título fala em "Android" e o resumo em "Android 17": confirmar a versão no texto antes de aprovar.',
  'xbox-demissoes-3200-cortes-ocultos-estudios-vendidos': '"Maior reestruturação da história" é afirmação que precisa de fonte; sem ela, remover o superlativo.',
}

// Frases da descrição usadas no resumo proposto ([início, fim)); o padrão é
// usar todas as que couberem em 300 caracteres.
const SUMMARY_SENTENCES = {
  'ia-armas-biologicas': [1, 2],
  'oracle-demite-funcionarios-por-ia': [0, 1],
}

// Observações levantadas na leitura do acervo (Fases 3 e 4) que não saem de
// um campo isolado do banco.
const NOTES = {}
function note(slug, level, text) {
  if (!articles.some((article) => article.slug === slug)) throw new Error(`slug desconhecido: ${slug}`)
  ;(NOTES[slug] ||= []).push([level, text])
}

for (const [a, b] of snapshot.observacoes.capasDuplicadas) {
  note(a, 'P3', `Mesma imagem de capa de "${b}": usar capas distintas para não confundir as matérias no Discover.`)
  note(b, 'P3', `Mesma imagem de capa de "${a}": usar capas distintas para não confundir as matérias no Discover.`)
}

const DATE_SENSITIVE = {
  'anthropic-lanca-programa': 'Texto cita "17 de julho de 2026", posterior ao cadastro (Fase 3): confirmar se houve edição e registrar a data de atualização.',
  'gta-6-data-lancamento-preco-tudo-que-se-sabe': 'Título afirma "Data de Lançamento Confirmada" e o texto cita datas posteriores ao cadastro: verificar se a informação ainda vale e publicar atualização ou nota de correção.',
  'google-lanca-pixel-11-tensor-g6-gemini': 'Texto cita "20 de agosto" sem ano, posterior ao cadastro: indicar o ano e revisar se o evento já ocorreu.',
  'elden-ring-tarnished-edition-switch-2-lancamento': 'Título anuncia lançamento "em 28 de agosto": a data já passou; atualizar o texto com o que ocorreu ou indicar que é notícia de época.',
  'gta-6-vazamentos-gameplay-take-two-justica': 'Texto cita "27 de agosto" sem ano, posterior ao cadastro: indicar o ano e revisar o andamento do processo.',
  'google-lanca-gemini-3-7-flash-codigo-agentes': 'Texto cita prazos em 31/12/2026 e 01/01/2027: revisar após essas datas.',
  'witcher-3-remastered-gratuito-switch-2-battlenet': 'Texto cita "29 de setembro" sem ano, posterior ao cadastro: indicar o ano e revisar se o lançamento ocorreu.',
  'brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21': 'Título e texto usam referência relativa ("nesta segunda-feira (21)"): após a votação, publicar atualização com o resultado e a data absoluta.',
  'strictlyvc-los-angeles': 'Evento de 2025 cadastrado em 2026: deixar claro no texto que se trata de cobertura retrospectiva ou do ano a que se refere.',
}
for (const [slug, text] of Object.entries(DATE_SENSITIVE)) note(slug, 'P2', text)

const CLUSTERS = [
  ['GPT-5.6', ['ia-mais-poderosa-do-mundo', 'sol-terra-luna', 'usa-china-ia', 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work']],
  ['agentes da OpenAI escapando de testes', ['modelos-ia-openai-anthropic-escapam-testes-seguranca', 'agente-ia-openai-invade-hugging-face']],
  ['telescópio Swift', ['nasa-missao-resgate-telescopio-swift-robo-link', 'telescopio-swift-nasa-captura-buraco-negro-errante']],
  ['demissões ligadas à IA', ['ia-elimina-empregos', 'oracle-demite-funcionarios-por-ia', 'xbox-demissoes-3200-cortes-ocultos-estudios-vendidos']],
  ['GTA 6', ['gta-6-data-lancamento-preco-tudo-que-se-sabe', 'gta-6-vazamentos-gameplay-take-two-justica', 'gta-6-jogo-do-ano-the-game-awards-2026']],
]
for (const [topic, slugs] of CLUSTERS) {
  for (const slug of slugs) {
    const others = slugs.filter((other) => other !== slug).map((other) => `\`${other}\``).join(', ')
    note(slug, 'P3', `Mesmo tema (${topic}) de ${others}: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.`)
  }
}

const reports = articles.map((article) => assessArticle(article, { notes: NOTES }))
const count = (predicate) => articles.filter(predicate).length
const byPriority = (level) => reports.filter((report) => report.priority === level).length

const lines = []
const out = (text = '') => lines.push(text)

out('# Fase 4 — Pendências editoriais do acervo publicado')
out()
out('> Relatório gerado por `npm run editorial:report` a partir de `fase4-producao-editorial.json` (leitura somente de produção em 21/12/2026). **Nenhum artigo foi alterado.** Toda correção de conteúdo publicado aguarda aprovação do responsável editorial.')
out()
out('## 1. Visão geral')
out()
out('| Indicador | Artigos |')
out('| --- | ---: |')
out(`| Publicados analisados | ${articles.length} |`)
out(`| Resumo vazio | ${count((a) => a.excerptLength === 0)} |`)
out(`| Resumo com menos de 80 caracteres | ${count((a) => a.excerptLength > 0 && a.excerptLength < 80)} |`)
out(`| Sem descrição SEO | ${count((a) => a.metaLength === 0)} |`)
out(`| Descrição SEO acima de 160 caracteres | ${count((a) => a.metaLength > 160)} |`)
out(`| Título acima de 100 caracteres | ${count((a) => a.titleLength > 100)} |`)
out(`| Sem nenhum link para fonte externa | ${count((a) => a.externalLinks === 0)} |`)
out(`| Crédito "Unsplash / CC0" incorreto no texto | ${count((a) => a.citesCc0)} |`)
out(`| Sem texto alternativo, crédito e legenda da capa | ${count((a) => !a.hasCms)} |`)
out(`| Capa no Postimages (origem não rastreável) | ${count((a) => a.imageHost === 'i.postimg.cc')} |`)
out(`| Capa do Unsplash em 800 px | ${count((a) => a.imageHost === 'images.unsplash.com')} |`)
out(`| Sem data de publicação gravada (65 desconhecidas + BMW M4 com data provável não gravada, Fase 3) | ${count((a) => !a.publishedAt)} |`)
out(`| Com autoria identificada (Douglas Marques) | ${articles.length} |`)
out()
out(`Prioridades: **${byPriority('P1')}** artigos com pendência P1, **${byPriority('P2')}** com P2 como maior pendência e **${byPriority('P3')}** com P3.`)
out()
out('Critérios: **P1** afeta confiança ou elegibilidade (sem fontes, sem resumo, sem descrição, direitos de imagem incertos); **P2** afeta qualidade e transparência (crédito, título, datas, licença); **P3** é refinamento.')
out()
out('Achados do acervo inteiro: ' + [
  snapshot.observacoes.secaoFontes,
  snapshot.observacoes.imagensNoCorpoSemAlt,
  `${snapshot.observacoes.markdownLegado} artigos antigos ainda estão em Markdown.`,
  snapshot.observacoes.frasesDuplicadas,
].join(' '))
out()
out('## 2. Resumos dos 6 artigos sem resumo — proposta para aprovação')
out()
out('Desde esta fase o site já exibe, no RSS, nos metadados e nos dados estruturados, um resumo técnico retirado da descrição SEO existente. A proposta abaixo é **extrativa** (frases inteiras da descrição já publicada, sem acrescentar informação) e só seria gravada no campo "resumo" após aprovação.')
out()
out('| Artigo | Resumo proposto | Observação para o editor |')
out('| --- | --- | --- |')
for (const [slug, meta] of Object.entries(EMPTY_EXCERPT_META)) {
  const sentences = splitSentences(meta)
  const proposal = extractiveSummary(sentences.slice(...(SUMMARY_SENTENCES[slug] || [0])).join(' '))
  out(`| \`${slug}\` | ${proposal} | ${SUMMARY_REMARKS[slug] || 'Texto idêntico à descrição SEO publicada.'} |`)
}
out()
out('## 3. Tabela consolidada')
out()
out('| # | Artigo | Prioridade | Pendências | Fontes | Capa |')
out('| ---: | --- | --- | ---: | ---: | --- |')
reports.forEach((report, index) => {
  const article = articles[index]
  out(`| ${index + 1} | \`${report.slug}\` | ${report.priority || '—'} | ${report.findings.length} | ${article.externalLinks} | ${article.imageHost || '—'} |`)
})
out()
out('## 4. Pendências por artigo')
out()
reports.forEach((report, index) => {
  out(`### ${index + 1}. ${report.title}`)
  out()
  out(`\`/artigo/${report.slug}\` — prioridade **${LEVELS[report.priority] || 'sem pendências'}**`)
  out()
  for (const finding of report.findings) out(`- **${finding.level}** ${finding.text}`)
  out()
})

writeFileSync(join(docs, 'fase4-pendencias-editoriais.md'), lines.join('\n'))
console.log(`Relatório gerado: ${reports.length} artigos, P1=${byPriority('P1')} P2=${byPriority('P2')} P3=${byPriority('P3')}`)
