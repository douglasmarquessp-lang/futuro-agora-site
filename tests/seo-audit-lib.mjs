// Funções puras do verificador SEO. Sem dependências externas, para rodar em Node 22.

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };

export function decodeEntities(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(point) ? String.fromCodePoint(point) : match;
    }
    return entities[code.toLowerCase()] ?? match;
  });
}

export function parseAttributes(source) {
  const attributes = {};
  for (const [, name, , double, single, bare] of source.matchAll(/([^\s"'=<>/]+)(\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    attributes[name.toLowerCase()] = decodeEntities(double ?? single ?? bare ?? '');
  }
  return attributes;
}

function tags(html, name) {
  return Array.from(html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'gi')), ([, attributes]) => parseAttributes(attributes));
}

function text(value) {
  return decodeEntities(value.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

export function parseHtml(html) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? html;
  const metas = tags(head, 'meta');
  const meta = (key, value) => metas.filter((entry) => entry[key] === value).map((entry) => entry.content ?? '');
  const links = tags(head, 'link');
  const jsonLd = Array.from(html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi), ([, body]) => {
    try {
      return { data: JSON.parse(body) };
    } catch (error) {
      return { error: String(error.message) };
    }
  });
  const body = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
  return {
    titles: Array.from(head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi), ([, value]) => text(value)),
    descriptions: meta('name', 'description'),
    robots: meta('name', 'robots').join(', '),
    canonicals: links.filter((entry) => entry.rel?.toLowerCase().split(/\s+/).includes('canonical')).map((entry) => entry.href),
    og: Object.fromEntries(metas.filter((entry) => entry.property?.startsWith('og:') || entry.property?.startsWith('article:')).map((entry) => [entry.property, entry.content])),
    twitter: Object.fromEntries(metas.filter((entry) => entry.name?.startsWith('twitter:')).map((entry) => [entry.name, entry.content])),
    h1: Array.from(body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi), ([, value]) => text(value)),
    jsonLd,
    anchors: tags(body, 'a').map((entry) => entry.href).filter(Boolean),
    images: tags(body, 'img').map((entry) => ({ src: entry.src, alt: entry.alt })),
  };
}

export function jsonLdTypes(entries) {
  const types = [];
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== 'object') return;
    if (node['@type']) types.push(...[].concat(node['@type']));
    if (node['@graph']) visit(node['@graph']);
  };
  entries.forEach(({ data }) => visit(data));
  return types;
}

export function robotsDirectives(...values) {
  return new Set(values.filter(Boolean).join(',').split(',').map((value) => value.trim().toLowerCase()).filter(Boolean));
}

export function parseXmlLocs(xml) {
  return Array.from(xml.matchAll(/<url>([\s\S]*?)<\/url>/g), ([, entry]) => ({
    loc: decodeEntities(entry.match(/<loc>([\s\S]*?)<\/loc>/)?.[1] ?? '').trim(),
    lastmod: entry.match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1],
    newsDate: entry.match(/<news:publication_date>([\s\S]*?)<\/news:publication_date>/)?.[1],
    newsTitle: entry.match(/<news:title>([\s\S]*?)<\/news:title>/) ? decodeEntities(entry.match(/<news:title>([\s\S]*?)<\/news:title>/)[1]) : undefined,
  }));
}

export function parseRssItems(xml) {
  return Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g), ([, entry]) => {
    const field = (name) => {
      const value = entry.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1];
      return value === undefined ? undefined : decodeEntities(value).trim();
    };
    return { link: field('link'), title: field('title'), description: field('description'), pubDate: field('pubDate'), category: field('category') };
  });
}

// Verificação estrutural mínima: tags balanceadas, um único elemento raiz e declaração XML.
export function xmlWellFormed(xml) {
  if (!xml.startsWith('<?xml')) return 'sem declaração XML';
  const body = xml.replace(/^<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  const stack = [];
  let roots = 0;
  for (const [, closing, name, selfClosing] of body.matchAll(/<(\/?)([A-Za-z_][\w:.-]*)(?:\s[^<>]*?)?(\/?)>/g)) {
    if (closing) {
      if (stack.pop() !== name) return `fechamento inesperado de <${name}>`;
    } else if (!selfClosing) {
      if (!stack.length) roots++;
      stack.push(name);
    } else if (!stack.length) roots++;
  }
  if (stack.length) return `elementos não fechados: ${stack.join(', ')}`;
  if (roots !== 1) return `${roots} elementos raiz`;
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)/i.test(body)) return 'entidade não escapada';
  return null;
}

// Converte URLs do domínio canônico para a origem auditada (ex.: build local).
export function toAuditUrl(href, base, site, origin) {
  let url;
  try {
    url = new URL(href, base);
  } catch {
    return null;
  }
  if (!['http:', 'https:'].includes(url.protocol)) return null;
  url.hash = '';
  const siteUrl = new URL(site);
  if (url.host === siteUrl.host || url.host === siteUrl.host.replace(/^www\./, '')) {
    const local = new URL(url.pathname + url.search, origin);
    return local.href;
  }
  return url.origin === new URL(origin).origin ? url.href : null;
}

export function toSiteUrl(auditUrl, site) {
  const url = new URL(auditUrl);
  return new URL(url.pathname + url.search, site).href;
}

export function normalizeForCompare(value) {
  try {
    const url = new URL(value);
    url.hash = '';
    return url.href;
  } catch {
    return value;
  }
}
