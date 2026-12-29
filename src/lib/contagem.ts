// Contagens com o substantivo no singular ou no plural. Módulo sem dependências, importável pelos testes do Node.
export function formatViews(total: number) {
  return `${total} ${total === 1 ? 'visualização' : 'visualizações'}`;
}

export function formatShares(total: number) {
  return `${total} ${total === 1 ? 'compartilhamento' : 'compartilhamentos'}`;
}
