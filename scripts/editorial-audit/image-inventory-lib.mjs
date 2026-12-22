// Classificação de licença/origem das capas. Somente leitura de dados já
// exportados: não baixa, não altera e não substitui imagens.

export const MIN_COVER_WIDTH = 1200;

// Larguras medidas manualmente (somente hosts acessíveis no ambiente de auditoria).
export const MEASURED_WIDTHS = {
  'https://storage.googleapis.com/gweb-uniblog-publish-prod/images/gemini-3-7-flash.width-1300.png': 1300,
};

const ORG_HINTS = [
  ['nasa', /\bnasa\b/i],
  ['eso', /\beso\b/i],
  ['esa', /\besa\b|copernicus/i],
  ['google', /google/i],
  ['apple', /apple/i],
  ['openai', /openai/i],
  ['mit', /\bmit\b/i],
  ['bandai', /bandai/i],
  ['cdprojekt', /cd projekt/i],
  ['amazon', /amazon/i],
  ['vitestro', /vitestro/i],
  ['feinstein', /feinstein/i],
];

function hostOf(url) {
  if (url.startsWith('/')) return 'proprio';
  try {
    return new URL(url.replaceAll('&amp;', '&')).hostname;
  } catch {
    return 'invalido';
  }
}

function fileStem(url) {
  const path = url.split('?')[0];
  return decodeURIComponent(path.slice(path.lastIndexOf('/') + 1)).replace(/\.[a-z0-9]+$/i, '');
}

export function requestedWidth(url) {
  if (MEASURED_WIDTHS[url]) return { largura: MEASURED_WIDTHS[url], medida: true };
  const clean = url.replaceAll('&amp;', '&');
  const query = /[?&]w=(\d+)/.exec(clean);
  if (query) return { largura: Number(query[1]), medida: false };
  const named = /\.width-(\d+)\./.exec(clean);
  if (named) return { largura: Number(named[1]), medida: false };
  return { largura: null, medida: false };
}

/** Origem provável da capa a partir da URL (heurística documentada, sempre "a confirmar"). */
export function detectOrigin(url) {
  const host = hostOf(url);
  const stem = fileStem(url);
  if (host === 'proprio') return { origem: 'upload-proprio', detalhe: 'arquivo enviado pelo painel (/media)' };
  if (host === 'images.unsplash.com') {
    return { origem: 'unsplash', detalhe: `foto Unsplash ${/photo-[0-9a-f-]+/.exec(url)?.[0] ?? ''}`.trim() };
  }
  if (host === 'i.postimg.cc') {
    if (/-unsplash$/i.test(stem)) {
      return { origem: 'unsplash-rehospedada', detalhe: `nome de arquivo de download do Unsplash: "${stem}"` };
    }
    if (/^pexels-/i.test(stem)) {
      const id = /(\d{5,})$/.exec(stem)?.[1];
      return { origem: 'pexels-rehospedada', detalhe: `nome de arquivo de download do Pexels${id ? ` (id ${id})` : ''}` };
    }
    if (/^file-0{6,}[0-9a-f]+$/i.test(stem)) {
      return { origem: 'ia-provavel', detalhe: 'padrão de nome de arquivo exportado por gerador de imagens (ex.: ChatGPT); confirmar com o editor' };
    }
    if (/^PIA\d{5}$/i.test(stem)) return { origem: 'nasa-rehospedada', detalhe: `catálogo NASA/JPL ${stem.toUpperCase()}` };
    if (/^NIST-/i.test(stem)) return { origem: 'nist-flickr-rehospedada', detalhe: `nome indica foto do NIST no Flickr ("${stem}")` };
    if (/Jason-and-Lucia/i.test(stem)) return { origem: 'rockstar-rehospedada', detalhe: 'arte oficial de GTA VI re-hospedada' };
    return { origem: 'desconhecida', detalhe: `re-hospedada no Postimages sem origem rastreável ("${stem}")` };
  }
  if (/nasa\.gov$/.test(host)) return { origem: 'nasa', detalhe: host };
  if (host === 'cdn.eso.org') return { origem: 'eso', detalhe: host };
  if (host === 'www.esa.int') return { origem: 'esa', detalhe: host };
  if (host === 'news.mit.edu') return { origem: 'mit', detalhe: host };
  if (host === 'images.ctfassets.net') return { origem: 'openai', detalhe: 'CDN de imagens do site da OpenAI' };
  if (host === 'storage.googleapis.com' && url.includes('gweb-uniblog')) return { origem: 'google', detalhe: 'imagem do blog oficial do Google' };
  if (host.includes('rockstargames')) return { origem: 'rockstar', detalhe: 'Rockstar Newswire' };
  return { origem: 'desconhecida', detalhe: host };
}

const LICENSES = {
  'upload-proprio': ['conforme crédito cadastrado no CMS', 'comprovada-no-cms'],
  unsplash: ['Licença Unsplash (uso comercial permitido, sem exigência de atribuição; não é CC0)', 'provavel'],
  'unsplash-rehospedada': ['Licença Unsplash, se a origem for confirmada', 'provavel'],
  'pexels-rehospedada': ['Licença Pexels, se a origem for confirmada', 'provavel'],
  'ia-provavel': ['imagem possivelmente gerada por IA: exige aviso de imagem ilustrativa gerada por IA', 'nao-comprovada'],
  'nasa-rehospedada': ['mídia da NASA, em geral sem copyright; crédito à NASA/JPL-Caltech', 'provavel'],
  'nist-flickr-rehospedada': ['depende da licença indicada na página do Flickr do NIST', 'nao-comprovada'],
  'rockstar-rehospedada': ['arte promocional oficial: uso editorial em cobertura jornalística; servir da origem', 'provavel'],
  nasa: ['mídia da NASA, em geral sem copyright (diretrizes de mídia da NASA); crédito obrigatório', 'provavel'],
  eso: ['CC BY 4.0 (ESO); crédito obrigatório', 'provavel'],
  esa: ['ESA: CC BY-SA 3.0 IGO ou termos indicados na página; crédito obrigatório', 'provavel'],
  mit: ['imagens do MIT News: uso pela imprensa com crédito (licença indicada na página)', 'provavel'],
  openai: ['material de divulgação da OpenAI: uso editorial; termos não publicados', 'nao-comprovada'],
  google: ['material de divulgação do Google: uso editorial com crédito', 'provavel'],
  rockstar: ['arte promocional oficial: uso editorial com crédito', 'provavel'],
  desconhecida: ['origem não identificada', 'nao-comprovada'],
};

export function creditProblems(origem, credit, imageUrl) {
  const problems = [];
  if (!credit) {
    problems.push('sem-credito');
    return problems;
  }
  if (/cc0/i.test(credit) && origem.startsWith('unsplash')) problems.push('credito-cc0-incorreto');
  if (/postimages/i.test(credit)) problems.push('credito-cita-hospedagem');
  // Foto de banco (Unsplash) creditada a uma organização: o crédito não descreve a capa exibida.
  const namesOrg = ORG_HINTS.some(([, re]) => re.test(credit));
  if (origem === 'unsplash' && namesOrg) problems.push('credito-diverge-da-capa');
  // Imagens do LRO são da NASA/GSFC/Arizona State University, não do JPL.
  if (origem === 'nasa' && /\/lro\//i.test(imageUrl) && /jpl/i.test(credit)) problems.push('credito-diverge-da-capa');
  return problems;
}

export function classifyCover(row) {
  const { slug, imageUrl, creditoNoCorpo, cmsCredito } = row;
  const host = hostOf(imageUrl);
  const { origem, detalhe } = detectOrigin(imageUrl);
  const [licenca, statusLicenca] = LICENSES[origem];
  const credit = cmsCredito || creditoNoCorpo || null;
  const problemas = creditProblems(origem, credit, imageUrl);
  const { largura, medida } = requestedWidth(imageUrl);
  if (largura !== null && largura < MIN_COVER_WIDTH) problemas.push('largura-abaixo-de-1200');
  if (imageUrl.includes('&amp;')) problemas.push('amp-na-url');
  if (host === 'i.postimg.cc') problemas.push('rehospedagem-postimages');
  if (origem === 'nasa' && /\/psd\/solar\//.test(imageUrl)) problemas.push('imagem-sem-relacao-com-o-tema');
  if (origem === 'ia-provavel') problemas.push('sem-aviso-de-ia');
  if (!row.cmsAlt) problemas.push('sem-alt-especifico');

  let acao;
  if (statusLicenca === 'nao-comprovada' || problemas.includes('imagem-sem-relacao-com-o-tema')) acao = 'substituir';
  else if (host === 'i.postimg.cc') acao = 'substituir-pela-origem';
  else if (problemas.some((p) => p.startsWith('credito') || p === 'sem-credito' || p === 'largura-abaixo-de-1200' || p === 'amp-na-url')) acao = 'manter-e-corrigir';
  else acao = 'manter';

  return {
    slug, imageUrl, host, origem, detalhe, licenca, statusLicenca,
    creditoAtual: credit, largura, larguraMedida: medida, problemas, acao,
  };
}

export function rowsFromSnapshot(snapshot) {
  return snapshot.artigos.map((values) => Object.fromEntries(snapshot.colunas.map((c, i) => [c, values[i]])));
}

export function markDuplicates(items) {
  const byKey = new Map();
  for (const item of items) {
    const key = item.imageUrl.replaceAll('&amp;', '&').split('?')[0];
    byKey.set(key, [...(byKey.get(key) ?? []), item.slug]);
  }
  for (const item of items) {
    const key = item.imageUrl.replaceAll('&amp;', '&').split('?')[0];
    const others = byKey.get(key).filter((s) => s !== item.slug);
    if (others.length) {
      item.problemas.push('capa-repetida');
      item.repetidaEm = others;
      if (item.acao === 'manter') item.acao = 'manter-e-corrigir';
    }
  }
  return items;
}
