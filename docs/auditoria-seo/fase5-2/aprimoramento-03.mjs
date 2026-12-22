// Fase 5.2 — Lote 03 (artigos 21 a 30): aprimoramento editorial sobre o texto da Fase 5.1.
import { a, editar, h2, interno, p, ul } from './html.mjs';

const F = (url, tipo, confirma) => ({ url, tipo, confirma });

const BW = 'https://finviz.com/news/425095/rockstar-games-announces-grand-theft-auto-vi-now-available';
const T2 = 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records';
const AP = 'https://www.ksl.com/article/51647136/grand-theft-auto-vi-sets-record-with-379b-in-first-day-retail-sales-rockstar-games-reports';
const SUP = 'https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/';
const ADIA = 'https://www.gematsu.com/2025/11/grand-theft-auto-vi-delayed-to-november-19-2026';
const PRECO = 'https://arynews.tv/take-two-prices-grand-theft-auto-vi-at-79-99';

export const aprimoramento = {
  'gta-6-data-lancamento-preco-tudo-que-se-sabe': {
    title: 'GTA 6: lançamento, preço, edições e vendas do jogo da Rockstar',
    seoTitle: 'GTA 6: lançamento, preço, edições e vendas',
    excerpt: 'Grand Theft Auto VI saiu em 19 de novembro de 2026 para PS5 e Xbox Series X|S, a partir de US$ 79,99 nos EUA. A Take-Two diz ter vendido US$ 3,79 bilhões no primeiro dia; veja o que foi confirmado.',
    metaDescription: 'GTA 6 saiu em 19/11/2026 para PS5 e Xbox Series X|S, por US$ 79,99 e US$ 99,99. Veja plataformas, edições, adiamentos e números de vendas.',
    content: p('<strong>Atualização:</strong> este texto foi escrito antes da estreia e revisado depois do lançamento de Grand Theft Auto VI, em 19 de novembro de 2026. Ele reúne o que foi confirmado pela Rockstar Games e pela Take-Two Interactive, dona do estúdio.')
      + h2('Lançamento e plataformas')
      + p('A Rockstar anunciou em 19 de novembro de 2026 que o jogo estava disponível para PlayStation 5 e Xbox Series X|S, em comunicado distribuído pela Business Wire (', a(BW, 'reprodução no Finviz'), '). As plataformas e edições estão descritas na ', a(SUP, 'página de suporte da Rockstar'), '. Não havia versão para PC na estreia; nos jogos anteriores da série, a versão para computadores chegou depois da de consoles.')
      + h2('Dois adiamentos')
      + p('A data de 19 de novembro foi a terceira anunciada. O jogo estava previsto inicialmente para o outono de 2025 no hemisfério norte, passou para 26 de maio de 2026 e, em novembro de 2025, foi adiado de novo para 19 de novembro de 2026. Na ocasião, a Rockstar disse precisar de mais tempo para entregar a qualidade esperada pelos jogadores (', a(ADIA, 'Gematsu'), '). Em maio de 2026, a Take-Two reafirmou a data, descartando rumores de novo atraso (', a('https://www.khaleejtimes.com/business/tech/gta-6-release-date-locked-take-two-ceo-shuts-down-delay-rumours', 'Khaleej Times'), ').')
      + h2('Preço e edições')
      + p('A edição padrão custa US$ 79,99 e a Ultimate Edition, US$ 99,99, nos Estados Unidos, preços definidos pela Take-Two em junho de 2026, segundo reportagem da Reuters reproduzida pela ', a(PRECO, 'ARY News'), '. O valor ficou acima dos US$ 69,99 cobrados pela maioria dos grandes lançamentos e reacendeu a discussão sobre o preço dos jogos.')
      + p('No Brasil, o preço é definido por cada loja e muda com o câmbio e as promoções. O valor vigente deve ser conferido diretamente na PlayStation Store e na Microsoft Store.')
      + h2('As vendas: números da empresa e estimativas independentes')
      + ul(
        'Segundo a ' + a(T2, 'Take-Two'), ', o jogo vendeu US$ 3,79 bilhões no varejo no primeiro dia, o que a empresa classificou como recorde para qualquer produto de entretenimento, e 32,5 milhões de unidades antes do lançamento.',
        'A empresa de análise Sensor Tower estimou números menores, cerca de US$ 2,36 bilhões e 24,6 milhões de unidades no primeiro dia, segundo a Associated Press (' + a(AP, 'reprodução no KSL') + ').',
      )
      + p('Os números da Take-Two são dados da própria empresa, não auditados de forma independente. A diferença em relação à estimativa da Sensor Tower pode vir de critérios distintos, como a inclusão de pré-vendas e de diferentes canais de venda.')
      + h2('História e cenário')
      + p('O jogo se passa no estado fictício de Leonida, inspirado na Flórida, com Vice City como principal cidade. Os protagonistas são Jason e Lucia, apresentados pela Rockstar nos trailers oficiais.')
      + h2('Cuidado com golpes')
      + p('Ofertas de chaves de ativação muito baratas, "versões para PC" e sorteios em redes sociais são golpes comuns em grandes lançamentos. A compra deve ser feita nas lojas oficiais dos consoles ou em varejistas conhecidos.')
      + h2('Depois do lançamento')
      + p('Em dezembro de 2026, o jogo foi eleito o ', interno('gta-6-jogo-do-ano-the-game-awards-2026', 'jogo do ano no The Game Awards'), '. A disputa judicial da Take-Two sobre os vazamentos de imagens do jogo está na reportagem sobre os ', interno('gta-6-vazamentos-gameplay-take-two-justica', 'vazamentos de GTA 6'), '.'),
    fontesNovas: [
      F(BW, 'primária (comunicado da Rockstar, reproduzido)', 'Disponibilidade em 19/11/2026 para PS5 e Xbox Series X|S.'),
      F(SUP, 'primária (Rockstar Games)', 'Plataformas e edições.'),
      F(T2, 'primária (Take-Two)', 'US$ 3,79 bilhões no primeiro dia e 32,5 milhões de unidades em pré-venda (dados da empresa).'),
      F(AP, 'agência (AP)', 'Estimativa da Sensor Tower: cerca de US$ 2,36 bilhões e 24,6 milhões de unidades.'),
      F(ADIA, 'imprensa especializada', 'Adiamento de 26/05/2026 para 19/11/2026, anunciado em novembro de 2025.'),
    ],
    evidenciasNovas: ['Comunicado de lançamento da Rockstar (Business Wire, 19/11/2026) e comunicado de vendas da Take-Two (20/11/2026).', 'A página do comunicado no Newswire da Rockstar não apareceu nas buscas; usada a reprodução da Business Wire e a página de suporte oficial.'],
    nota: 'Atualização: o texto foi revisado após o lançamento do jogo, em 19 de novembro de 2026, com base nos comunicados da Rockstar e da Take-Two, e passou a incluir os adiamentos e os números de vendas, com a estimativa independente da Sensor Tower. Retiramos estimativas e especulações sem fonte, como o preço em reais atribuído a varejistas.',
    rechecagem: [
      ['Data de lançamento (previsão do texto original)', 'Confirmada: lançado em 19/11/2026 (comunicado da Rockstar).'],
      ['Preço oficial em reais', 'Continua sem valor oficial único; o leitor é orientado a consultar as lojas.'],
      ['Modo online e conteúdo da edição física', 'Não verificados em fonte primária; continuam fora do texto.'],
    ],
    resumo: ['Reescrito com base no comunicado oficial de lançamento e no comunicado de vendas da Take-Two, como pedido.', 'Inclui o histórico de adiamentos, que respondia à intenção de busca original ("data de lançamento").', 'Separa números da empresa e estimativa independente.', 'Links internos para The Game Awards e vazamentos.'],
  },

  'nasa-missao-resgate-telescopio-swift-robo-link': {
    content: editar(
      ['+fim', p('O Swift também aparece em descobertas recentes, como a do ', interno('telescopio-swift-nasa-captura-buraco-negro-errante', 'buraco negro errante registrado pelo telescópio'), '. Contratos de empresas privadas com o governo americano no espaço são tema da reportagem sobre a ', interno('spacex-contrato-bilionario-forca-espacial-eua', 'SpaceX e a Força Espacial'), '.')],
    ),
    rechecagem: [['Previsão de captura do Swift', 'Não se confirmou: tentativa cancelada em 19/08/2026; LINK reentrou em 25/09/2026.']],
    resumo: ['Texto da 5.1 já atualizado com o desfecho; acrescentados links internos.'],
  },

  'fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz': {
    content: editar(
      ['O registro do artigo está no',
        'O artigo saiu na edição de 1º de julho de 2026 da Nature (DOI ' + a('https://doi.org/10.1038/s41586-026-10720-3', '10.1038/s41586-026-10720-3') + '). O registro do artigo está no'],
      ['<p>Experimentos anteriores já haviam produzido radiação Hawking estimulada nesse tipo de sistema.',
        '<p>Experimentos anteriores já haviam produzido radiação Hawking estimulada nesse tipo de sistema; um deles, de 2018, teve participação de dois dos mesmos autores, Bermudez e Leonhardt (' + a('https://arxiv.org/abs/1808.09244', 'arXiv') + ').'],
      ['+fim', p('Outras pesquisas recentes sobre buracos negros incluem a medição da ', interno('estrela-s301-rotacao-buraco-negro-sagitario-a', 'rotação do buraco negro no centro da Via Láctea'), ' e o ', interno('telescopio-swift-nasa-captura-buraco-negro-errante', 'buraco negro errante observado pelo Swift'), '.')],
    ),
    fontesNovas: [
      F('https://doi.org/10.1038/s41586-026-10720-3', 'primária (Nature)', 'DOI do artigo; Nature 655, 336–341 (2026).'),
      F('https://arxiv.org/abs/1808.09244', 'primária (preprint relacionado)', 'Observação de radiação Hawking estimulada em análogo óptico (2018).'),
    ],
    evidenciasNovas: ['DOI 10.1038/s41586-026-10720-3 conferido no registro da Universidade de Paderborn (busca de 22/12/2026).'],
    notaAcrescimo: 'Atualização: incluímos o DOI do artigo na Nature.',
    naoVerificadas: [],
    rechecagem: [['DOI do artigo na Nature', 'Resolvido: 10.1038/s41586-026-10720-3.']],
    resumo: ['Resolve a pendência do DOI.', 'Contextualiza o experimento com o trabalho anterior do mesmo grupo (2018).', 'Links internos para outras pesquisas sobre buracos negros.'],
  },

  'brasil-polo-mundial-data-centers-ia-investimentos-energia': {
    content: editar(
      ['A carga tributária sobre equipamentos importados é outro ponto em debate no setor.</p>',
        '</p>' + h2('O Redata')
        + p('A principal medida federal para o setor foi sancionada em 15 de setembro de 2026: a Lei 15.504/2026 cria o Regime Especial de Tributação para Serviços de Datacenter (Redata), segundo a ', a('https://www.camara.leg.br/noticias/1304932-nova-lei-cria-incentivo-fiscal-para-instalacao-de-datacenters-no-brasil', 'Agência Câmara'), ' e a ', a('https://agenciagov.ebc.com.br/noticias/202609/regime-especial-de-tributacao-para-servicos-de-datacenter-e-sancionado', 'Agência Gov'), '. O regime suspende tributos federais, como Imposto de Importação, PIS/Cofins e IPI, na compra de equipamentos para data centers, com contrapartidas: uso de energia renovável ou de baixa emissão, destinação de pelo menos 10% da capacidade de processamento ao mercado interno e publicação de relatório de sustentabilidade.')
        + p('O governo estima que o regime pode atrair entre R$ 500 bilhões e R$ 1 trilhão em investimentos. Trata-se de uma projeção oficial, não de investimentos contratados. Parte das regras ainda depende de regulamentação, que define como as empresas se habilitam.')],
      ['+fim', p('Os números globais de consumo de energia estão na reportagem sobre ', interno('ia-data-center', 'data centers de IA e energia'), ', que também traz dados do ONS sobre pedidos de conexão no Brasil.')],
    ),
    fontesNovas: [
      F('https://www.camara.leg.br/noticias/1304932-nova-lei-cria-incentivo-fiscal-para-instalacao-de-datacenters-no-brasil', 'primária (Câmara dos Deputados)', 'Lei que cria o Redata.'),
      F('https://agenciagov.ebc.com.br/noticias/202609/regime-especial-de-tributacao-para-servicos-de-datacenter-e-sancionado', 'primária (governo federal)', 'Sanção em 15/09/2026, benefícios, contrapartidas e estimativa de investimentos.'),
    ],
    evidenciasNovas: ['Redata sancionado como Lei 15.504/2026 em 15/09/2026; regulamentação pendente.'],
    notaAcrescimo: 'Atualização: incluímos o Redata, regime tributário para data centers sancionado em setembro de 2026.',
    naoVerificadas: ['Posição do Brasil em rankings globais de data centers (divergência entre matérias do site; sem fonte).'],
    rechecagem: [
      ['Situação do regime Redata', 'Resolvido: sancionado em 15/09/2026 (Lei 15.504/2026); regulamentação ainda pendente.'],
      ['Posição do Brasil em rankings globais', 'Continua sem fonte confiável; mantida fora do texto.'],
    ],
    resumo: ['Resolve a pendência sobre o Redata com fontes oficiais e separa projeção do governo de investimento contratado.', 'Link interno para a reportagem sobre energia de data centers.'],
  },

  'onu-dialogo-global-governanca-ia-genebra-brasil': {
    content: editar(
      ['em Genebra, o painel apresentou um relatório preliminar.',
        'em Genebra, o painel apresentou um relatório preliminar. O painel tem 40 integrantes, nomeados pela Assembleia Geral em fevereiro de 2026 para um mandato de três anos, e é copresidido pela jornalista Maria Ressa, Nobel da Paz, e pelo cientista da computação Yoshua Bengio, segundo a ' + a('https://www.un.org/independent-international-scientific-panel-ai/en/panel-members', 'página oficial do painel') + '.'],
      ['+fim', p('Em paralelo ao processo da ONU, a China lançou sua própria organização internacional, com o Brasil entre os fundadores, como mostra a reportagem sobre a ', interno('china-cria-waico-brasil-membro-fundador-geopolitica-ia', 'WAICO'), '. No plano interno, o país discute o ', interno('brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21', 'marco legal da IA'), '.')],
    ),
    fontesNovas: [F('https://www.un.org/independent-international-scientific-panel-ai/en/panel-members', 'primária (ONU)', 'Composição e copresidência do Painel Científico.')],
    evidenciasNovas: ['Página oficial do painel: 40 membros, copresidentes Maria Ressa e Yoshua Bengio, mandato de 12/02/2026 a 11/02/2029.'],
    notaAcrescimo: 'Atualização: incluímos a composição do Painel Científico Internacional Independente.',
    naoVerificadas: ['Representantes brasileiros no encontro e suas atividades (retirados até confirmação em fonte oficial).'],
    rechecagem: [
      ['Composição e copresidência do Painel Científico', 'Resolvido com a página oficial da ONU.'],
      ['Representantes brasileiros', 'Continuam sem confirmação em fonte oficial.'],
    ],
    resumo: ['Resolve a pendência sobre o Painel Científico.', 'Links internos para a WAICO e o marco legal brasileiro.'],
  },

  'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work': {
    content: editar(
      ['Os detalhes de cada uma e a redução de preços feita depois estão na matéria específica sobre os modelos, indicada abaixo.',
        'Os detalhes de cada uma e a redução de preços feita depois estão na reportagem sobre o ' + interno('sol-terra-luna', 'GPT-5.6 Sol, Terra e Luna') + '.'],
      ['A Anthropic passou por situação semelhante no mesmo período com os modelos Fable 5 e Mythos 5.',
        'A Anthropic passou por situação semelhante no mesmo período com os modelos Fable 5 e Mythos 5, como mostra a reportagem sobre o ' + interno('anthropic-restabelece-fable-5-mythos-5', 'restabelecimento desses modelos') + '. O que são agentes como o ChatGPT Work está explicado em ' + interno('revolucao-agentes-autonomo', 'IA agêntica') + '.'],
    ),
    rechecagem: [],
    resumo: ['Substitui as indicações "matéria indicada abaixo" por links internos no texto.'],
  },

  'instagram-suspende-recurso-ia-rosto-usuarios': {
    content: editar(
      ['+fim', p('A Meta também lançou em 2026 óculos com câmera e assistente de IA, que levantam questões parecidas de privacidade; veja a reportagem sobre os ', interno('meta-lanca-oculos-inteligentes', 'Meta Glasses'), '.')],
    ),
    rechecagem: [['Exclusão de contas privadas e de menores', 'Continua sem confirmação em comunicado da Meta; mantida fora do texto.']],
    resumo: ['Sem fatos novos verificáveis; acrescentado link interno sobre outro produto de IA da Meta.'],
  },

  'cientistas-criam-material-muda-cor-toque-tato-robos': {
    content: editar(
      ['+fim', p('Outra pesquisa recente que usa IA e materiais novos é a do ', interno('mit-ia-eletrolito-bateria-sodio-metal', 'MIT com eletrólitos para baterias de sódio'), '.')],
    ),
    rechecagem: [['Resolução espacial do sensor', 'Não conferida no artigo científico (acesso bloqueado nesta revisão); mantida fora do texto.']],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },

  'intel-investimento-irlanda-baratear-ia': {
    content: editar(
      ['+fim', p('Outras empresas apostam em chips próprios para reduzir custos de IA, como mostra a reportagem sobre o ', interno('openai-lanca-jalapeno', 'Jalapeño, chip da OpenAI'), '.')],
    ),
    rechecagem: [],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },

  'assassins-creed-black-flag-remake': {
    content: editar(
      ['+fim', p('O maior lançamento do ano nos videogames foi o de ', interno('gta-6-data-lancamento-preco-tudo-que-se-sabe', 'GTA 6, em novembro'), '.')],
    ),
    rechecagem: [['Valor total dos itens pagos', 'Continua sem número oficial; mantido atribuído ao Tech4Gamers.']],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },
};
