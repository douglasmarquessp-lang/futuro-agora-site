// Utilitários para escrever os aprimoramentos da Fase 5.2 a partir do texto da Fase 5.1.
export const a = (url, texto) => `<a href="${url}" rel="noopener noreferrer">${texto}</a>`;
export const interno = (slug, texto) => `<a href="/artigo/${slug}">${texto}</a>`;
export const p = (...partes) => `<p>${partes.join('')}</p>`;
export const h2 = (texto) => `<h2>${texto}</h2>`;
export const ul = (...itens) => `<ul>${itens.map((item) => `<li>${item}</li>`).join('')}</ul>`;

function unico(html, trecho) {
  const i = html.indexOf(trecho);
  if (i < 0 || html.indexOf(trecho, i + 1) >= 0) throw new Error(`Trecho ausente ou repetido: ${trecho.slice(0, 80)}`);
  return i;
}

/** Edita o texto 5.1 com uma lista de operações: [trecho, novo] substitui; ['+depois', trecho, novo] e ['+antes', trecho, novo] inserem; ['+fim', novo] acrescenta. */
export function editar(...ops) {
  return (html) => ops.reduce((atual, op) => {
    if (op[0] === '+fim') return atual + op[1];
    if (op[0] === '+depois') { const i = unico(atual, op[1]) + op[1].length; return atual.slice(0, i) + op[2] + atual.slice(i); }
    if (op[0] === '+antes') { const i = unico(atual, op[1]); return atual.slice(0, i) + op[2] + atual.slice(i); }
    const i = unico(atual, op[0]);
    return atual.slice(0, i) + op[1] + atual.slice(i + op[0].length);
  }, html);
}
