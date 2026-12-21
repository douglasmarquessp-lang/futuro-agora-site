#!/usr/bin/env node
// Verificador SEO do FuturoAgora.tech.
//
// Uso (build local com banco descartável):
//   node tests/seo-audit.mjs --origin http://127.0.0.1:3100 --out /tmp/auditoria
//
// Segurança: por padrão só audita endereços de loopback. Com --allow-remote, as páginas
// /artigo/* nunca são requisitadas, pois cada GET incrementa o contador de visualizações.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import {
  jsonLdTypes, normalizeForCompare, parseHtml, parseRssItems, parseXmlLocs, robotsDirectives,
  toAuditUrl, toSiteUrl, xmlWellFormed,
} from './seo-audit-lib.mjs';

const cliOptions = () => parseArgs({
  options: {
    origin: { type: 'string' },
    site: { type: 'string', default: 'https://www.futuroagora.tech' },
    max: { type: 'string', default: '400' },
    out: { type: 'string' },
    probe: { type: 'string', multiple: true, default: [] },
    'allow-remote': { type: 'boolean', default: false },
    timeout: { type: 'string', default: '15000' },
    strict: { type: 'boolean', default: false },
  },
}).values;

export const DEFAULT_PROBES = [
  '/', '/noticias', '/noticias?page=2', '/noticias?page=9999', '/noticias?page=abc',
  '/pesquisa', '/pesquisa?q=ciencia', '/admin',
  '/?cat=Tecnologia', '/?cat=tecnologia', '/?cat=Tecnologia&page=2', '/?cat=Categoria%20Inexistente', '/?cat=',
  '/?page=2', '/?cat=Ci%C3%AAncia', '/?cat=Tecnologia&page=99',
  '/categoria/tecnologia', '/categoria/tecnologia?page=2', '/categoria/tecnologia?page=1', '/categoria/tecnologia?page=abc',
  '/categoria/tecnologia?page=9999', '/categoria/categoria-inexistente',
  '/artigo/slug-que-nao-existe', '/pagina-inexistente',
  '/robots.txt', '/sitemap.xml', '/news-sitemap.xml', '/rss.xml', '/ads.txt', '/site.webmanifest',
];

const MAX_REDIRECTS = 5;

export function isArticlePath(url) {
  let path = new URL(url).pathname;
  try {
    path = decodeURIComponent(path);
  } catch { /* mantém o caminho codificado */ }
  return /^\/+artigo(?:\/|$)/i.test(path);
}

export function redirectKind(status) {
  if (status === 301 || status === 308) return 'permanente';
  if (status === 302 || status === 303 || status === 307) return 'temporario';
  return 'outro';
}

function connectionError(error, timeoutMs) {
  if (error?.name === 'TimeoutError' || error?.name === 'AbortError') return `tempo esgotado após ${timeoutMs} ms`;
  const cause = error?.cause?.code ?? error?.code ?? error?.cause?.message ?? error?.message;
  return `falha de conexão: ${cause ?? 'erro desconhecido'}`;
}

export async function runAudit({
  origin, site, max = 400, probes = [], allowRemote = false, timeoutMs = 15_000, fetchImpl = fetch, forceSkipArticles = false,
}) {
  const originUrl = new URL(origin);
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(originUrl.hostname);
  assert.ok(loopback || allowRemote, 'Audite apenas um build local. Para um preview remoto use --allow-remote.');
  const skipArticles = !loopback || forceSkipArticles;

  const records = new Map();
  const issues = [];
  const referrers = new Map();
  const sources = new Map();
  const queue = [];
  const issue = (severity, code, url, detail = '') => issues.push({ severity, code, url: url && toSiteUrl(url, site), detail });

  const enqueue = (href, source, from) => {
    const url = toAuditUrl(href, from ?? origin, site, origin);
    if (!url) return null;
    if (!sources.has(url)) sources.set(url, new Set());
    sources.get(url).add(source);
    if (from) {
      if (!referrers.has(url)) referrers.set(url, new Set());
      referrers.get(url).add(toSiteUrl(from, site));
    }
    if (!records.has(url) && !queue.includes(url)) queue.push(url);
    return url;
  };

  const blocked = (url) => skipArticles && isArticlePath(url);
  const emptyResponse = { contentType: '', xRobotsTag: '', retryAfter: null, body: '' };

  // Segue os redirects manualmente. A proteção contra artigos é verificada antes de cada requisição.
  async function fetchRecord(url) {
    if (blocked(url)) return { url, skipped: 'artigo não requisitado em ambiente remoto', chain: [] };
    const chain = [];
    let current = url;
    let response;
    const failure = (error) => ({
      ...emptyResponse, url, finalUrl: current, status: chain[0]?.status ?? 0, finalStatus: 0, chain, error,
    });
    for (let hop = 0; ; hop++) {
      if (hop > MAX_REDIRECTS) return failure(`mais de ${MAX_REDIRECTS} redirects`);
      try {
        response = await fetchImpl(current, {
          redirect: 'manual', signal: AbortSignal.timeout(timeoutMs),
          headers: { 'User-Agent': 'FuturoAgoraSeoAudit/1.0 (+verificador local)' },
        });
      } catch (error) {
        return failure(connectionError(error, timeoutMs));
      }
      if (response.status < 300 || response.status >= 400) break;
      const location = response.headers.get('location');
      chain.push({ status: response.status, location });
      await response.body?.cancel().catch(() => {});
      if (!location) break;
      const next = toAuditUrl(location, current, site, origin);
      if (!next) return { ...emptyResponse, url, finalUrl: current, status: chain[0].status, finalStatus: response.status, chain, externalRedirect: location };
      if (blocked(next)) {
        return { url, finalUrl: current, status: chain[0].status, chain, skipped: `redirect para ${new URL(next).pathname} não seguido em ambiente remoto` };
      }
      current = next;
    }
    let body;
    try {
      body = await response.text();
    } catch (error) {
      return failure(connectionError(error, timeoutMs));
    }
    return {
      url, finalUrl: current, status: chain[0]?.status ?? response.status, finalStatus: response.status, chain,
      contentType: response.headers.get('content-type') ?? '', xRobotsTag: response.headers.get('x-robots-tag') ?? '',
      retryAfter: response.headers.get('retry-after'), body,
    };
  }

  // Sementes: robots, sitemaps, feeds e sondas de diagnóstico.
  for (const probe of [...DEFAULT_PROBES, ...probes]) enqueue(probe, 'sonda');

  const feeds = {};
  for (const route of ['/robots.txt', '/sitemap.xml', '/news-sitemap.xml', '/rss.xml']) {
    const url = new URL(route, origin).href;
    const record = await fetchRecord(url);
    records.set(url, record);
    feeds[route] = record;
  }

  const robotsTxt = feeds['/robots.txt'];
  if (robotsTxt.status !== 200) issue('erro', 'robots-indisponivel', robotsTxt.url, `HTTP ${robotsTxt.status}`);
  for (const sitemap of ['/sitemap.xml', '/news-sitemap.xml']) {
    if (!robotsTxt.body.includes(`Sitemap: ${new URL(sitemap, site).href}`)) issue('erro', 'robots-sem-sitemap', robotsTxt.url, sitemap);
  }
  const disallow = Array.from(robotsTxt.body.matchAll(/^Disallow:\s*(\S*)/gim), ([, value]) => value).filter(Boolean);

  const sitemapEntries = [];
  const newsEntries = [];
  const rssItems = [];
  for (const [route, type, target] of [
    ['/sitemap.xml', 'application/xml', sitemapEntries],
    ['/news-sitemap.xml', 'application/xml', newsEntries],
    ['/rss.xml', 'application/rss+xml', rssItems],
  ]) {
    const record = feeds[route];
    if (record.status === 503) {
      issue('aviso', 'feed-503', record.url, `indisponível temporariamente (Retry-After: ${record.retryAfter ?? 'ausente'})`);
      continue;
    }
    if (record.status !== 200) {
      issue('erro', 'feed-status', record.url, `HTTP ${record.status}`);
      continue;
    }
    if (record.contentType.split(';')[0].trim() !== type) issue('erro', 'feed-content-type', record.url, record.contentType);
    const malformed = xmlWellFormed(record.body);
    if (malformed) issue('erro', 'xml-invalido', record.url, malformed);
    if (route === '/rss.xml') target.push(...parseRssItems(record.body));
    else target.push(...parseXmlLocs(record.body));
  }

  for (const entry of sitemapEntries) {
    enqueue(entry.loc, 'sitemap');
    if (entry.lastmod && !Number.isFinite(Date.parse(entry.lastmod))) issue('erro', 'sitemap-lastmod-invalido', entry.loc, entry.lastmod);
  }
  const now = Date.now();
  for (const entry of newsEntries) {
    enqueue(entry.loc, 'news-sitemap');
    const age = now - Date.parse(entry.newsDate);
    if (!(age >= 0 && age <= 48 * 3600 * 1000)) issue('erro', 'news-fora-da-janela', entry.loc, entry.newsDate);
    if (!sitemapEntries.some(({ loc }) => loc === entry.loc)) issue('aviso', 'news-fora-do-sitemap-geral', entry.loc);
  }
  for (const item of rssItems) {
    if (item.link) enqueue(item.link, 'rss');
    if (!item.description) issue('aviso', 'rss-resumo-vazio', item.link, item.title);
    if (!item.pubDate) issue('info', 'rss-sem-pubdate', item.link, 'artigo sem data de publicação confirmada');
  }

  // Rastreamento em largura limitado ao próprio site.
  while (queue.length && records.size < max) {
    const url = queue.shift();
    if (records.has(url)) continue;
    const record = await fetchRecord(url);
    records.set(url, record);
    // URLs redirecionadas não são analisadas como página: o destino entra na fila por conta própria.
    if (record.skipped || record.error || record.externalRedirect) continue;
    if (record.chain.length) enqueue(record.finalUrl, 'redirect');
    if (record.chain.length || record.finalStatus !== 200 || !record.contentType.includes('text/html')) continue;
    record.page = parseHtml(record.body);
    for (const href of record.page.anchors) {
      const target = enqueue(href, 'link', record.finalUrl);
      if (target) (record.links ??= new Set()).add(target);
    }
    for (const canonical of record.page.canonicals) enqueue(canonical, 'canonical', record.finalUrl);
    for (const entry of record.page.jsonLd) {
      if (entry.data?.['@type'] === 'BreadcrumbList') {
        for (const item of entry.data.itemListElement ?? []) if (item.item) enqueue(item.item, 'breadcrumb', record.finalUrl);
      }
    }
  }
  if (queue.length) issue('info', 'limite-de-paginas', null, `${queue.length} URLs não visitadas (--max ${max})`);

  // Diagnóstico por URL.
  const inventory = [];
  for (const record of records.values()) {
    const siteUrl = toSiteUrl(record.url, site);
    const row = {
      url: siteUrl, origem: [...(sources.get(record.url) ?? [])].join(','), status: record.status ?? '-',
      destino: record.chain?.length ? record.chain.at(-1).location ?? '' : '', indexavel: false,
      canonical: '', titulo: '', h1: 0, jsonLd: '', skipped: record.skipped,
    };
    inventory.push(row);
    const hops = record.chain.map(({ status, location }) => `${status} → ${location}`).join(' | ');
    if (record.chain.length > 1) issue('aviso', 'cadeia-de-redirects', record.url, hops);
    if (record.chain.some(({ status }) => redirectKind(status) === 'temporario')) issue('aviso', 'redirect-temporario', record.url, hops);
    if (record.chain.some(({ status }) => redirectKind(status) === 'outro')) issue('erro', 'redirect-invalido', record.url, hops);
    if (record.externalRedirect) issue('info', 'redirect-externo', record.url, record.externalRedirect);
    if (record.skipped) continue;
    if (record.error) {
      issue('erro', 'erro-de-conexao', record.url, record.error);
      continue;
    }
    if (record.finalStatus >= 500) issue('erro', 'erro-servidor', record.url, `HTTP ${record.finalStatus}`);
    const page = record.page;
    if (!page) continue;
    const directives = robotsDirectives(page.robots, record.xRobotsTag);
    const noindex = directives.has('noindex') || directives.has('none');
    const canonical = page.canonicals[0] ? normalizeForCompare(page.canonicals[0]) : '';
    const self = normalizeForCompare(toSiteUrl(record.finalUrl, site));
    row.indexavel = !noindex && (!canonical || canonical === self);
    row.canonical = canonical;
    row.titulo = page.titles[0] ?? '';
    row.h1 = page.h1.length;
    row.jsonLd = jsonLdTypes(page.jsonLd).join(',');
    row.noindex = noindex;
    row.description = page.descriptions[0] ?? '';

    const { searchParams: params, pathname } = new URL(record.url);
    const listing = params.has('cat') || params.has('page') || pathname.startsWith('/categoria/');
    if (listing && !noindex && !page.anchors.some((href) => /\/artigo\//.test(href))) {
      issue('aviso', 'soft-404', record.url, 'listagem vazia respondida com HTTP 200');
    }
    if (noindex) continue;
    if (!page.titles.length || !row.titulo) issue('erro', 'titulo-ausente', record.url);
    if (page.titles.length > 1) issue('erro', 'titulo-multiplo', record.url);
    if (row.titulo.length > 70) issue('aviso', 'titulo-longo', record.url, `${row.titulo.length} caracteres`);
    if (row.titulo && row.titulo.length < 15) issue('aviso', 'titulo-curto', record.url, row.titulo);
    if (!row.description.trim()) issue('erro', 'descricao-ausente', record.url);
    else if (row.description.length < 70) issue('aviso', 'descricao-curta', record.url, `${row.description.length} caracteres`);
    else if (row.description.length > 170) issue('aviso', 'descricao-longa', record.url, `${row.description.length} caracteres`);
    if (!page.canonicals.length) issue('erro', 'canonical-ausente', record.url);
    if (page.canonicals.length > 1) issue('erro', 'canonical-multiplo', record.url);
    if (canonical && canonical !== self) issue('aviso', 'canonical-para-outra-url', record.url, `→ ${canonical}`);
    if (page.h1.length !== 1) issue('aviso', 'h1-quantidade', record.url, `${page.h1.length} H1`);
    if (!page.og['og:title'] || !page.og['og:url']) issue('aviso', 'open-graph-incompleto', record.url);
    if (page.og['og:url'] && canonical && normalizeForCompare(page.og['og:url']) !== canonical) issue('aviso', 'og-url-diferente-do-canonical', record.url, page.og['og:url']);
    if (!page.twitter['twitter:card']) issue('aviso', 'twitter-card-ausente', record.url);
    for (const entry of page.jsonLd) if (entry.error) issue('erro', 'json-ld-invalido', record.url, entry.error);
    const missingAlt = page.images.filter(({ alt }) => alt === undefined);
    if (missingAlt.length) issue('aviso', 'imagem-sem-alt', record.url, missingAlt.map(({ src }) => src).join(' '));
    if (new URL(record.url).pathname.startsWith('/artigo/')) {
      const article = page.jsonLd.map(({ data }) => data).find((data) => data?.['@type'] === 'NewsArticle');
      if (!article) issue('erro', 'newsarticle-ausente', record.url);
      else {
        for (const field of ['headline', 'author', 'publisher']) if (!article[field]) issue('erro', `newsarticle-sem-${field}`, record.url);
        if (!article.datePublished) issue('aviso', 'newsarticle-sem-datepublished', record.url, 'data de publicação não confirmada');
        if (!article.image) issue('aviso', 'newsarticle-sem-imagem', record.url);
        if (article.headline?.length > 110) issue('aviso', 'headline-longo', record.url, `${article.headline.length} caracteres`);
      }
      if (!page.jsonLd.some(({ data }) => data?.['@type'] === 'BreadcrumbList')) issue('aviso', 'breadcrumb-ausente', record.url);
      if (page.twitter['twitter:card'] !== 'summary_large_image') issue('info', 'twitter-card-sem-imagem-grande', record.url, page.twitter['twitter:card']);
      if (!directives.has('max-image-preview:large')) issue('info', 'sem-max-image-preview-large', record.url);
    }
  }

  // Duplicidades entre páginas indexáveis.
  const indexable = inventory.filter((row) => row.indexavel && row.status === 200);
  for (const field of ['titulo', 'description']) {
    const groups = Map.groupBy(indexable.filter((row) => row[field]), (row) => row[field]);
    for (const [value, rows] of groups) {
      if (rows.length > 1) issue('aviso', `${field === 'titulo' ? 'titulo' : 'descricao'}-duplicado`, null, `"${value.slice(0, 80)}" em ${rows.map(({ url }) => url).join(', ')}`);
    }
  }
  const byCanonical = Map.groupBy(inventory.filter((row) => row.canonical && !row.noindex && row.status === 200), (row) => row.canonical);
  for (const [canonical, rows] of byCanonical) {
    const others = rows.filter(({ url }) => normalizeForCompare(url) !== canonical);
    if (others.length) {
      const sample = others.slice(0, 10).map(({ url }) => url).join(', ');
      issue('info', 'urls-canonicalizadas', null, `${others.length} URLs → ${canonical}: ${sample}${others.length > 10 ? ', …' : ''}`);
    }
  }

  // Links internos quebrados ou que passam por redirect.
  for (const record of records.values()) {
    for (const target of record.links ?? []) {
      const destination = records.get(target);
      if (!destination || destination.skipped) continue;
      if (destination.error) issue('erro', 'link-sem-resposta', record.url, `${toSiteUrl(target, site)} (${destination.error})`);
      else if (destination.finalStatus >= 400) issue('erro', 'link-quebrado', record.url, `${toSiteUrl(target, site)} (HTTP ${destination.finalStatus})`);
      else if (destination.chain.length) issue('info', 'link-para-redirect', record.url, toSiteUrl(target, site));
    }
  }

  // Sitemap geral: somente URLs 200, indexáveis e autocanônicas.
  for (const entry of sitemapEntries) {
    const record = records.get(toAuditUrl(entry.loc, origin, site, origin));
    if (!record || record.skipped) continue;
    const row = inventory.find(({ url }) => url === entry.loc);
    if (record.status !== 200) issue('erro', 'sitemap-url-nao-200', record.url, `HTTP ${record.status}`);
    else if (!row?.indexavel) issue('erro', 'sitemap-url-nao-indexavel', record.url, row?.noindex ? 'noindex' : `canonical → ${row?.canonical}`);
    if (disallow.some((prefix) => new URL(entry.loc).pathname.startsWith(prefix))) issue('erro', 'sitemap-url-bloqueada-no-robots', entry.loc);
  }
  for (const entry of [...newsEntries, ...rssItems.map(({ link }) => ({ loc: link }))]) {
    const record = entry.loc && records.get(toAuditUrl(entry.loc, origin, site, origin));
    if (record && !record.skipped && record.status !== 200) issue('erro', 'feed-url-nao-200', record.url, `HTTP ${record.status}`);
  }

  // Páginas indexáveis ausentes do sitemap.
  const inSitemap = new Set(sitemapEntries.map(({ loc }) => loc));
  for (const row of indexable) {
    if (!inSitemap.has(row.url) && !new URL(row.url).search) issue('info', 'indexavel-fora-do-sitemap', row.url);
  }

  return {
    origin, site, geradoEm: new Date().toISOString(), skipArticles,
    totais: { urls: inventory.length, sitemap: sitemapEntries.length, news: newsEntries.length, rss: rssItems.length },
    inventory: inventory.sort((a, b) => a.url.localeCompare(b.url)),
    issues,
  };
}

const severityOrder = { erro: 0, aviso: 1, info: 2 };

// Códigos com muitas ocorrências viram uma linha-resumo. O JSON mantém todas.
function groupedIssues(issues, limit = 5) {
  const sorted = issues.toSorted((a, b) => severityOrder[a.severity] - severityOrder[b.severity] || a.code.localeCompare(b.code));
  return [...Map.groupBy(sorted, ({ code }) => code).values()].flatMap((group) => group.length <= limit ? group : [{
    ...group[0], url: `${group.length} URLs`,
    detail: `Exemplos: ${group.slice(0, 3).map(({ url, detail }) => [url, detail].filter(Boolean).join(' ')).join(' · ')}`,
  }]);
}

export function markdownReport(report) {
  const cell = (value) => String(value ?? '').replaceAll('|', '\\|').replace(/\s+/g, ' ');
  const counts = Object.groupBy(report.issues, ({ severity }) => severity);
  const lines = [
    '# Inventário SEO automatizado', '',
    `Origem auditada: \`${report.origin}\` (URLs reescritas para \`${report.site}\`). Gerado em ${report.geradoEm}.`, '',
    `URLs: ${report.totais.urls} · sitemap: ${report.totais.sitemap} · news: ${report.totais.news} · RSS: ${report.totais.rss}`,
    `Problemas: ${counts.erro?.length ?? 0} erros · ${counts.aviso?.length ?? 0} avisos · ${counts.info?.length ?? 0} informativos`, '',
    '## Problemas', '', '| Gravidade | Código | URL | Detalhe |', '| --- | --- | --- | --- |',
    ...groupedIssues(report.issues).map(({ severity, code, url, detail }) => `| ${severity} | ${code} | ${cell(url)} | ${cell(detail)} |`),
    '', '## URLs', '', '| URL | Origem | HTTP | Destino | Indexável | Canonical | H1 | JSON-LD | Título |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...report.inventory.map((row) => `| ${cell(row.url)} | ${row.origem} | ${row.skipped ? (typeof row.status === 'number' ? `${row.status} (destino não requisitado)` : 'não requisitada') : row.status} | ${cell(row.destino)} | ${row.indexavel ? 'sim' : 'não'} | ${cell(row.canonical)} | ${row.h1} | ${row.jsonLd} | ${cell(row.titulo)} |`),
  ];
  return lines.join('\n') + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const options = cliOptions();
  assert.ok(options.origin, 'Informe --origin, por exemplo http://127.0.0.1:3100');
  const report = await runAudit({
    origin: options.origin, site: options.site, max: Number(options.max), probes: options.probe, allowRemote: options['allow-remote'],
    timeoutMs: Number(options.timeout),
  });
  if (options.out) {
    await mkdir(options.out, { recursive: true });
    await writeFile(`${options.out}/seo-audit.json`, JSON.stringify(report, null, 2));
    await writeFile(`${options.out}/seo-audit.md`, markdownReport(report));
  }
  const counts = Object.groupBy(report.issues, ({ severity }) => severity);
  console.log(`URLs: ${report.totais.urls} · erros: ${counts.erro?.length ?? 0} · avisos: ${counts.aviso?.length ?? 0} · info: ${counts.info?.length ?? 0}`);
  for (const { severity, code, url, detail } of report.issues.filter(({ severity }) => severity === 'erro')) console.log(`${severity} ${code} ${url ?? ''} ${detail}`);
  if (options.strict && counts.erro?.length) process.exitCode = 1;
}
