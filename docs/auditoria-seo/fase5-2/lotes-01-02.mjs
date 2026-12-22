// Os lotes 01 e 02 foram gerados antes do formato comum: aqui ficam a recomendação e a classe da capa de cada
// artigo (decididas na Fase 5.1 a partir das propostas de imagem e da decisão do responsável sobre o Samsung).
export const LOTES_01_02 = {
  'bmw-m4-alto-desempenho': ['corrigir', 'Substituição recomendada', 'Provável imagem sintética representando um carro real; trocar por foto oficial ou identificar como ilustração.'],
  '5-funcoes-samsung': ['reescrever', 'Licença não verificada', 'Reescrita decidida pelo responsável editorial, sem despublicação.'],
  'o-esportivo-alemao': ['corrigir', 'Substituição recomendada', 'Provável imagem sintética que não mostra o carro real.'],
  'doj-defende-turbinas-a-gas': ['corrigir', 'Licença não verificada', ''],
  'strictlyvc-los-angeles': ['corrigir', 'Substituição recomendada', 'Provável imagem sintética; proposta de arte própria.'],
  'canada-proibir-empresas-usar-dados': ['corrigir', 'Licença não verificada', ''],
  'anthropic-lanca-programa': ['corrigir', 'Substituição recomendada', 'Origem desconhecida; proposta de arte própria.'],
  'ia-data-center': ['corrigir', 'Licença não verificada', ''],
  'trump-assina-decreto-ia': ['corrigir', 'Substituição recomendada', 'Foto histórica sem relação com o decreto.'],
  'ia-armas-biologicas': ['corrigir', 'Licença não verificada', ''],
  'revolucao-agentes-autonomo': ['corrigir', 'Licença não verificada', ''],
  'ia-elimina-empregos': ['corrigir', 'Substituição recomendada', 'Origem desconhecida.'],
  'oracle-demite-funcionarios-por-ia': ['corrigir', 'Licença não verificada', ''],
  'meta-lanca-oculos-inteligentes': ['corrigir', 'Substituição recomendada', 'Origem desconhecida.'],
  'openai-lanca-jalapeno': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'ia-mais-poderosa-do-mundo': ['corrigir', 'Licença não verificada', ''],
  'sol-terra-luna': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'usa-china-ia': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'google-corta-acesso-da-meta-ao-gemini': ['corrigir', 'Imagem ilustrativa sintética', 'Nome de arquivo típico de gerador de imagens; confirmar e identificar.'],
  'aws-amazon-ia-engenheiros': ['corrigir', 'Licença não verificada', ''],
};

/** Converte uma proposta dos lotes 01/02 para o formato comum dos lotes 03 a 07. */
export function normalizar0102(art) {
  const [recomendacao, classificacao, obs] = LOTES_01_02[art.slug];
  return {
    ...art,
    recomendacao,
    justificativa: recomendacao === 'reescrever'
      ? 'Decisão do responsável editorial: reescrever, sem despublicação. O original misturava recursos de versões diferentes da One UI e não citava fontes.'
      : 'O tema é válido e tem fontes, mas o original trazia erros, afirmações sem fonte e trechos opinativos; a proposta corrige e atualiza.',
    diagnostico: art.diagnostico ?? ['Diagnóstico detalhado nas evidências da Fase 5.1 (lista "Correções e evidências").'],
    naoVerificadas: art.naoVerificadas ?? [],
    imagem: { ...art.imagem, classificacao, observacao: [obs, art.imagem.observacao].filter(Boolean).join(' ') || undefined },
  };
}
