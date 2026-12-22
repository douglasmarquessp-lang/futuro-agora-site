// Classificação das datas de publicação do acervo: confirmada, provável ou desconhecida.
// Nunca deriva uma data de publicação sem evidência; createdAt só é limite inferior.

// Commit cb97b4a (2026-07-02T16:04:27-03:00) introduziu a coluna "published" (rascunhos).
// Antes disso, todo artigo cadastrado ficava público no mesmo instante.
export const PUBLISHED_COLUMN_INTRODUCED = '2026-07-02T19:04:27.000Z';
// Commit 04e0711 (12/12/2026): visualizações deixaram de alterar updatedAt. Antes, cada visita o atualizava.
export const VIEWS_STOPPED_TOUCHING_UPDATED_AT = '2026-12-12T23:59:59.999Z';

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

// "21 de julho", "1º de julho de 2025". Sem ano, assume o ano do cadastro (indicado no relatório).
export function parseTextDate(text, fallbackYear) {
  const match = /^(\d{1,2})º? de ([a-zç]+)(?: de (\d{4}))?$/i.exec(text.trim());
  if (!match) return null;
  const month = MONTHS.indexOf(match[2].toLowerCase());
  if (month < 0) return null;
  return { day: Number(match[1]), month: month + 1, year: match[3] ? Number(match[3]) : fallbackYear, inferredYear: !match[3] };
}

const dayKey = ({ year, month, day }) => year * 10000 + month * 100 + day;
// Dia civil em São Paulo (UTC-3, sem horário de verão desde 2019).
function saoPauloDay(iso) {
  const date = new Date(new Date(iso).getTime() - 3 * 60 * 60 * 1000);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

export function classifyArticle(article) {
  const evidence = [];
  const flags = [];
  const created = saoPauloDay(article.createdAt);
  for (const raw of article.textDates ?? []) {
    const parsed = parseTextDate(raw, created.year);
    if (parsed && dayKey(parsed) > dayKey(created)) {
      flags.push(`texto cita "${raw}"${parsed.inferredYear ? ' (ano não informado)' : ''}, posterior ao cadastro: evento futuro anunciado ou edição posterior`);
    }
  }
  if (article.coverDate) {
    const [, year, month] = /^(\d{4})\/?(\d{2})$/.exec(article.coverDate) ?? [];
    if (year && Number(year) * 100 + Number(month) > created.year * 100 + created.month) {
      flags.push(`URL da capa contém ${article.coverDate}, posterior ao cadastro: capa trocada depois`);
    }
  }
  if (article.updatedAt && article.updatedAt <= VIEWS_STOPPED_TOUCHING_UPDATED_AT && !article.editedAt) {
    evidence.push('updatedAt descartado: até 12/12/2026 cada visualização alterava esse campo');
  }

  if (article.publishedAt) {
    evidence.unshift('ArticlePublication gravado pelo gatilho do banco no momento da publicação');
    return { status: 'confirmada', publishedAt: article.publishedAt, lowerBound: null, evidence, flags };
  }
  if (article.hasPublicationRow) {
    evidence.unshift('Linha de publicação existe sem data: artigo acompanhado desde o cadastro, ainda não publicado ou publicado sem registro');
    return { status: 'desconhecida', publishedAt: null, lowerBound: article.createdAt, evidence, flags };
  }
  if (article.published && article.createdAt < PUBLISHED_COLUMN_INTRODUCED) {
    evidence.unshift('Cadastrado antes da existência de rascunhos (commit cb97b4a, 02/07/2026 16:04 BRT): o cadastro tornava a matéria pública no mesmo instante');
    return { status: 'provavel', publishedAt: article.createdAt, lowerBound: article.createdAt, evidence, flags };
  }
  evidence.unshift('Sem registro de publicação. O painel publicava por padrão, mas permitia salvar rascunho: o cadastro é só limite inferior');
  return { status: 'desconhecida', publishedAt: null, lowerBound: article.createdAt, evidence, flags };
}

export function classifyInventory(articles) {
  const rows = articles.filter((article) => article.published).map((article) => ({ ...article, ...classifyArticle(article) }));
  const totals = { confirmada: 0, provavel: 0, desconhecida: 0 };
  for (const row of rows) totals[row.status]++;
  return { rows, totals };
}

const sp = (iso) => iso ? new Date(iso).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' }) : '—';
const label = { confirmada: 'Confirmada', provavel: 'Provável', desconhecida: 'Desconhecida' };

export function inventoryMarkdown({ rows, totals }, source) {
  const lines = [
    '# Fase 3 — Inventário das datas de publicação recuperáveis',
    '',
    `Fonte: ${source}`,
    '',
    'Horários em America/Sao_Paulo. "Limite inferior" é a data de cadastro: a matéria não pode ter sido publicada antes dela, mas pode ter sido depois.',
    'Nenhuma data foi gravada em produção. Somente datas **confirmadas** podem ser aplicadas pelo script de recuperação; as **prováveis** exigem evidência externa e aprovação.',
    '',
    '| Classificação | Artigos |',
    '| --- | ---: |',
    ...Object.entries(totals).map(([key, value]) => `| ${label[key]} | ${value} |`),
    `| **Total publicado** | **${rows.length}** |`,
    '',
  ];
  for (const status of ['confirmada', 'provavel', 'desconhecida']) {
    const group = rows.filter((row) => row.status === status);
    if (!group.length) continue;
    lines.push(`## ${label[status]} (${group.length})`, '');
    lines.push('| Slug | Cadastro | Publicação | Evidência | Alertas |', '| --- | --- | --- | --- | --- |');
    for (const row of group) {
      const published = row.status === 'desconhecida' ? `não antes de ${sp(row.lowerBound)}` : sp(row.publishedAt);
      const escape = (text) => text.replaceAll('|', '\\|');
      lines.push(`| \`${row.slug}\` | ${sp(row.createdAt)} | ${published} | ${escape(row.evidence.join('; '))} | ${escape(row.flags.join('; ') || '—')} |`);
    }
    lines.push('');
  }
  return lines.join('\n');
}
