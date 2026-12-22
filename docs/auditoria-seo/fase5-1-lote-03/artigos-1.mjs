// Fase 5.1 — lote 03, artigos 21 a 25. Proposta para aprovação: nada aqui altera o banco.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos1 = [
  {
    slug: 'gta-6-data-lancamento-preco-tudo-que-se-sabe',
    recomendacao: 'reescrever',
    justificativa: 'O texto inteiro foi escrito antes do lançamento, no futuro, com especulações (trailer 3, atualização do GTA Online, preço em reais estimado). O jogo saiu em 19/11/2026; a proposta transforma a matéria em guia de referência sobre data, preço e edições, com nota de atualização.',
    diagnostico: [
      'Título com "Data de Lançamento Confirmada" e "jogo mais esperado da década" (sensacionalista e desatualizado).',
      'Texto no futuro sobre um jogo já lançado em 19/11/2026.',
      'Preço em reais "entre R$ 399 e R$ 500" atribuído a "estimativas de varejistas", sem fonte.',
      'Especulações sem fonte: data do trailer 3, "rumores" de atualização do GTA Online, projeção de 40 milhões de cópias, easter egg com ator da Marvel, caixa sem disco.',
      'Rodapé de fontes sem links.',
    ],
    title: 'GTA 6: data de lançamento, preço e edições do jogo da Rockstar',
    seoTitle: 'GTA 6: data de lançamento, preço e edições',
    excerpt: 'Grand Theft Auto VI foi lançado em 19 de novembro de 2026 para PS5 e Xbox Series X|S. A edição padrão custa US$ 79,99 nos EUA e a Ultimate, US$ 99,99. Veja o que foi confirmado pela Take-Two.',
    metaDescription: 'GTA 6 saiu em 19/11/2026 para PS5 e Xbox Series X|S, por US$ 79,99 (padrão) e US$ 99,99 (Ultimate). Veja datas, preço, edições e plataformas.',
    tags: ['GTA 6', 'Rockstar Games', 'Take-Two', 'PlayStation 5', 'Xbox Series'],
    content: `<p><strong>Atualização:</strong> Grand Theft Auto VI foi lançado em 19 de novembro de 2026. Este texto, escrito antes da estreia, foi revisado para reunir as informações confirmadas sobre data, preço e plataformas.</p>
<h2>Data e plataformas</h2>
<p>A Take-Two Interactive, dona da Rockstar Games, reafirmou em maio de 2026 que o jogo sairia em 19 de novembro de 2026 para PlayStation 5 e Xbox Series X|S, descartando rumores de novo adiamento, segundo o ${a('https://www.khaleejtimes.com/business/tech/gta-6-release-date-locked-take-two-ceo-shuts-down-delay-rumours', 'Khaleej Times')} e o ${a('https://www.ibtimes.co.uk/gta-6-release-date-confirmed-no-delays-1798258', 'IBTimes')}. Não havia versão para PC anunciada na estreia; nos jogos anteriores da série, a versão para computadores chegou depois da de consoles.</p>
<h2>Preço e edições</h2>
<p>Em 24 de junho de 2026, a Take-Two definiu o preço da edição padrão em US$ 79,99 e o da Ultimate Edition em US$ 99,99 nos Estados Unidos, segundo reportagem da Reuters reproduzida pela ${a('https://arynews.tv/take-two-prices-grand-theft-auto-vi-at-79-99', 'ARY News')}. O valor ficou acima dos US$ 69,99 cobrados pela maioria dos grandes lançamentos e reacendeu a discussão sobre o preço dos jogos.</p>
<p>No Brasil, o preço é definido por cada loja e muda com o câmbio e as promoções. A versão anterior deste texto citava uma estimativa de varejistas sem fonte, que foi retirada; o valor vigente deve ser conferido diretamente na PlayStation Store e na Microsoft Store.</p>
<h2>História e cenário</h2>
<p>O jogo se passa no estado fictício de Leonida, inspirado na Flórida, com Vice City como principal cidade. Os protagonistas são Jason e Lucia, apresentados pela Rockstar nos trailers oficiais.</p>
<h2>Cuidado com golpes</h2>
<p>Ofertas de "acesso antecipado", chaves de ativação baratas e sorteios em redes sociais são golpes comuns em grandes lançamentos. A compra deve ser feita nas lojas oficiais dos consoles ou em varejistas conhecidos.</p>
<h2>Depois do lançamento</h2>
<p>Em dezembro de 2026, GTA 6 foi eleito o jogo do ano no The Game Awards. A cobertura está na matéria sobre a premiação, indicada abaixo.</p>`,
    fontes: [
      { url: 'https://www.khaleejtimes.com/business/tech/gta-6-release-date-locked-take-two-ceo-shuts-down-delay-rumours', tipo: 'imprensa', confirma: 'Data de 19/11/2026 reafirmada pela Take-Two em maio de 2026.' },
      { url: 'https://www.ibtimes.co.uk/gta-6-release-date-confirmed-no-delays-1798258', tipo: 'imprensa', confirma: 'Data mantida, sem adiamento.' },
      { url: 'https://arynews.tv/take-two-prices-grand-theft-auto-vi-at-79-99', tipo: 'imprensa (reproduz Reuters)', confirma: 'Preço de US$ 79,99 (padrão) e US$ 99,99 (Ultimate) definido em 24/06/2026.' },
    ],
    evidencias: [
      'Data e plataformas: confirmadas (checagem da Fase 5, lote 03).',
      'Preço em dólares: confirmado pela Reuters (24/06/2026).',
      'Lançamento efetivo em 19/11/2026 e prêmio de jogo do ano: ver matéria gta-6-jogo-do-ano-the-game-awards-2026 e a lista oficial de vencedores (lote 07).',
      'Retirados por falta de fonte: estimativa de preço em reais, projeção de 40 milhões de cópias, data provável do trailer 3, "rumores" de atualização do GTA Online, easter egg com ator, caixa física sem disco e a frase sobre a ausência de multiplayer.',
      'Título sem "Confirmada" e sem superlativo; texto passado para o pretérito com nota de atualização.',
    ],
    naoVerificadas: [
      'Preço oficial em reais nas lojas brasileiras (não informado no texto; o leitor é orientado a consultar as lojas).',
      'Ausência de modo online no lançamento e conteúdo da edição física (retirados; sem fonte primária localizada).',
    ],
    nota: 'Atualização: o texto foi revisado após o lançamento do jogo, em 19 de novembro de 2026. Retiramos estimativas e especulações sem fonte, como o preço em reais atribuído a varejistas, e incluímos links para as informações oficiais sobre data e preço.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Arte servida pelo CDN da Rockstar Games (media-rockstargames-com.akamaized.net), sem crédito, alt ou legenda.',
      proposta: 'Manter uma arte oficial do Newswire da Rockstar, servida da origem, com crédito "Divulgação/Rockstar Games", depois de conferir os termos de uso para imprensa.',
      licenca: LICENCA.imprensa,
      larguraMinima: 1200,
      alt: 'Arte oficial de Grand Theft Auto VI com os protagonistas Jason e Lucia',
      legenda: 'GTA VI foi lançado em 19 de novembro de 2026 para PS5 e Xbox Series X|S.',
      credito: 'Divulgação/Rockstar Games',
      observacao: 'Conferir visualmente se a arte atual mostra Jason e Lucia; se não, ajustar o alt.',
    },
    linksInternos: [
      { slug: 'gta-6-jogo-do-ano-the-game-awards-2026', ancora: 'GTA 6 é eleito o jogo do ano no The Game Awards 2026' },
      { slug: 'gta-6-vazamentos-gameplay-take-two-justica', ancora: 'a ação da Take-Two contra vazamentos de gameplay' },
      { slug: 'assassins-creed-black-flag-remake', ancora: 'o remake de Assassin\'s Creed Black Flag' },
    ],
  },
  {
    slug: 'nasa-missao-resgate-telescopio-swift-robo-link',
    recomendacao: 'corrigir',
    justificativa: 'A reportagem sobre o lançamento está correta no essencial, mas o horário estava errado e o desfecho mudou: o resgate foi cancelado em agosto e o LINK reentrou na atmosfera em setembro. A proposta mantém o relato do lançamento e acrescenta a atualização.',
    diagnostico: [
      'Horário do lançamento errado: o texto dava 4h36 como horário de Brasília, mas o lançamento foi às 4h36 no horário de Nova York (EDT), ou seja, 5h36 em Brasília.',
      'Texto trata o resgate como em andamento; a missão foi cancelada em 19/08/2026.',
      'Projeções sem fonte (reforço ao Hubble "já em 2028", custo futuro de "poucos milhões de dólares", menção à capacidade chinesa) e rodapé de fontes sem links.',
      'Três imagens no corpo, com créditos de NASA e Northrop Grumman, servidas sem verificação de termos.',
    ],
    title: 'Missão privada para salvar o telescópio Swift, da NASA, termina sem captura',
    seoTitle: 'Resgate do telescópio Swift: lançamento, falha e o que aconteceu',
    excerpt: 'A espaçonave LINK, da Katalyst, foi lançada em 3 de julho de 2026 no último voo do foguete Pegasus para elevar a órbita do telescópio Swift. Em agosto, a NASA cancelou a captura por falha no controle de atitude.',
    metaDescription: 'A LINK, da Katalyst, foi lançada em 3/07/2026 para salvar o telescópio Swift. A captura foi cancelada em 19/08 e a nave reentrou na atmosfera em 25/09.',
    tags: ['NASA', 'telescópio Swift', 'Katalyst', 'Pegasus', 'exploração espacial'],
    content: `<p><strong>Atualização:</strong> em 19 de agosto de 2026, a NASA e a Katalyst desistiram da captura do telescópio Swift depois de uma falha no controle de atitude da espaçonave LINK. A LINK reentrou na atmosfera em 25 de setembro de 2026. O relato do lançamento, abaixo, foi mantido e corrigido.</p>
<h2>O telescópio</h2>
<p>O Observatório Neil Gehrels Swift foi lançado em 2004 para observar explosões de raios gama e outros eventos rápidos do universo. O satélite não tem propulsão própria, e o aumento da atividade solar acelerou a perda de altitude. Para reduzir o arrasto, a NASA suspendeu as observações científicas no início de 2026.</p>
<h2>O lançamento</h2>
<p>A NASA contratou a Katalyst Space Technologies por cerca de US$ 30 milhões para tentar elevar a órbita do Swift. A espaçonave LINK foi lançada em 3 de julho de 2026, às 4h36 no horário de Nova York (5h36 em Brasília), por um foguete Pegasus XL, da Northrop Grumman, solto de um avião em pleno voo. Foi o último voo do Pegasus, segundo a ${a('https://science.nasa.gov/mission/swift/swift-boost-mission/timeline/', 'linha do tempo da missão na NASA')} e o ${a('https://www.space.com/space-exploration/launches-spacecraft/nasa-successfully-launches-rescue-mission-to-save-swift-space-telescope-from-burning-up-in-earths-atmosphere', 'Space.com')}.</p>
<p>O plano era aproximar a LINK do Swift, prender o telescópio com braços robóticos e usar motores iônicos para elevá-lo a uma órbita mais segura. Seria a primeira captura, por uma empresa privada, de um satélite do governo americano que não foi projetado para receber manutenção em órbita.</p>
<h2>O que deu errado</h2>
<p>Depois do lançamento, a LINK apresentou problemas no controle de atitude, o sistema que orienta a nave. Em 19 de agosto, a NASA e a Katalyst anunciaram o cancelamento da tentativa de captura, segundo o ${a('https://www.space.com/space-exploration/missions/private-mission-to-save-nasas-swift-space-telescope-fails', 'Space.com')} e a ${a('https://www.scientificamerican.com/article/nasa-calls-off-rescue-mission-for-its-falling-swift-space-telescope/', 'Scientific American')}. A LINK reentrou na atmosfera em 25 de setembro, de acordo com a ${a('https://abcnews.com/Technology/wireStory/private-spacecraft-falls-back-earth-after-failing-rescue-136750847', 'Associated Press, via ABC News')}.</p>
<h2>Por que importa</h2>
<p>A tentativa testou, com prazo curto, um modelo em que empresas privadas fazem serviços em satélites já em órbita. O resultado mostra que a tecnologia ainda tem riscos e que a perda de altitude de satélites antigos continua sendo um problema sem solução simples.</p>`,
    fontes: [
      { url: 'https://science.nasa.gov/mission/swift/swift-boost-mission/timeline/', tipo: 'primária (NASA)', confirma: 'Cronologia da missão de reforço do Swift e lançamento em 03/07/2026.' },
      { url: 'https://www.space.com/space-exploration/launches-spacecraft/nasa-successfully-launches-rescue-mission-to-save-swift-space-telescope-from-burning-up-in-earths-atmosphere', tipo: 'imprensa especializada', confirma: 'Lançamento às 4h36 EDT, último voo do Pegasus XL, contrato de US$ 30 milhões.' },
      { url: 'https://www.space.com/space-exploration/missions/private-mission-to-save-nasas-swift-space-telescope-fails', tipo: 'imprensa especializada', confirma: 'Cancelamento da captura em 19/08/2026 por falha de controle de atitude.' },
      { url: 'https://www.scientificamerican.com/article/nasa-calls-off-rescue-mission-for-its-falling-swift-space-telescope/', tipo: 'imprensa especializada', confirma: 'NASA desiste do resgate.' },
      { url: 'https://abcnews.com/Technology/wireStory/private-spacecraft-falls-back-earth-after-failing-rescue-136750847', tipo: 'agência (AP)', confirma: 'Reentrada da LINK em 25/09/2026.' },
    ],
    evidencias: [
      'Horário corrigido: 4h36 EDT = 5h36 em Brasília (Space.com).',
      'Desfecho incluído: cancelamento em 19/08/2026 e reentrada em 25/09/2026 (Space.com, Scientific American, AP).',
      'Retirados por falta de fonte: reforço do Hubble "já em 2028", custo futuro "de poucos milhões", plano de nave maior "no próximo ano" e detalhes técnicos não conferidos (massa, envergadura, 16 propulsores).',
      'Imagens do corpo retiradas da proposta até a conferência dos termos de cada uma.',
    ],
    naoVerificadas: [],
    nota: 'Correção e atualização: o horário do lançamento foi corrigido para 5h36 (horário de Brasília). O texto também passou a informar que a tentativa de captura do Swift foi cancelada em 19 de agosto de 2026 e que a espaçonave LINK reentrou na atmosfera em 25 de setembro.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Imagem do site nasa.gov (gsfc-20260616-swiftboost-001.jpg), sem crédito, alt ou legenda.',
      proposta: 'Manter a imagem da NASA servida da origem, com o crédito indicado na página de origem.',
      licenca: LICENCA.nasa,
      larguraMinima: 1200,
      alt: 'Ilustração da missão de reforço de órbita do telescópio Swift',
      legenda: 'A missão para elevar a órbita do Swift foi lançada em 3 de julho de 2026 e cancelada em agosto.',
      credito: 'NASA (conferir o crédito exato na página da imagem)',
      observacao: 'Confirmar se a imagem é ilustração ou foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'telescopio-swift-nasa-captura-buraco-negro-errante', ancora: 'a observação do Swift de um buraco negro errante' },
      { slug: 'nasa-voyager-2-big-bang-energia', ancora: 'a manobra que prolongou a vida da Voyager 2' },
      { slug: 'spacex-contrato-bilionario-forca-espacial-eua', ancora: 'o contrato da Força Espacial com a SpaceX' },
    ],
  },
  {
    slug: 'fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz',
    recomendacao: 'corrigir',
    justificativa: 'O resultado científico está correto, mas o título sugere a criação de um buraco negro, a capa não tem relação com o tema e o texto atribui "liderança" e falas sem confirmação. A proposta deixa claro que se trata de um análogo óptico de laboratório.',
    diagnostico: [
      'Título "Buraco Negro de Luz" pode levar a crer que um buraco negro foi criado; o experimento é um análogo em fibra óptica.',
      'Resumo com "nesta semana" sem data e "liderada por Lorenzo Procopio" (o primeiro autor é listado como Procopio Peña; liderança não conferida).',
      'Trecho final cita "a própria Katalyst", empresa de outra matéria (erro de edição).',
      'Capa: imagem solar da NASA sem relação com o experimento.',
    ],
    title: 'Experimento com luz em fibra óptica mede o "recuo" previsto na radiação Hawking',
    seoTitle: 'Análogo óptico mede o "recuo" da radiação Hawking',
    excerpt: 'Físicos publicaram na Nature a observação do efeito de retroação (backreaction) da radiação Hawking estimulada em um análogo óptico: pulsos de laser em fibra que imitam um horizonte de eventos. Não houve buraco negro real.',
    metaDescription: 'Estudo na Nature mede, em fibra óptica, a retroação da radiação Hawking estimulada. Entenda o experimento e por que ele não cria um buraco negro.',
    tags: ['radiação Hawking', 'buracos negros', 'física', 'óptica', 'Nature'],
    content: `<p>Em 1974, Stephen Hawking propôs que buracos negros não são completamente negros: efeitos quânticos perto do horizonte de eventos fariam com que emitissem uma radiação térmica, hoje chamada de radiação Hawking. O trabalho saiu na ${a('https://www.nature.com/articles/248030a0', 'Nature')} com o título "Black hole explosions?".</p>
<p>Observar essa radiação em um buraco negro real está fora do alcance dos instrumentos atuais, porque o sinal seria muito fraco. Por isso, físicos usam análogos de laboratório: sistemas que reproduzem a matemática de um horizonte de eventos sem gravidade extrema.</p>
<h2>O experimento</h2>
<p>O estudo "Backreaction of stimulated Hawking radiation in an optical analogue", publicado na Nature em 2026 por Procopio Peña, Aguero-Santacruz, Bermudez e Leonhardt, usa pulsos de laser em uma fibra óptica. Um pulso altera as propriedades da fibra e cria, para a luz que o acompanha, o equivalente a um horizonte. O registro do artigo está no ${a('https://ris.uni-paderborn.de/record/66414', 'repositório da Universidade de Paderborn')}, e o texto completo pode ser lido no ${a('https://arxiv.org/abs/2607.01118', 'arXiv')}.</p>
<h2>O que foi medido</h2>
<p>Experimentos anteriores já haviam produzido radiação Hawking estimulada nesse tipo de sistema. A novidade é a medição da retroação (backreaction): a mudança que a emissão provoca no próprio pulso que cria o horizonte. Em termos simples, é o "recuo" de quem emite, como um patinador que empurra outro e também se desloca.</p>
<p>Segundo os autores, os dados indicam que o processo ocorre de forma direta, e não por uma sequência de etapas intermediárias, o que simplifica os modelos teóricos. Uma explicação acessível está no ${a('https://www.sciencealert.com/physicists-simulated-a-black-hole-in-a-lab-then-it-started-to-evaporate', 'ScienceAlert')}.</p>
<h2>Limites</h2>
<p>O experimento não cria um buraco negro e não observa um buraco negro real. Ele testa a física do horizonte em um sistema óptico. Se o mesmo comportamento vale para buracos negros astrofísicos é uma hipótese a ser examinada, e outros análogos, com ondas sonoras ou condensados atômicos, podem ajudar a confirmar se o resultado é geral.</p>`,
    fontes: [
      { url: 'https://www.nature.com/articles/248030a0', tipo: 'primária (artigo científico)', confirma: 'Proposta da radiação Hawking em 1974.' },
      { url: 'https://ris.uni-paderborn.de/record/66414', tipo: 'primária (repositório institucional)', confirma: 'Artigo na Nature, autores e título.' },
      { url: 'https://arxiv.org/abs/2607.01118', tipo: 'primária (preprint)', confirma: 'Texto do estudo.' },
      { url: 'https://www.sciencealert.com/physicists-simulated-a-black-hole-in-a-lab-then-it-started-to-evaporate', tipo: 'divulgação científica', confirma: 'Explicação do experimento e do resultado.' },
    ],
    evidencias: [
      'Artigo, autores e natureza do experimento confirmados (Paderborn, arXiv, ScienceAlert).',
      'Título e abertura deixam claro que se trata de análogo óptico (checagem da Fase 5).',
      'Removida a referência à "Katalyst", que pertence à matéria do telescópio Swift.',
      'Removidos "nesta semana" e a atribuição de liderança a uma pessoa, não confirmada.',
      'DOI do artigo na Nature não foi localizado nesta revisão; o link aponta para o registro institucional e o preprint.',
    ],
    naoVerificadas: ['DOI do artigo na Nature (pendente; a proposta usa o registro da Universidade de Paderborn).'],
    nota: 'Correção: o título e o texto foram ajustados para deixar claro que o experimento usa um análogo óptico em fibra, e não um buraco negro real. Também retiramos uma menção a uma empresa sem relação com o estudo e incluímos links para o artigo científico.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Imagem solar da NASA (assets.science.nasa.gov, psd/solar/2023), sem relação com o experimento.',
      proposta: 'Usar figura do artigo ou do comunicado da Universidade de Paderborn, se os termos permitirem, ou uma ilustração identificada como tal.',
      licenca: 'Figuras de artigos da Nature têm direitos reservados; comunicados universitários têm termos próprios. NÃO VERIFICADA.',
      larguraMinima: 1200,
      alt: 'Esquema de pulsos de laser em fibra óptica usados como análogo de horizonte de eventos',
      legenda: 'O experimento usa luz em fibra óptica para imitar um horizonte de eventos.',
      credito: 'A definir conforme a origem aprovada',
      observacao: 'Se for usada ilustração gerada por IA, identificar como "Imagem ilustrativa gerada por IA".',
    },
    linksInternos: [
      { slug: 'fisicos-medem-tempo-negativo-fotons-nuvem-atomica', ancora: 'o experimento sobre "tempo negativo" com fótons' },
      { slug: 'estrela-s301-rotacao-buraco-negro-sagitario-a', ancora: 'a estrela S301 e a rotação de Sagitário A*' },
      { slug: 'detector-lz-evento-raro-materia-escura', ancora: 'o evento raro registrado pelo detector LZ' },
    ],
  },
  {
    slug: 'brasil-polo-mundial-data-centers-ia-investimentos-energia',
    recomendacao: 'reescrever',
    justificativa: 'A matéria mistura um projeto confirmado (Pecém, Ceará) com vários números sem fonte e diverge de outra matéria do site na posição do Brasil em rankings. A proposta mantém o que tem fonte e trata o restante como contexto sem números.',
    diagnostico: [
      'Título com "Que Poucos Comentam" e "Polo Mundial" (sensacionalista).',
      'Números sem fonte: 12ª posição no ranking, US$ 33 bi até 2030, US$ 3 tri da Moody\'s, 2,8 milhões formados no ConectAI, 20 mil empregos, projetos RT-One e Ascenty.',
      'Divergência interna: outro artigo do site cita o Brasil em 10º lugar.',
      'Três imagens no corpo com crédito "Unsplash / CC0" (licença incorreta).',
    ],
    title: 'Data centers de IA no Brasil: o projeto do Pecém, a energia e as dúvidas',
    seoTitle: 'Data centers de IA no Brasil: Pecém, energia e dúvidas',
    excerpt: 'O complexo de data centers planejado no Pecém, no Ceará, com o TikTok como cliente, é o maior projeto do tipo anunciado no país. Veja o que está confirmado, por que o Brasil atrai esses investimentos e quais são as dúvidas sobre energia e água.',
    metaDescription: 'O projeto de data center no Pecém (CE), com o TikTok como cliente, simboliza a corrida por infraestrutura de IA no Brasil. Veja fatos, fontes e riscos.',
    tags: ['data centers', 'inteligência artificial', 'Ceará', 'energia renovável', 'infraestrutura'],
    content: `<p>Modelos de inteligência artificial dependem de grandes centros de processamento de dados, que consomem muita energia. O Brasil passou a disputar esses investimentos, e o caso mais visível é um projeto no Complexo do Pecém, no Ceará.</p>
<h2>O projeto do Pecém</h2>
<p>A Omnia, plataforma ligada à gestora Patria, desenvolve no Pecém um complexo de data centers estimado em cerca de R$ 50 bilhões, com o TikTok, da ByteDance, como cliente, segundo a ${a('https://finance.yahoo.com/news/patria-backed-omnia-joins-9-001053754.html', 'Reuters, via Yahoo Finance')}. Em maio de 2026, a Omnia e a Casa dos Ventos assinaram um acordo de fornecimento de energia de US$ 2 bilhões para o projeto, de acordo com a ${a('https://forbes.com.br/forbes-money/2026/05/omnia-e-casa-dos-ventos-assinam-acordo-de-energia-de-us-2-bi-para-data-center-do-tiktok/', 'Forbes Brasil')}. A Omnia também comprou a participação da Casa dos Ventos no empreendimento, informou a ${a('https://www.datacenterdynamics.com/br/not%C3%ADcias/omnia-compra-a-parte-da-casa-dos-ventos-no-data-center-do-tiktok-no-cear%C3%A1/', 'DCD')}.</p>
<h2>Por que o Brasil</h2>
<p>Empresas do setor costumam citar a matriz elétrica com grande participação de fontes renováveis, a disponibilidade de terrenos, o tamanho do mercado consumidor e a conexão por cabos submarinos, especialmente no Nordeste. Esses fatores ajudam a explicar o interesse, mas não garantem que os projetos anunciados sejam concluídos no prazo.</p>
<h2>As dúvidas</h2>
<p>Data centers funcionam o tempo todo e, dependendo do sistema de resfriamento, também consomem água. Especialistas em energia defendem que a expansão venha acompanhada de investimento em geração e transmissão, para não pressionar a rede em períodos de seca ou de menor produção solar e eólica. A carga tributária sobre equipamentos importados é outro ponto em debate no setor.</p>
<h2>O que observar</h2>
<p>A versão anterior deste texto trazia rankings e projeções de investimento sem indicar a fonte, e por isso eles foram retirados. Para acompanhar o tema, vale observar o andamento das obras, os contratos de energia firmados e as regras de incentivo ao setor discutidas pelo governo federal.</p>`,
    fontes: [
      { url: 'https://finance.yahoo.com/news/patria-backed-omnia-joins-9-001053754.html', tipo: 'agência (Reuters)', confirma: 'Projeto de cerca de R$ 50 bi no Pecém com o TikTok como cliente.' },
      { url: 'https://forbes.com.br/forbes-money/2026/05/omnia-e-casa-dos-ventos-assinam-acordo-de-energia-de-us-2-bi-para-data-center-do-tiktok/', tipo: 'imprensa', confirma: 'Acordo de energia de US$ 2 bi em maio de 2026.' },
      { url: 'https://www.datacenterdynamics.com/br/not%C3%ADcias/omnia-compra-a-parte-da-casa-dos-ventos-no-data-center-do-tiktok-no-cear%C3%A1/', tipo: 'imprensa especializada', confirma: 'Compra da participação da Casa dos Ventos pela Omnia.' },
    ],
    evidencias: [
      'Projeto do Pecém, valor, cliente e acordo de energia confirmados (Reuters, Forbes Brasil, DCD).',
      'Retirados por falta de fonte: 12ª posição em ranking, US$ 33 bi até 2030, US$ 3 tri (Moody\'s), 20 mil empregos, obra iniciada em janeiro, projetos RT-One (Maringá/Uberlândia) e Ascenty (US$ 1 bi, SPO05), dados da Microsoft (R$ 14,7 bi, data halls, ConectAI) e declarações atribuídas ao ministro da Fazenda sobre o Redata.',
      'Título sem "Polo Mundial" e "Que Poucos Comentam".',
      'Imagens do corpo com crédito "Unsplash / CC0" retiradas (licença Unsplash não é CC0).',
    ],
    naoVerificadas: [
      'Posição do Brasil em rankings globais de data centers (divergência entre matérias do site; sem fonte).',
      'Situação do regime Redata (o texto menciona apenas que a tributação está em debate).',
    ],
    nota: 'Correção: retiramos rankings, projeções de investimento e números de empregos que não tinham fonte, mantivemos as informações confirmadas sobre o projeto do Pecém, com links, e corrigimos créditos de imagens que indicavam licença CC0 para fotos do Unsplash.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1558494949-ef010cbdcc31) com w=800, repetida no corpo com crédito "Unsplash / CC0".',
      proposta: 'Manter a foto, servida do original com largura de 1200 px ou mais, e creditar o fotógrafo, ou usar foto do projeto cedida pela empresa.',
      licenca: LICENCA.unsplash,
      larguraMinima: 1200,
      alt: 'Corredor de racks de servidores em um data center',
      legenda: 'Data centers concentram servidores que processam serviços de nuvem e de inteligência artificial.',
      credito: 'Foto: [nome do fotógrafo]/Unsplash (conferir na página da foto)',
      observacao: 'A largura atual solicitada é 800 px.',
    },
    linksInternos: [
      { slug: 'ia-data-center', ancora: 'o consumo de energia dos data centers de IA' },
      { slug: 'brasil-libera-140-bilhoes-reindustrializacao-nib-ia', ancora: 'o reforço de R$ 140 bilhões para a Nova Indústria Brasil' },
      { slug: 'nvidia-parceria-wall-street-500-bilhoes-ia', ancora: 'o financiamento de infraestrutura de IA proposto pela Nvidia' },
    ],
  },
  {
    slug: 'onu-dialogo-global-governanca-ia-genebra-brasil',
    recomendacao: 'corrigir',
    justificativa: 'O evento é real e está bem documentado, mas o título promete uma participação brasileira que o texto não comprova com fonte, e várias falas e nomes não foram conferidos. A proposta mantém o que a UIT e a ONU confirmam.',
    diagnostico: [
      'Título "E o Brasil Tem Lugar à Mesa" sem fonte para a participação brasileira descrita.',
      'Datas e local do encontro não informados.',
      'Falas e cargos atribuídos (Maria Ressa, Yoshua Bengio, Annalena Baerbock, Khaled El-Enany) e participantes brasileiros nomeados sem fonte conferida.',
      'Créditos "Postimages" em duas fotos (hospedagem não é autor).',
    ],
    title: 'ONU realiza em Genebra o primeiro Diálogo Global sobre Governança da IA',
    seoTitle: 'ONU realiza em Genebra o 1º Diálogo Global sobre Governança da IA',
    excerpt: 'A primeira edição do Diálogo Global sobre Governança da Inteligência Artificial reuniu delegações de 163 países em Genebra, em 6 e 7 de julho de 2026. Veja o que é o fórum, o que ele pode e não pode fazer e o que foi apresentado.',
    metaDescription: 'Em 6 e 7 de julho de 2026, a ONU reuniu 163 países em Genebra no 1º Diálogo Global sobre Governança da IA. Entenda o fórum e seus limites.',
    tags: ['ONU', 'governança da IA', 'Genebra', 'UIT', 'regulação'],
    content: `<p>A primeira edição do Diálogo Global sobre Governança da Inteligência Artificial ocorreu em 6 e 7 de julho de 2026, no Palexpo, em Genebra, com delegações de 163 países, segundo a ${a('https://www.itu.int/en/mediacentre/Pages/PR-2026-07-06-Global-Dialogue.aspx', 'União Internacional de Telecomunicações (UIT)')}. A programação está na ${a('https://indico.un.org/event/1023375/overview', 'página oficial do evento')}.</p>
<h2>O que é o Diálogo Global</h2>
<p>O fórum foi criado pela Assembleia Geral da ONU para que todos os Estados-membros discutam, com igualdade de participação, como governar a inteligência artificial. As ${a('https://www.un.org/global-dialogue-ai-governance/en/faq', 'perguntas frequentes da ONU')} explicam o mandato. Na mesma estrutura, um Painel Científico Internacional Independente sobre IA tem a função de oferecer avaliações técnicas aos governos; em Genebra, o painel apresentou um relatório preliminar.</p>
<h2>O que foi discutido</h2>
<p>Os temas incluíram segurança e riscos dos sistemas de IA, desinformação, acesso desigual à tecnologia e diversidade cultural e linguística. A secretária-geral da UIT, Doreen Bogdan-Martin, lembrou que cerca de 2,2 bilhões de pessoas ainda não usam a internet, o que mostra que, para boa parte do mundo, o debate sobre IA ainda esbarra na conectividade básica.</p>
<h2>O que o fórum pode fazer</h2>
<p>O Diálogo Global não aprova leis nem tratados vinculantes. É um espaço de negociação e de construção de consensos. Seu peso depende de os governos levarem as conclusões para suas legislações e para acordos futuros.</p>
<h2>E o Brasil</h2>
<p>O Brasil participa do processo como Estado-membro da ONU. A versão anterior deste texto citava nomes de representantes brasileiros e atividades específicas que não puderam ser confirmados em fonte oficial; essas menções foram retiradas até a confirmação.</p>`,
    fontes: [
      { url: 'https://www.itu.int/en/mediacentre/Pages/PR-2026-07-06-Global-Dialogue.aspx', tipo: 'primária (UIT)', confirma: 'Datas, local, 163 países, relatório preliminar do painel, 2,2 bilhões sem internet.' },
      { url: 'https://indico.un.org/event/1023375/overview', tipo: 'primária (ONU)', confirma: 'Programação oficial do evento.' },
      { url: 'https://www.un.org/global-dialogue-ai-governance/en/faq', tipo: 'primária (ONU)', confirma: 'Mandato do Diálogo Global e do painel científico.' },
    ],
    evidencias: [
      'Datas (6 e 7/07/2026), local (Palexpo) e 163 delegações confirmados pela UIT.',
      'Fala de Doreen Bogdan-Martin sobre 2,2 bilhões sem internet confirmada pela UIT.',
      'Retirados por falta de fonte conferida: falas de Maria Ressa e Yoshua Bengio, composição do painel (40 especialistas de 37 países), fala de Annalena Baerbock, fala de Khaled El-Enany e participantes brasileiros nomeados.',
      'Título sem a promessa de protagonismo brasileiro.',
    ],
    naoVerificadas: [
      'Representantes brasileiros no encontro e suas atividades (retirados até confirmação em fonte oficial).',
      'Composição e copresidência do Painel Científico Internacional Independente.',
    ],
    nota: 'Correção: incluímos as datas, o local e o número de países do encontro, com links para a UIT e a ONU. Retiramos falas e nomes de participantes, inclusive brasileiros, que não puderam ser confirmados em fonte oficial, e ajustamos o título.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto da sede da ONU em Genebra re-hospedada no Postimages, com crédito "Postimages"; segunda foto do Palais des Nations no corpo, também do Postimages.',
      proposta: 'Usar foto oficial do evento publicada pela UIT ou pela ONU (com crédito do fotógrafo) ou foto com licença livre identificada.',
      licenca: LICENCA.postimg,
      larguraMinima: 1200,
      alt: 'Plenária do Diálogo Global sobre Governança da IA em Genebra',
      legenda: 'A primeira edição do Diálogo Global reuniu delegações de 163 países em julho de 2026.',
      credito: 'A definir conforme a origem (ex.: UIT/Nome do fotógrafo)',
    },
    linksInternos: [
      { slug: 'china-cria-waico-brasil-membro-fundador-geopolitica-ia', ancora: 'a criação da WAICO, com o Brasil entre os fundadores' },
      { slug: 'brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21', ancora: 'o marco legal da IA no Brasil' },
      { slug: 'usa-china-ia', ancora: 'a disputa entre EUA e China pela IA' },
    ],
  },
];
