// Fase 5.2 — Lote 07 (artigos 61 a 69): aprimoramento editorial sobre o texto da Fase 5.1.
import { a, editar, interno, p } from './html.mjs';

const F = (url, tipo, confirma) => ({ url, tipo, confirma });
const LBL = 'https://newscenter.lbl.gov/2026/09/01/lz-sees-surprising-result-in-search-for-dark-matter/';
const T2 = 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records';
const AP = 'https://www.ksl.com/article/51647136/grand-theft-auto-vi-sets-record-with-379b-in-first-day-retail-sales-rockstar-games-reports';

export const aprimoramento = {
  'iceberg-manhattan-geleira-petermann-groenlandia': {
    content: editar(
      ['+fim', p('O satélite que registrou a ruptura faz parte do esforço de observação da Terra por agências espaciais; outras imagens de satélites e sondas recentes aparecem na reportagem sobre a ', interno('nasa-fotografa-cratera-falcon-9-lua', 'cratera deixada por um foguete na Lua'), '.')],
    ),
    rechecagem: [['Espessura do iceberg', 'Continua sem conferência na fonte oficial; fora do texto.']],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },

  'witcher-3-remastered-gratuito-switch-2-battlenet': {
    content: editar(
      ['+fim', p('Outro grande jogo que chegou ao Switch 2 em 2026 foi ', interno('elden-ring-tarnished-edition-switch-2-lancamento', 'Elden Ring Tarnished Edition'), '.')],
    ),
    rechecagem: [['Lista de plataformas do upgrade gratuito', 'Mantida a remissão ao comunicado oficial.']],
    resumo: ['Texto adequado; acrescentado link interno.'],
  },

  'amazon-leo-lancamento-comercial-satelites-starlink': {
    content: editar(
      ['<p>A data de início do serviço comercial, os países atendidos e os preços ainda dependem de anúncios da Amazon.',
        '<p>Até julho de 2026, o serviço funcionava em fase de testes com clientes empresariais; entre os nomes divulgados estavam companhias aéreas como JetBlue e Delta, segundo a ' + a('https://www.lightreading.com/satellite/amazon-leo-inches-toward-service-launch', 'Light Reading') + '. Até 22 de dezembro de 2026 não localizamos anúncio do início do serviço comercial para o público. A data de início, os países atendidos e os preços ainda dependem de anúncios da Amazon.'],
      ['+fim', p('A SpaceX, dona do Starlink, também é a principal fornecedora de lançamentos militares dos EUA, como mostra a reportagem sobre o ', interno('spacex-contrato-bilionario-forca-espacial-eua', 'contrato com a Força Espacial'), '.')],
    ),
    fontesNovas: [F('https://www.lightreading.com/satellite/amazon-leo-inches-toward-service-launch', 'imprensa especializada', 'Fase de testes com clientes empresariais.')],
    evidenciasNovas: ['Nenhum anúncio de lançamento comercial localizado até 22/12/2026.'],
    notaAcrescimo: 'Atualização: incluímos a situação do serviço em dezembro de 2026.',
    rechecagem: [['Início do serviço comercial até dezembro de 2026 (previsão da empresa)', 'Não confirmado: nenhum anúncio localizado até 22/12/2026.'], ['Número de satélites ativos do Starlink', 'Continua fora do texto.']],
    resumo: ['Confere a previsão de lançamento em 2026 e registra que não se confirmou até a data desta revisão.', 'Link interno para a SpaceX.'],
  },

  'estrela-s301-rotacao-buraco-negro-sagitario-a': {
    content: editar(
      ['+fim', p('Outras pesquisas recentes sobre buracos negros incluem o ', interno('telescopio-swift-nasa-captura-buraco-negro-errante', 'buraco negro errante observado pelo Swift'), ' e o experimento de laboratório que mediu a ', interno('fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz', 'retroação da radiação Hawking'), '.')],
    ),
    rechecagem: [['Natureza da imagem de capa (eso2612a)', 'Pendência de imagem; tratada no inventário de capas.']],
    resumo: ['Texto adequado; acrescentados links internos.'],
  },

  'implante-duplo-bypass-neural-tetraplegia-northwell': {
    content: editar(
      ['<p>O resultado que mais chamou atenção foi a persistência: parte dos ganhos de movimento e sensibilidade continuou mesmo com o sistema desligado.</p>',
        '<p>O resultado que mais chamou atenção foi a persistência: parte dos ganhos de movimento e sensibilidade continuou mesmo com o sistema desligado. O estudo faz parte de um ensaio clínico de três anos, cujo autor correspondente é o pesquisador Chad Bouton, segundo o ' + a('https://www.businesswire.com/news/home/20260716570354/en/', 'comunicado do Feinstein Institutes') + '.</p>'],
      ['+fim', p('Outra novidade médica com robótica em 2026 foi a autorização, pela FDA, de um ', interno('fda-autoriza-robo-coleta-sangue-aletta-vitestro', 'robô de coleta de sangue'), '.')],
    ),
    fontesNovas: [F('https://www.businesswire.com/news/home/20260716570354/en/', 'primária (comunicado)', 'Comunicado do Feinstein Institutes de 16/07/2026.')],
    evidenciasNovas: ['Comunicado do Feinstein Institutes localizado (Business Wire, 16/07/2026).'],
    notaAcrescimo: 'Atualização: incluímos o link para o comunicado oficial do Feinstein Institutes.',
    naoVerificadas: ['DOI do artigo na Nature Medicine.'],
    rechecagem: [['Comunicado do Feinstein Institutes', 'Resolvido (Business Wire, 16/07/2026).'], ['DOI do artigo', 'Continua não localizado.']],
    resumo: ['Resolve metade da pendência (comunicado oficial).', 'Link interno para outra notícia de robótica médica.'],
  },

  'detector-lz-evento-raro-materia-escura': {
    content: editar(
      ['Em 220 dias de dados, o detector registrou um evento de recuo nuclear que os processos de fundo conhecidos não explicam bem.',
        'Em 220 dias de dados, coletados entre março de 2023 e abril de 2024, o detector registrou um evento de recuo nuclear, com energia estimada em cerca de 248 keV, que os processos de fundo conhecidos não explicam bem, segundo o ' + a(LBL, 'Berkeley Lab') + '. Se fosse causado por matéria escura, a partícula teria massa de pelo menos 200 GeV/c², cerca de 200 vezes a de um próton.'],
      ['+fim', p('A colaboração informou que o artigo será submetido à revista Physical Review Letters. Até a revisão deste texto, em 22 de dezembro de 2026, não havia anúncio de confirmação por outros experimentos. Outro resultado recente que desafia a intuição é o ', interno('fisicos-medem-tempo-negativo-fotons-nuvem-atomica', '"tempo negativo" medido com fótons'), '.')],
    ),
    evidenciasNovas: ['Energia (248 keV), período dos dados e massa mínima conferidos no comunicado do Berkeley Lab.'],
    notaAcrescimo: 'Atualização: incluímos a energia do evento e o período dos dados, conforme o comunicado do Berkeley Lab.',
    naoVerificadas: ['Número do preprint da colaboração no arXiv (não localizado).'],
    rechecagem: [['Energia do evento (248 keV)', 'Resolvido com o comunicado do Berkeley Lab.'], ['Número do preprint no arXiv', 'Continua não localizado.']],
    resumo: ['Resolve a pendência da energia do evento e acrescenta contexto (massa mínima da partícula).', 'Link interno.'],
  },

  'gta-6-jogo-do-ano-the-game-awards-2026': {
    content: editar(
      ['informou que o jogo movimentou US$ 3,79 bilhões em vendas nas primeiras 24 horas. Faturamento, porém, não é lucro: custos de desenvolvimento, marketing e distribuição precisam ser considerados. Os números oficiais estarão nos resultados financeiros da Take-Two.</p>',
        'informou que o jogo movimentou US$ 3,79 bilhões em vendas nas primeiras 24 horas. O número vem de ' + a(T2, 'comunicado da própria Take-Two') + '; a empresa de análise Sensor Tower estimou cerca de US$ 2,36 bilhões no primeiro dia, segundo a Associated Press (' + a(AP, 'reprodução no KSL') + '). Faturamento, porém, não é lucro: custos de desenvolvimento, marketing e distribuição precisam ser considerados. Detalhes em ' + interno('gta-6-data-lancamento-preco-tudo-que-se-sabe', 'GTA 6: lançamento, preço, edições e vendas') + '.</p>'],
    ),
    fontesNovas: [
      F(T2, 'primária (Take-Two)', 'US$ 3,79 bilhões no primeiro dia (dado da empresa).'),
      F(AP, 'agência (AP)', 'Estimativa da Sensor Tower.'),
    ],
    evidenciasNovas: ['Valor de US$ 3,79 bilhões confirmado como dado da Take-Two (comunicado de 20/11/2026).'],
    notaAcrescimo: 'Atualização: indicamos que o valor de vendas vem de comunicado da Take-Two e incluímos estimativa independente.',
    naoVerificadas: ['Vencedor da categoria de melhor direção de arte.'],
    rechecagem: [['US$ 3,79 bilhões em 24 horas', 'Resolvido: dado do comunicado da Take-Two (20/11/2026); incluída estimativa da Sensor Tower.'], ['Vencedor de melhor direção de arte', 'Continua não conferido.']],
    resumo: ['Resolve a pendência do valor de vendas e separa dado da empresa de estimativa independente.', 'Link interno para a reportagem de lançamento.'],
  },

  'hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo': {
    content: editar(
      ['A divulgação também foi repercutida pelo',
        'Outra sonda da NASA que segue contribuindo com dados décadas depois do lançamento é a ' + interno('nasa-voyager-2-big-bang-energia', 'Voyager 2') + '. A divulgação também foi repercutida pelo'],
    ),
    rechecagem: [['Número do programa de observação (17410)', 'Continua sem conferência; fora do texto.']],
    resumo: ['Texto já completo e didático; acrescentado link interno.'],
  },

  'brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21': {
    content: editar(
      ['A votação do mérito foi pautada para a segunda-feira, 21 de dezembro, de acordo com a',
        'A votação do mérito, retirada da pauta de 17 de dezembro sem consenso e com críticas de parlamentares à falta do texto integral do relator, foi remarcada para a segunda-feira, 21 de dezembro, segundo a ' + a('https://convergenciadigital.com.br/governo/sem-consenso-congresso-tenta-votar-pl-de-inteligencia-artificial-na-segunda-21-de-dezembro/', 'Convergência Digital') + ' e a'],
      ['+fim', p('Se a Câmara alterar o texto aprovado pelo Senado em 2024, o projeto volta para análise dos senadores. No exterior, os EUA seguiram outro caminho, com regras voluntárias, como mostra a reportagem sobre o ', interno('trump-assina-decreto-ia', 'decreto de Trump sobre IA'), '; na ONU, o tema é discutido no ', interno('onu-dialogo-global-governanca-ia-genebra-brasil', 'Diálogo Global sobre Governança da IA'), '.')],
    ),
    fontesNovas: [F('https://convergenciadigital.com.br/governo/sem-consenso-congresso-tenta-votar-pl-de-inteligencia-artificial-na-segunda-21-de-dezembro/', 'imprensa especializada', 'Votação retirada da pauta de 17/12 e remarcada para 21/12, sem consenso.')],
    evidenciasNovas: ['Busca de 22/12/2026 não localizou o resultado da sessão de 21/12.'],
    rechecagem: [['Resultado da sessão de 21/12/2026', 'Continua sem confirmação em fonte oficial ou na imprensa até 22/12/2026; o texto mantém o aviso de atualização.']],
    resumo: ['Inclui o motivo do adiamento e o próximo passo (retorno ao Senado se houver mudança).', 'Links internos para o decreto americano e o processo da ONU.', 'Mantido o aviso: o resultado da sessão de 21/12 deve ser conferido na página oficial antes de qualquer publicação.'],
  },
};
