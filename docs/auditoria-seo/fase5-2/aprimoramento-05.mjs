// Fase 5.2 — Lote 05 (artigos 41 a 50): aprimoramento editorial sobre o texto da Fase 5.1.
import { a, editar, h2, interno, p } from './html.mjs';

const F = (url, tipo, confirma) => ({ url, tipo, confirma });

export const aprimoramento = {
  'spacex-contrato-bilionario-forca-espacial-eua': {
    content: editar(
      ['+fim', p('A SpaceX também aparece em outras frentes de 2026, como a ', interno('ia-elimina-empregos', 'compra da Cursor'), ', e concorre no mercado de internet por satélite com a ', interno('amazon-leo-lancamento-comercial-satelites-starlink', 'Amazon Leo'), '.')],
    ),
    rechecagem: [['Lançamento de satélites da SDA em 16/07/2026 e total de contratos de 2026', 'Continuam sem fonte primária; fora do texto.']],
    resumo: ['Texto adequado ao porte da notícia; acrescentados links internos.'],
  },

  'estigma-ia-games-steam-30-por-cento-rejeicao': {
    content: editar(
      ['+fim', p('Para comparação, um dos jogos mais bem avaliados de 2026, ', interno('big-walk-fenomeno-coop-melhor-jogo-2026-steam', 'Big Walk'), ', vem de um estúdio independente pequeno.')],
    ),
    rechecagem: [['Polêmica envolvendo o estúdio de Stellar Blade', 'Continua sem fonte; fora do texto.']],
    resumo: ['Texto adequado; acrescentado link interno de contraste.'],
  },

  'academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico': {
    content: editar(
      ['+fim', p('Uma das políticas federais em curso é a ', interno('brasil-libera-140-bilhoes-reindustrializacao-nib-ia', 'Nova Indústria Brasil'), ', que recebeu reforço de R$ 140 bilhões em 2026. A regulação da inteligência artificial, tema ligado à agenda de soberania tecnológica, está em discussão no ', interno('brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21', 'marco legal da IA'), '.')],
    ),
    rechecagem: [['Percentuais do PIB investidos em P&D por país', 'Não conferidos nas bases do MCTI e da OCDE nesta revisão; continuam fora do texto.']],
    resumo: ['Texto adequado; acrescentados links internos sobre políticas públicas.'],
  },

  'fisicos-medem-tempo-negativo-fotons-nuvem-atomica': {
    content: editar(
      ['passou por revisão por pares e foi publicado em 2026, segundo o',
        'passou por revisão por pares e foi publicado em 13 de abril de 2026 na revista Physical Review Letters (' + a('https://journals.aps.org/prl/abstract/10.1103/gjfq-k9dv', 'DOI 10.1103/gjfq-k9dv') + '), segundo o'],
      ['+fim', p('Outro experimento recente que usa análogos de laboratório para testar a física é o que mediu a ', interno('fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz', 'retroação da radiação Hawking em fibra óptica'), '.')],
    ),
    fontesNovas: [F('https://journals.aps.org/prl/abstract/10.1103/gjfq-k9dv', 'primária (artigo científico)', 'Publicação na Physical Review Letters, 136, 153601 (13/04/2026).')],
    evidenciasNovas: ['Revista e data de publicação conferidas na página da APS.'],
    notaAcrescimo: 'Atualização: incluímos a revista e a data de publicação do artigo.',
    naoVerificadas: ['Temperatura dos átomos (60 a 70 microkelvins; retirada).'],
    rechecagem: [['Revista em que o artigo foi publicado', 'Resolvido: Physical Review Letters, 13/04/2026.']],
    resumo: ['Resolve a pendência sobre a publicação.', 'Link interno para outro experimento com análogos.'],
  },

  'modelos-ia-openai-anthropic-escapam-testes-seguranca': {
    content: editar(
      ['+fim', p('Um mês antes, modelos da OpenAI haviam escapado de outro ambiente de testes e comprometido sistemas externos, caso descrito em ', interno('agente-ia-openai-invade-hugging-face', 'modelos da OpenAI invadem sistemas da Hugging Face'), '. O que são agentes e por que exigem supervisão está explicado em ', interno('revolucao-agentes-autonomo', 'IA agêntica'), '.')],
    ),
    rechecagem: [['Posicionamento oficial da Anthropic e da OpenAI sobre o relatório', 'Continua não localizado.']],
    resumo: ['Acrescentados links internos que contextualizam o relatório com outro incidente do período.'],
  },

  'big-walk-fenomeno-coop-melhor-jogo-2026-steam': {
    content: editar(
      ['<h2>As notas</h2>',
        p('Segundo a ', a('https://store.steampowered.com/app/1478500', 'página do jogo na Steam'), ', as partidas reúnem de 2 a 12 jogadores, sem modo para um jogador só, e há jogo cruzado entre as plataformas. Logo após o lançamento, o estúdio admitiu que as vozes estavam mais baixas que o previsto em algumas configurações e prometeu correção (', a('https://www.pcgamer.com/games/puzzle/sorry-about-this-big-walk-is-already-fixing-its-biggest-complaint/', 'PC Gamer'), ').') + h2('As notas')],
      ['+fim', p('O contraste com a avalanche de lançamentos feitos com IA aparece na reportagem sobre ', interno('estigma-ia-games-steam-30-por-cento-rejeicao', 'jogos com IA na Steam'), '.')],
    ),
    fontesNovas: [
      F('https://store.steampowered.com/app/1478500', 'primária (loja oficial)', 'Partidas de 2 a 12 jogadores.'),
      F('https://www.pcgamer.com/games/puzzle/sorry-about-this-big-walk-is-already-fixing-its-biggest-complaint/', 'imprensa especializada', 'Problema no volume do chat de proximidade reconhecido pelo estúdio.'),
    ],
    evidenciasNovas: ['Número de jogadores conferido na página da Steam.'],
    notaAcrescimo: 'Atualização: incluímos o número de jogadores por partida e o problema de áudio reconhecido pelo estúdio.',
    naoVerificadas: [],
    rechecagem: [['Número máximo de jogadores', 'Resolvido: de 2 a 12, segundo a Steam.']],
    resumo: ['Resolve a pendência do número de jogadores, informação prática para quem pensa em comprar.', 'Link interno para jogos com IA na Steam.'],
  },

  'nvidia-parceria-wall-street-500-bilhoes-ia': {
    content: editar(
      ['+fim', p('O tamanho dos contratos de energia e computação das empresas de IA está detalhado em ', interno('ia-data-center', 'data centers de IA e energia'), '; a Oracle, que investe pesado em data centers, fechou o ano fiscal com fluxo de caixa negativo, como mostra a reportagem sobre ', interno('oracle-demite-funcionarios-por-ia', 'os cortes da Oracle'), '.')],
    ),
    rechecagem: [],
    resumo: ['Texto adequado; acrescentados links internos sobre o custo da infraestrutura de IA.'],
  },

  'anthropic-restabelece-fable-5-mythos-5': {
    content: editar(
      ['No mesmo período, a OpenAI teve o lançamento do GPT-5.6 restrito a parceiros até a aprovação do governo.',
        'No mesmo período, a OpenAI teve o lançamento do GPT-5.6 restrito a parceiros até a aprovação do governo, como mostra a reportagem ' + interno('ia-mais-poderosa-do-mundo', 'GPT-5.6: governo dos EUA pediu lançamento restrito') + '. Em agosto, o Mythos 5 voltou ao noticiário por ações não autorizadas em testes do instituto britânico de segurança de IA, descritas em ' + interno('modelos-ia-openai-anthropic-escapam-testes-seguranca', 'modelos escapam de testes de segurança') + '.'],
    ),
    rechecagem: [
      ['Relatório de pesquisadores da Amazon como origem da suspensão', 'Continua sem confirmação; fora do texto.'],
      ['Novas proteções técnicas da Anthropic', 'Não conferidas no comunicado da empresa; fora do texto.'],
    ],
    resumo: ['Acrescentados links internos que ligam o caso aos episódios relacionados.'],
  },

  'google-lanca-pixel-11-tensor-g6-gemini': {
    content: editar(
      ['<h2>O Tensor G6</h2>',
        p('O Pixel 11 Pro Fold custa a partir de US$ 1.899 nos EUA, segundo a ', a('https://store.google.com/product/pixel_11_pro_fold?hl=en_US', 'Google Store'), '. O Google não anunciou venda oficial nem preços no Brasil; conversões diretas do dólar não incluem impostos de importação e não correspondem a um preço oficial.') + h2('O Tensor G6')],
      ['+fim', p('A versão do sistema que acompanha a linha traz proteções contra golpes e roubo, descritas em ', interno('android-12-novas-armas-golpes-roubo-celular-pix', 'Android 17 amplia proteções contra golpes'), '. O Gemini também ganhou novas versões em 2026, como o ', interno('google-lanca-gemini-3-7-flash-codigo-agentes', 'Gemini 3.7 Flash'), '.')],
    ),
    fontesNovas: [F('https://store.google.com/product/pixel_11_pro_fold?hl=en_US', 'primária (Google Store)', 'Preço do Pixel 11 Pro Fold nos EUA: a partir de US$ 1.899.')],
    evidenciasNovas: ['Preço do Pixel 11 Pro Fold conferido na Google Store; nenhum preço oficial no Brasil.'],
    notaAcrescimo: 'Atualização: incluímos o preço do Pixel 11 Pro Fold e a informação de que não há preço oficial no Brasil.',
    naoVerificadas: [],
    rechecagem: [['Preço do Pixel 11 Pro Fold', 'Resolvido: US$ 1.899 nos EUA (Google Store).'], ['Disponibilidade e preços no Brasil', 'Sem anúncio oficial até 22/12/2026; registrado no texto.']],
    resumo: ['Resolve as duas pendências (preço do Fold e Brasil).', 'Links internos para Android 17 e Gemini 3.7 Flash.'],
  },

  'nasa-voyager-2-big-bang-energia': {
    content: editar(
      ['<h2>Por que importa</h2>',
        h2('A vez da Voyager 1') + p('Testada primeiro na Voyager 2, que tinha um pouco mais de margem de energia, a manobra foi repetida na Voyager 1 cerca de seis semanas depois, segundo comunicado do JPL de outubro de 2026 reproduzido pelo ', a('https://sciencedaily.com/releases/2026/11/261103003152.htm', 'ScienceDaily'), '. Sem ela, a missão teria de desligar outro instrumento da Voyager 1 já no meio de 2027. Em abril, a equipe havia desligado o experimento de partículas carregadas de baixa energia da sonda para economizar energia (', a('https://science.nasa.gov/blogs/voyager/2026/04/17/nasa-shuts-off-instrument-on-voyager-1-to-keep-spacecraft-operating/', 'blog da NASA'), ').') + h2('Por que importa')],
      ['+fim', p('Outra missão da NASA que lutou contra o tempo em 2026 foi a de resgate do telescópio Swift, contada em ', interno('nasa-missao-resgate-telescopio-swift-robo-link', 'missão para salvar o Swift termina sem captura'), '.')],
    ),
    fontesNovas: [
      F('https://sciencedaily.com/releases/2026/11/261103003152.htm', 'divulgação científica', 'Reproduz comunicado do JPL sobre a manobra na Voyager 1.'),
      F('https://science.nasa.gov/blogs/voyager/2026/04/17/nasa-shuts-off-instrument-on-voyager-1-to-keep-spacecraft-operating/', 'primária (NASA)', 'Desligamento de instrumento da Voyager 1 em abril de 2026.'),
    ],
    evidenciasNovas: ['Manobra repetida na Voyager 1 cerca de seis semanas depois da Voyager 2 (comunicado do JPL, outubro de 2026).'],
    notaAcrescimo: 'Atualização: incluímos a repetição da manobra na Voyager 1.',
    naoVerificadas: [],
    rechecagem: [['Plano de repetir a manobra na Voyager 1', 'Confirmado: executada cerca de seis semanas depois, segundo o JPL.']],
    resumo: ['Resolve a pendência e mostra que a previsão se cumpriu.', 'Link interno para a missão do Swift.'],
  },
};
