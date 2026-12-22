// Funções puras da revisão editorial (sem acesso ao banco), usadas no painel,
// na página do artigo e nos testes.
import { inconsistentWeekdays } from '../../scripts/editorial-audit/weekday-check.mjs';
import { SENSATIONAL_PATTERNS } from '../../scripts/editorial-audit/report-lib.mjs';

// Itens do checklist editorial exibidos no painel. Os identificadores são
// gravados em ArticleEditorialReview.checklist; os textos podem mudar.
export const EDITORIAL_CHECKLIST = [
  ['fontes', 'Fatos, números e datas conferidos nas fontes primárias e citados com link'],
  ['citacoes', 'Citações conferidas no original e atribuídas a quem as disse'],
  ['datas', 'Datas e dias da semana conferidos no calendário'],
  ['titulo', 'Título preciso, sem exagero e sem superlativo sem fonte'],
  ['resumo', 'Resumo e descrição SEO conferidos com o texto'],
  ['imagem', 'Autor, licença e origem da imagem conhecidos e creditados'],
  ['ia', 'Imagem sintética identificada como ilustração, se houver'],
  ['patrocinio', 'Conteúdo patrocinado identificado, se houver'],
] as const;

export type ChecklistId = typeof EDITORIAL_CHECKLIST[number][0];
const CHECKLIST_IDS = new Set<string>(EDITORIAL_CHECKLIST.map(([id]) => id));

export interface EditorialReviewInput {
  sources: string[];
  evidenceNotes: string | null;
  imageAuthor: string | null;
  imageLicense: string | null;
  imageSourceUrl: string | null;
  imageAiGenerated: boolean;
  sponsored: boolean;
  sponsorName: string | null;
  checklist: string[];
}

export const EMPTY_REVIEW: EditorialReviewInput = {
  sources: [], evidenceNotes: null, imageAuthor: null, imageLicense: null, imageSourceUrl: null,
  imageAiGenerated: false, sponsored: false, sponsorName: null, checklist: [],
};

function text(formData: FormData, name: string, max: number): string | null | undefined {
  const value = formData.get(name);
  if (value === null) return null;
  if (typeof value !== 'string' || value.includes('\0') || value.length > max) return undefined;
  return value.trim() || null;
}

export function httpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

/** Lê e valida os campos de revisão do formulário. Devolve null quando algum campo é inválido. */
export function readEditorialReviewForm(formData: FormData): EditorialReviewInput | null {
  const sourcesText = text(formData, 'reviewSources', 8000);
  const evidenceNotes = text(formData, 'reviewEvidence', 5000);
  const imageAuthor = text(formData, 'reviewImageAuthor', 200);
  const imageLicense = text(formData, 'reviewImageLicense', 200);
  const imageSourceUrl = text(formData, 'reviewImageSourceUrl', 1000);
  const sponsorName = text(formData, 'reviewSponsorName', 200);
  if ([sourcesText, evidenceNotes, imageAuthor, imageLicense, imageSourceUrl, sponsorName].includes(undefined)) return null;

  const sources = [...new Set((sourcesText ?? '').split(/\s+/).map((s) => s.trim()).filter(Boolean))];
  if (sources.length > 30 || sources.some((source) => source.length > 1000 || !httpUrl(source))) return null;
  if (imageSourceUrl && !httpUrl(imageSourceUrl)) return null;

  const checklist = [...new Set(formData.getAll('reviewChecklist').map(String))];
  if (checklist.some((id) => !CHECKLIST_IDS.has(id))) return null;

  const sponsored = formData.get('reviewSponsored') === 'on';
  if (sponsored && !sponsorName) return null;

  return {
    sources,
    evidenceNotes: evidenceNotes ?? null,
    imageAuthor: imageAuthor ?? null,
    imageLicense: imageLicense ?? null,
    imageSourceUrl: imageSourceUrl ?? null,
    imageAiGenerated: formData.get('reviewImageAi') === 'on',
    sponsored,
    sponsorName: sponsored ? sponsorName ?? null : null,
    checklist,
  };
}

export function reviewIsEmpty(review: EditorialReviewInput) {
  return JSON.stringify(review) === JSON.stringify(EMPTY_REVIEW);
}

// Marca links externos de conteúdo patrocinado com rel="sponsored" (diretriz do Google).
export function markSponsoredLinks(html: string) {
  return html.replace(/<a\b([^>]*)>/gi, (tag, attributes: string) => {
    if (!/\bhref\s*=\s*["']https?:\/\//i.test(attributes)) return tag;
    if (/\brel\s*=\s*["']/i.test(attributes)) {
      return tag.replace(/\brel\s*=\s*(["'])(.*?)\1/i, (_match, quote: string, value: string) => {
        const values = new Set(value.split(/\s+/).filter(Boolean));
        values.add('sponsored');
        return `rel=${quote}${[...values].join(' ')}${quote}`;
      });
    }
    return `<a${attributes} rel="sponsored">`;
  });
}

// Expressões genéricas de exagero, além das encontradas no acervo (report-lib).
const GENERIC_SENSATIONAL = [
  /\bchocante\b/i, /n[ãa]o vai acreditar/i, /\binacredit[áa]vel\b/i, /\bbomba\b/i, /\burgente\b/i,
  /\balucinante\b/i, /\bdestr[óo]i\b/i, /\bsegredo\b/i, /\bningu[ée]m (te )?conta\b/i,
];

export interface EditorialDraft {
  title: string;
  seoTitle?: string | null;
  metaDescription?: string | null;
  excerpt?: string | null;
  content: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  credit?: string | null;
  caption?: string | null;
  review: EditorialReviewInput;
  referenceDate?: Date | string;
  siteHost?: string;
}

function plainText(html: string) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

export function externalLinks(html: string, siteHost = 'futuroagora.tech') {
  const links = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["'](https?:\/\/[^"']+)["']/gi)].map((m) => m[1]);
  return links.filter((link) => {
    try { return !new URL(link).hostname.endsWith(siteHost); } catch { return false; }
  });
}

/**
 * Pendências editoriais de um artigo antes da publicação. A lista é exibida ao editor;
 * publicar exige confirmá-las (verificado no servidor por publicationBlock), e conteúdo
 * pago sem identificação é bloqueado.
 */
export function editorialWarnings(draft: EditorialDraft): string[] {
  const warnings: string[] = [];
  const { review } = draft;
  const title = draft.title.trim();

  if (externalLinks(draft.content, draft.siteHost).length === 0 && review.sources.length === 0) {
    warnings.push('Nenhuma fonte com link: cite as fontes primárias no texto ou no campo "Fontes".');
  }
  if (title.length > 70 && !draft.seoTitle?.trim()) {
    warnings.push(`Título com ${title.length} caracteres sem "Título para a busca" (até cerca de 70 caracteres).`);
  }
  if ([...SENSATIONAL_PATTERNS, ...GENERIC_SENSATIONAL].some((pattern) => pattern.test(title))) {
    warnings.push('Título com expressão sensacionalista ou opinativa: prefira um título informativo.');
  }
  const meta = draft.metaDescription?.trim() ?? '';
  if (!meta) warnings.push('Sem descrição SEO.');
  else if (meta.length > 160) warnings.push(`Descrição SEO com ${meta.length} caracteres (será cortada após cerca de 160).`);
  if (draft.excerpt !== undefined && !draft.excerpt?.trim()) warnings.push('Resumo vazio.');

  const reference = draft.referenceDate ? new Date(draft.referenceDate) : new Date();
  for (const item of inconsistentWeekdays(plainText(`${title}. ${draft.content}`), reference)) {
    warnings.push(`Dia da semana incoerente: "${item.trecho.trim()}" — ${item.data.split('-').reverse().join('/')} é ${item.diaCorreto}.`);
  }

  if (draft.imageUrl?.trim()) {
    if (!draft.imageAlt?.trim()) warnings.push('Capa sem texto alternativo.');
    const credit = draft.credit?.trim() ?? '';
    if (!credit) warnings.push('Capa sem crédito.');
    if (/\bcc0\b/i.test(credit) && /unsplash/i.test(credit)) warnings.push('Crédito "Unsplash / CC0" incorreto: a licença do Unsplash não é CC0; credite "Foto: Nome/Unsplash".');
    if (/postimages?/i.test(credit)) warnings.push('Crédito cita a hospedagem (Postimages): informe o autor ou a instituição de origem.');
    if (!review.imageLicense) warnings.push('Licença da capa não informada.');
    if (!review.imageAuthor) warnings.push('Autor da capa não informado.');
    if (!review.imageSourceUrl && !draft.imageUrl.startsWith('/')) warnings.push('URL de origem da capa não informada.');
    if (!review.imageAiGenerated && /\/file-0{6,}[0-9a-f]+\.(png|jpe?g|webp)/i.test(draft.imageUrl)) {
      warnings.push('O nome do arquivo da capa sugere imagem gerada por IA: confirme e marque "Imagem gerada por IA".');
    }
  }

  const sponsorship = sponsorshipProblem(draft);
  if (sponsorship) warnings.push(sponsorship);
  const missing = EDITORIAL_CHECKLIST.filter(([id]) => !review.checklist.includes(id));
  if (missing.length) warnings.push(`Checklist incompleto: ${missing.map(([, label]) => label).join('; ')}.`);
  return warnings;
}

export const AI_IMAGE_NOTICE = 'Imagem ilustrativa gerada por IA';

/** Rótulo legível de uma fonte (domínio e caminho encurtado) para a seção pública "Fontes e referências". */
export function sourceLabel(source: string) {
  try {
    const url = new URL(source);
    const host = url.hostname.replace(/^www\./, '');
    const path = decodeURIComponent(url.pathname).replace(/\/$/, '');
    const shown = path.length > 60 ? `${path.slice(0, 57)}…` : path;
    return `${host}${shown}`;
  } catch {
    return source;
  }
}

/** Fontes publicáveis: apenas URLs HTTP(S) válidas, sem repetição. */
export function publicSources(sources: readonly string[] | null | undefined) {
  return [...new Set((sources ?? []).filter((source) => httpUrl(source)))];
}

// Marcas inequívocas de conteúdo pago no texto. "Publicidade" e "patrocinado por" ficam de fora:
// aparecem em notícias comuns (ex.: "evento patrocinado por").
const SPONSORSHIP_MARKERS = /publieditorial|publi-?post|conte[úu]do patrocinado|parceria paga|#publi\b/i;

/** Motivo que impede publicar conteúdo pago sem identificação, ou null. */
export function sponsorshipProblem(draft: Pick<EditorialDraft, 'title' | 'excerpt' | 'content' | 'review'>): string | null {
  const { review } = draft;
  if (review.sponsored && !review.sponsorName?.trim()) return 'Conteúdo patrocinado sem o nome do patrocinador.';
  if (!review.sponsored && SPONSORSHIP_MARKERS.test(plainText(`${draft.title} ${draft.excerpt ?? ''} ${draft.content}`))) {
    return 'O texto indica conteúdo pago (publieditorial, publipost, parceria paga ou conteúdo patrocinado): marque "Conteúdo patrocinado" e informe o patrocinador.';
  }
  return null;
}

/** Rascunho editorial a partir do formulário do painel; o mesmo cálculo roda no navegador e no servidor. */
export function draftFromForm(formData: FormData, referenceDate?: Date | string): EditorialDraft {
  const value = (name: string) => {
    const entry = formData.get(name);
    return typeof entry === 'string' ? entry : '';
  };
  return {
    title: value('title'),
    seoTitle: value('seoTitle'),
    metaDescription: value('metaDescription'),
    excerpt: value('excerpt'),
    content: value('content'),
    imageUrl: value('imageUrl'),
    imageAlt: value('imageAlt'),
    credit: value('credit'),
    caption: value('caption'),
    review: readEditorialReviewForm(formData) ?? EMPTY_REVIEW,
    referenceDate: referenceDate ?? new Date(),
  };
}

/** Lê a lista de pendências que o editor confirmou no navegador (campo oculto acknowledgedWarnings). */
export function readAcknowledgedWarnings(value: FormDataEntryValue | null): Set<string> {
  if (typeof value !== 'string' || !value || value.length > 20_000) return new Set();
  try {
    const parsed = JSON.parse(value);
    return new Set(Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []);
  } catch {
    return new Set();
  }
}

export type PublicationBlock = 'patrocinio' | 'pendencias' | 'revisao-indisponivel';

/**
 * Regras verificadas no servidor antes de gravar uma publicação:
 * - conteúdo pago precisa estar identificado (e, para isso, a tabela de revisão precisa existir);
 * - cada pendência do checklist precisa ter sido confirmada pelo editor.
 * Rascunhos não são bloqueados.
 */
export function publicationBlock({ draft, publishing, acknowledged, reviewAvailable }: {
  draft: EditorialDraft;
  publishing: boolean;
  acknowledged: Set<string>;
  reviewAvailable: boolean;
}): PublicationBlock | null {
  if (!publishing) return null;
  if (sponsorshipProblem(draft)) return reviewAvailable ? 'patrocinio' : 'revisao-indisponivel';
  return editorialWarnings(draft).every((warning) => acknowledged.has(warning)) ? null : 'pendencias';
}

/**
 * Nota pública de correção enviada pelo painel.
 * `null`: campo vazio (nenhuma nota nova). `false`: texto inválido (fora de 10 a 2000 caracteres).
 */
export function readCorrectionNote(value: FormDataEntryValue | null): string | null | false {
  if (typeof value !== 'string') return null;
  const note = value.replace(/\r\n?/g, '\n').trim();
  if (!note) return null;
  if (note.length < 10 || note.length > 2000 || note.includes('\0')) return false;
  return note;
}

/** Notas de correção no formato do schema.org (CorrectionComment), em ordem cronológica. */
export function correctionJsonLd(notes: readonly { note: string; correctedAt: Date }[]) {
  return notes.map(({ note, correctedAt }) => ({ '@type': 'CorrectionComment', text: note, datePublished: correctedAt.toISOString() }));
}
