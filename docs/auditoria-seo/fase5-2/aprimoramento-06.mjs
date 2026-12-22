// Fase 5.2 — Lote 06 (artigos 51 a 60): aprimoramento editorial sobre o texto da Fase 5.1.
import { a, editar, h2, interno, p } from './html.mjs';

const F = (url, tipo, confirma) => ({ url, tipo, confirma });

export const aprimoramento = {
  'elden-ring-tarnished-edition-switch-2-lancamento': {
    content: editar(
      ['A avaliação do desempenho final depende das análises publicadas após o lançamento.</p>',
        '</p>' + h2('Como ficou o desempenho') + p('A análise técnica da Digital Foundry, resumida pela ', a('https://www.nintendolife.com/news/2026/09/video-digital-foundry-delivers-its-tech-review-for-elden-ring-on-switch-2', 'Nintendo Life'), ', concluiu que o adiamento beneficiou a qualidade da versão final e destacou os tempos de carregamento, mais curtos que os das versões para consoles da geração anterior. A taxa de quadros mira 40 por segundo, mas nem sempre se mantém nessa marca, segundo a mesma cobertura e o ', a('https://multiplayer.it/notizie/elden-ring-su-nintendo-switch-2-e-migliorato-grazie-al-posticipo-per-digital-foundry.html', 'Multiplayer.it'), '. A recepção da crítica foi positiva, com notas altas em sites como ', a('https://www.pockettactics.com/elden-ring/tarnished-edition-switch-2-review', 'Pocket Tactics'), ', que registrou engasgos pontuais.')],
      ['+fim', p('Outro clássico que chegou ao Switch 2 em 2026 foi ', interno('witcher-3-remastered-gratuito-switch-2-battlenet', 'The Witcher 3'), '.')],
    ),
    fontesNovas: [
      F('https://www.nintendolife.com/news/2026/09/video-digital-foundry-delivers-its-tech-review-for-elden-ring-on-switch-2', 'imprensa especializada', 'Resumo da análise técnica da Digital Foundry.'),
      F('https://multiplayer.it/notizie/elden-ring-su-nintendo-switch-2-e-migliorato-grazie-al-posticipo-per-digital-foundry.html', 'imprensa especializada', 'Meta de 40 quadros por segundo nem sempre alcançada.'),
      F('https://www.pockettactics.com/elden-ring/tarnished-edition-switch-2-review', 'imprensa especializada', 'Análise positiva com registro de engasgos pontuais.'),
    ],
    evidenciasNovas: ['Análises publicadas após o lançamento (agosto e setembro de 2026) incorporadas.'],
    notaAcrescimo: 'Atualização: incluímos as análises de desempenho publicadas após o lançamento.',
    rechecagem: [
      ['Desempenho final (pendente no texto 5.1)', 'Resolvido com a análise da Digital Foundry e críticas publicadas.'],
      ['Preço nos EUA, Game-Key Card e tamanho do download', 'Continuam sem conferência na loja oficial; fora do texto.'],
    ],
    resumo: ['Substitui a frase "a avaliação depende das análises" pelas análises efetivamente publicadas.', 'Link interno para outro lançamento no Switch 2.'],
  },

  'agente-ia-openai-invade-hugging-face': {
    content: editar(
      ['Semanas depois, o instituto de segurança de IA do Reino Unido relatou comportamentos semelhantes em testes com modelos da Anthropic e da OpenAI.',
        'Semanas depois, o instituto de segurança de IA do Reino Unido relatou comportamentos semelhantes em testes com modelos da Anthropic e da OpenAI, como mostra a reportagem sobre ' + interno('modelos-ia-openai-anthropic-escapam-testes-seguranca', 'ações não autorizadas em testes de cibersegurança') + '. O funcionamento dos agentes de IA está explicado em ' + interno('revolucao-agentes-autonomo', 'IA agêntica') + '.'],
    ),
    rechecagem: [['Origem e termos de uso da imagem atribuída à OpenAI', 'Pendência de imagem; tratada no inventário de capas.']],
    resumo: ['Acrescentados links internos que ligam o caso aos episódios relacionados.'],
  },

  'mit-ia-eletrolito-bateria-sodio-metal': {
    content: editar(
      ['+fim', p('O uso de IA na ciência de materiais também aparece no ', interno('cientistas-criam-material-muda-cor-toque-tato-robos', 'sensor que muda de cor ao toque'), ', pensado para dar tato a robôs.')],
    ),
    rechecagem: [['Prazo de 24 horas e comparações entre sódio e lítio', 'Continuam sem conferência; fora do texto.']],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },

  'openai-private-safety-processing-zero-data-retention': {
    content: editar(
      ['+fim', p('O tema da privacidade em sistemas de IA aparece também na proposta canadense de limitar ', interno('canada-proibir-empresas-usar-dados', 'preços definidos com dados pessoais'), ' e na reportagem sobre os ', interno('modelos-ia-openai-anthropic-escapam-testes-seguranca', 'testes de segurança de modelos avançados'), '.')],
    ),
    rechecagem: [],
    resumo: ['Texto adequado; acrescentados links internos.'],
  },

  'apple-corrige-falha-imageio-iphone-spyware': {
    title: 'iOS 26.6.1 corrige falhas no processamento de imagens do iPhone',
    excerpt: 'O iOS 26.6.1, de 17 de agosto de 2026, corrige falhas no ImageIO, componente que processa imagens no iPhone. Em uma delas, uma imagem maliciosa podia permitir a execução de código. Não há exploração confirmada.',
    metaDescription: 'O iOS 26.6.1, de 17/08/2026, corrige falhas no ImageIO: em uma delas, uma imagem maliciosa podia executar código. Não há exploração confirmada. Atualize.',
    content: editar(
      ['corrige uma falha no ImageIO, componente do sistema responsável por processar imagens.',
        'corrige falhas no ImageIO, componente do sistema responsável por processar imagens.'],
      ['o processamento de uma imagem maliciosa podia levar à execução de código. A falha foi relatada por Nik Tsytsarkin, do Meta Red Team X.</p>',
        'em uma delas o processamento de uma imagem maliciosa podia levar à execução de código. O boletim lista mais de uma correção no ImageIO, com identificadores diferentes, e credita uma delas a Nik Tsytsarkin, do Meta Red Team X. Segundo o boletim, nenhuma das falhas corrigidas na versão estava sendo explorada ativamente.</p>'],
      ['+fim', p('Para proteções contra golpes e roubo em celulares Android, veja ', interno('android-12-novas-armas-golpes-roubo-celular-pix', 'Android 17 amplia proteções contra golpes'), '.')],
    ),
    notaAcrescimo: 'Atualização: o título e o texto passaram a indicar que a versão corrige mais de uma falha no ImageIO; o boletim credita ao pesquisador da Meta uma dessas correções.',
    naoVerificadas: ['Qual correção do ImageIO tem o impacto de execução de código e qual foi creditada ao pesquisador da Meta: busca indica crédito na CVE-2026-65339 e execução de código na CVE-2026-65346; conferir no boletim antes de publicar (o texto não atribui uma à outra).'],
    rechecagem: [['Identificador CVE da falha', 'Parcialmente resolvido: há pelo menos duas correções no ImageIO (CVE-2026-65339 e CVE-2026-65346). O texto deixou de atribuir à Meta a falha de execução de código.']],
    resumo: ['Corrige possível confusão entre duas falhas do mesmo componente; título ajustado para não atribuir à Meta a falha mais grave sem confirmação.', 'Inclui a informação de que não havia exploração ativa.', 'Link interno sobre segurança de celulares.'],
  },

  'gta-6-vazamentos-gameplay-take-two-justica': {
    content: editar(
      ['O resultado das intimações e a eventual identificação de "CyberLeek" não haviam sido divulgados nas fontes consultadas.',
        'Depois dos primeiros pedidos, a Take-Two solicitou uma segunda intimação, sob sigilo, ao Discord, e mais tarde desistiu dela, segundo o ' + a('https://www.notebookcheck.net/Take-Two-says-its-investigation-into-the-GTA-6-leaker-is-rapidly-evolving-as-it-requests-another-Discord-subpoena.1384292.0.html', 'Notebookcheck') + '. Até 22 de dezembro de 2026, não localizamos notícia sobre a identificação de "CyberLeek". O lançamento e os números de vendas estão em ' + interno('gta-6-data-lancamento-preco-tudo-que-se-sabe', 'GTA 6: lançamento, preço, edições e vendas') + '; o prêmio de jogo do ano, em ' + interno('gta-6-jogo-do-ano-the-game-awards-2026', 'GTA 6 no The Game Awards') + '.'],
    ),
    fontesNovas: [F('https://www.notebookcheck.net/Take-Two-says-its-investigation-into-the-GTA-6-leaker-is-rapidly-evolving-as-it-requests-another-Discord-subpoena.1384292.0.html', 'imprensa especializada', 'Segunda intimação ao Discord, posteriormente retirada.')],
    evidenciasNovas: ['Nenhuma identificação do autor dos vazamentos localizada até 22/12/2026.'],
    notaAcrescimo: 'Atualização: incluímos o pedido de nova intimação, depois retirado, e a situação da investigação em dezembro de 2026.',
    rechecagem: [['Desfecho das intimações e identificação de "CyberLeek"', 'Continua sem notícia de identificação; registrada a segunda intimação, retirada.']],
    resumo: ['Atualiza a investigação até dezembro de 2026.', 'Links internos para a cobertura de GTA 6.'],
  },

  'nasa-fotografa-cratera-falcon-9-lua': {
    content: editar(
      ['+fim', p('Outra imagem recente da NASA que chamou atenção foi a da ', interno('hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo', 'supernova registrada pelo Hubble'), '.')],
    ),
    rechecagem: [],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },

  'nevada-aprova-robotaxis-tesla-waymo-uber-las-vegas': {
    content: editar(
      ['<h2>A reação</h2>',
        p('Na prática, o começo é bem menor. Segundo a ', a('https://fortune.com/2026/08/19/tesla-las-vegas-5000-robotaxi-permits-sin-city-10-capped/', 'Fortune'), ', a Tesla começou com autorização para 10 veículos, velocidade limitada a cerca de 72 km/h (45 milhas por hora) e restrições de área. A Waymo já operava sem motorista em Las Vegas desde julho de 2026, de acordo com a ', a('https://electrek.co/2026/07/08/waymo-driverless-las-vegas-four-new-cities/', 'Electrek'), '. Até 22 de dezembro não localizamos anúncio sobre o início das corridas pagas da Tesla na cidade.') + h2('A reação')],
      ['+fim', p('Veículos autônomos são um dos exemplos do que investidores chamam de IA física, um dos temas do ', interno('strictlyvc-los-angeles', 'StrictlyVC Los Angeles 2026'), '.')],
    ),
    fontesNovas: [
      F('https://fortune.com/2026/08/19/tesla-las-vegas-5000-robotaxi-permits-sin-city-10-capped/', 'imprensa', 'Autorização inicial da Tesla limitada a 10 veículos e 45 mph.'),
      F('https://electrek.co/2026/07/08/waymo-driverless-las-vegas-four-new-cities/', 'imprensa especializada', 'Waymo sem motorista em Las Vegas desde julho de 2026.'),
    ],
    evidenciasNovas: ['Fortune detalha a autorização inicial limitada da Tesla.'],
    notaAcrescimo: 'Atualização: incluímos as condições iniciais da autorização da Tesla.',
    rechecagem: [['Início das corridas pagas da Tesla', 'Nenhum anúncio localizado até 22/12/2026.']],
    resumo: ['Separa o teto de frota (5 mil) da autorização inicial efetiva (10 veículos), ponto importante para não superestimar a notícia.'],
  },

  'google-lanca-gemini-3-7-flash-codigo-agentes': {
    content: editar(
      ['O intervalo de três semanas entre duas versões mostra a velocidade de substituição dos modelos de IA.',
        'O intervalo de três semanas entre duas versões mostra a velocidade de substituição dos modelos de IA, tema da reportagem ' + interno('corrida-alucinante-7-novos-modelos-ia-uma-semana', 'a corrida dos modelos de IA em 2026') + '.'],
      ['+fim', p('Por causa do preço introdutório, quem usa o modelo deve revisar os custos a partir de 1º de janeiro de 2027. O que são agentes de IA está explicado em ', interno('revolucao-agentes-autonomo', 'IA agêntica'), '.')],
    ),
    rechecagem: [['Integração com o "Gemini Spark" e novas salvaguardas', 'Continuam sem conferência no anúncio; fora do texto.']],
    resumo: ['Alerta prático sobre o fim do preço introdutório.', 'Links internos para a corrida dos modelos e o explicativo sobre agentes.'],
  },

  'fda-autoriza-robo-coleta-sangue-aletta-vitestro': {
    content: editar(
      ['+fim', p('Outra novidade de saúde com tecnologia em 2026 foi o ', interno('implante-duplo-bypass-neural-tetraplegia-northwell', 'implante que restaurou movimento e sensibilidade em paciente tetraplégico'), '.')],
    ),
    rechecagem: [['Detalhes técnicos dos sensores', 'Continuam atribuídos à MedTech Dive; não conferidos no comunicado da empresa.']],
    resumo: ['Texto adequado; acrescentado link interno.'],
  },
};
