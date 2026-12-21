// Paginação das listagens. Módulo sem dependências, importável pelos testes do Node.

const PAGE_PATTERN = /^[1-9][0-9]{0,5}$/;

// Leitura tolerante, usada em páginas noindex como a pesquisa.
export function pageNumber(value?: string | string[]) {
  if (typeof value !== 'string' || !PAGE_PATTERN.test(value)) return 1;
  return Number(value);
}

// Parâmetro estrito para páginas indexáveis: ausente = 1; "1" pede redirect para a URL limpa; o resto é inválido.
export function pageParam(value?: string | string[]): number | 'canonical' | 'invalid' {
  if (value === undefined) return 1;
  if (typeof value !== 'string' || !PAGE_PATTERN.test(value)) return 'invalid';
  return value === '1' ? 'canonical' : Number(value);
}

export function pageHref(path: string, page: number, filters: Record<string, string> = {}) {
  const query = new URLSearchParams(filters);
  if (page > 1) query.set('page', String(page));
  return query.size ? `${path}?${query}` : path;
}
