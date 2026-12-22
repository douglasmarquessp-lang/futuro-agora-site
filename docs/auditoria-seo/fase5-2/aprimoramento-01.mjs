// Fase 5.2 — Lote 01 (artigos 1 a 10): aprimoramento editorial sobre o texto da Fase 5.1.
import { a, editar, h2, interno, p, ul } from './html.mjs';

const F = (url, tipo, confirma) => ({ url, tipo, confirma });

export const aprimoramento = {
  'bmw-m4-alto-desempenho': {
    content: editar(
      ['Apenas a versão Track passa de R$ 1 milhão.</p>',
        'Apenas a versão Track passa de R$ 1 milhão.</p>' + p('As fontes divergem sobre o prazo de chegada: o comunicado oficial fala em primeiro semestre, enquanto a ',
          a('https://www.vrum.com.br/mercado/2026/05/7419819-novo-bmw-m4-competition-esta-em-pre-venda-no-brasil-veja-precos.html', 'Vrum'),
          ' indicou o segundo semestre de 2026. Até 22 de dezembro de 2026 não localizamos confirmação pública da BMW sobre as primeiras entregas a clientes no Brasil; quem tiver interesse deve confirmar o prazo diretamente na concessionária.')],
      ['<p>Nas fontes consultadas não há anúncio de venda do ID. Polo GTI no Brasil. O modelo deve ser lido, por enquanto, como referência do que a marca prepara para a Europa.</p>',
        p('Em outubro de 2026 a Volkswagen abriu as encomendas na Alemanha, com preço a partir de 39.995 euros, segundo a ',
          a('https://electrek.co/2026/10/07/volkswagen-opens-orders-first-electric-gti-hot-hatch-at-45000/', 'Electrek'),
          '. Não há anúncio de venda do ID. Polo GTI no Brasil. O modelo deve ser lido, por enquanto, como referência do que a marca prepara para a Europa.')
        + h2('Combustão e bateria: o que muda na prática')
        + p('Os números ajudam a separar os dois produtos. O M4 tem mais que o dobro da potência do ID. Polo GTI (510 cv contra 226 cv) e pertence a outra faixa de preço: um é um cupê de luxo importado; o outro, um hatch compacto. A comparação, portanto, não é entre concorrentes diretos, mas entre duas maneiras de vender desempenho: potência máxima com motor a combustão, ou aceleração rápida e custo de uso menor com motor elétrico.')
        + p('Carros elétricos entregam o torque máximo desde a partida, o que explica acelerações fortes mesmo com potência moderada. Em compensação, a bateria acrescenta peso e o desempenho em uso intenso de pista depende do controle de temperatura do conjunto, ponto que a própria Volkswagen explora com o conceito Clubsport.')],
      ['+fim', p('Para outro exemplo de esportivo derivado da BMW, veja a reportagem sobre o ', interno('o-esportivo-alemao', 'Bovensiepen 05 GT, perua de 800 cv baseada no M5 Touring'), '.')],
    ),
    fontesNovas: [F('https://electrek.co/2026/10/07/volkswagen-opens-orders-first-electric-gti-hot-hatch-at-45000/', 'imprensa especializada', 'Abertura das encomendas do ID. Polo GTI na Alemanha em outubro de 2026, a partir de 39.995 euros.')],
    evidenciasNovas: ['Encomendas do ID. Polo GTI abertas na Alemanha em outubro de 2026 (Electrek).', 'Busca em 22/12/2026 não localizou anúncio de entregas do M4 Competition a clientes no Brasil.'],
    nota: 'Correção: a versão anterior informava que o BMW M4 custava mais de R$ 1 milhão e tinha 530 cv. O M4 Competition tem 510 cv e preço de pré-venda de R$ 908.950; apenas a versão Track, de R$ 1.015.950, ultrapassa R$ 1 milhão. Também retiramos a menção a câmbio de dupla embreagem e completamos o texto, que estava interrompido. Atualização: incluímos a abertura das encomendas do ID. Polo GTI na Alemanha e a divergência sobre o prazo de chegada do M4.',
    rechecagem: [
      ['Prazo de chegada do M4 Competition ao Brasil', 'Divergência mantida (comunicado: 1º semestre; Vrum: 2º semestre). Nenhuma confirmação pública de entregas localizada; registrado no texto.'],
      ['Data provável de publicação do artigo', 'Não gravada, conforme decisão do responsável editorial; a data continua desconhecida.'],
      ['Venda do ID. Polo GTI', 'Previsão confirmada na Europa: encomendas abertas na Alemanha em outubro de 2026. Sem anúncio para o Brasil.'],
    ],
    resumo: ['Atualizado com as encomendas do ID. Polo GTI na Alemanha (outubro de 2026).', 'Explicita a divergência sobre o prazo de chegada do M4 e a ausência de confirmação de entregas.', 'Nova seção explica a diferença prática entre desempenho a combustão e elétrico, recuperando a proposta do original de comparar os dois caminhos.', 'Link interno para o Bovensiepen 05 GT.'],
  },

  '5-funcoes-samsung': {
    content: editar(
      ['+depois', 'se não encontrar um item, use a busca dentro de Configurações.</p>',
        p('A One UI é a interface que a Samsung instala sobre o Android nos seus celulares e tablets. Cada versão da One UI corresponde a uma versão do Android, e é ela que define onde ficam os menus e quais recursos aparecem. Por isso, dois aparelhos Galaxy com idades diferentes podem mostrar opções diferentes no mesmo menu.')],
      ['+fim', p('Recursos como o Bloqueador automático e a Pasta Segura reduzem o estrago caso o aparelho seja invadido ou roubado, mas não substituem outras proteções. Veja também as ', interno('android-12-novas-armas-golpes-roubo-celular-pix', 'proteções do Android contra roubo de celular e golpes com Pix'), '.')],
    ),
    nota: 'Atualização: este artigo foi reescrito para incluir apenas funções descritas na documentação oficial da Samsung, com as versões da One UI em que cada uma está disponível. Retiramos a menção a um aplicativo "Ferramentas Samsung", cuja existência não foi confirmada.',
    rechecagem: [['Aplicativo "Ferramentas Samsung" citado no original', 'Continua sem confirmação em páginas oficiais da Samsung; mantido fora do texto.']],
    resumo: ['Explica o que é a One UI e por que os menus variam entre aparelhos.', 'Link interno para a reportagem sobre proteções do Android contra roubo e golpes.', 'Mantida a estrutura de guia prático, que corresponde à intenção de busca original.'],
  },

  'o-esportivo-alemao': {
    content: editar(
      ['e produção estimada em cerca de 100 unidades por ano. Não há anúncio de venda oficial no Brasil.</p>',
        'segundo a ' + a('https://www.autoscout24.de/informieren/news/bovensiepen-05-gt-2026/', 'AutoScout24') + ' e a ' + a('https://www.auto-motor-und-sport.de/neuheiten/bovensiepen-05-gt-bmw-m5-touring-alternative-aus-buchloe/', 'Auto Motor und Sport') + '. Cada unidade é montada à mão em Buchloe. As reportagens divergem sobre o volume anual de produção, por isso não o informamos aqui. Até 22 de dezembro de 2026 não localizamos notícia sobre a entrega das primeiras unidades a clientes. Não há anúncio de venda oficial no Brasil.</p>'],
      ['+antes', '<h2>Motor e desempenho</h2>',
        p('Para o leitor brasileiro, a Alpina pode ser pouco conhecida: por décadas, a empresa de Buchloe transformou modelos BMW em versões mais potentes e luxuosas, vendidas como fabricante própria na Alemanha. A Bovensiepen mantém essa receita com outra marca, e o Bovensiepen Zagato, seu primeiro modelo, partiu do mesmo BMW M4 descrito na reportagem sobre a ', interno('bmw-m4-alto-desempenho', 'chegada do M4 Competition ao Brasil'), '.')],
    ),
    nota: 'Correção: a versão anterior afirmava que a Bovensiepen foi fundada por Burkard Bovensiepen. Ele fundou a Alpina; a Bovensiepen é dirigida por seus filhos, Andreas e Florian Bovensiepen. O texto também foi ampliado com dados técnicos e de preço. Retiramos a estimativa de produção anual, sobre a qual as fontes divergem.',
    rechecagem: [
      ['Produção anual do 05 GT', 'Fontes divergem (cerca de 100 e até 200 unidades por ano). Número retirado do texto.'],
      ['Primeiras entregas no 4º trimestre de 2026', 'Previsão mantida; nenhuma entrega a cliente noticiada até 22/12/2026.'],
    ],
    resumo: ['Retira o volume anual de produção, sobre o qual as fontes divergem, e atualiza a situação das entregas.', 'Contextualiza a Alpina para o leitor brasileiro.', 'Link interno para a reportagem do BMW M4.'],
  },

  'doj-defende-turbinas-a-gas': {
    content: editar(
      ['A juíza rejeitou o argumento e permitiu que a ação prossiga (',
        'A juíza rejeitou o argumento e permitiu que a ação prossiga (' + a('https://mississippitoday.org/2026/11/02/federal-judge-southaven-data-center-gas-turbines-must-have-air-permits/', 'Mississippi Today') + ', '],
      ['+antes', '<h2>O que ainda não foi decidido</h2>',
        p('Segundo o ', a('https://mississippitoday.org/2026/11/02/federal-judge-southaven-data-center-gas-turbines-must-have-air-permits/', 'Mississippi Today'),
          ', a decisão de 30 de outubro tratou de três pontos: as turbinas, para os fins desse pedido, não estão isentas de licença como fontes móveis; a NAACP tem legitimidade para processar; e não procede o argumento da empresa de que ações movidas por cidadãos com base na Lei do Ar Limpo seriam inconstitucionais. Parte da cobertura mais recente se refere à empresa como SpaceXAI (',
          a('https://www.wlox.com/2026/10/20/judge-allows-lawsuit-against-spacexai-continue/', 'WLOX'), ').')],
      ['Segundo a Earthjustice, a Corte ainda não havia decidido o pedido de liminar da NAACP para impedir o funcionamento das turbinas sem licença.',
        'O pedido de liminar da NAACP para interromper o funcionamento das turbinas sem licença foi apresentado em maio de 2026 e, segundo a Earthjustice, ainda não havia sido decidido; até 22 de dezembro de 2026 não localizamos decisão sobre ele.'],
      ['+fim', p('O consumo de energia que leva empresas a montar usinas próprias é tema da reportagem sobre ', interno('ia-data-center', 'data centers de IA e energia'), '; no Brasil, o debate aparece nos ', interno('brasil-polo-mundial-data-centers-ia-investimentos-energia', 'planos de atrair data centers'), '.')],
    ),
    fontesNovas: [
      F('https://mississippitoday.org/2026/11/02/federal-judge-southaven-data-center-gas-turbines-must-have-air-permits/', 'imprensa', 'Fundamentos da decisão de 30/10/2026: turbinas não isentas como fontes móveis, legitimidade da NAACP e rejeição da tese de inconstitucionalidade.'),
      F('https://www.wlox.com/2026/10/20/judge-allows-lawsuit-against-spacexai-continue/', 'imprensa', 'Uso do nome SpaceXAI na cobertura do caso.'),
    ],
    evidenciasNovas: ['Mississippi Today (02/11/2026) detalha os fundamentos da decisão de 30 de outubro.', 'Nenhuma decisão sobre a liminar localizada até 22/12/2026.'],
    nota: 'Atualização: o texto foi atualizado com as decisões de outubro de 2026, que mantiveram a ação contra a xAI, e com os fundamentos da decisão sobre o pedido da empresa. Correção: a versão anterior situava o caso em Memphis (Tennessee) e mencionava "mais de 30 turbinas". A ação trata do data center Colossus 2, abastecido por turbinas em Southaven (Mississippi), e cita 27 turbinas. Também retiramos afirmações sem fonte sobre a EPA e publicações de Elon Musk.',
    rechecagem: [
      ['Pedido de liminar da NAACP', 'Ainda sem decisão localizada em 22/12/2026.'],
      ['Número de turbinas', 'Mantido o número citado na ação (27); outras contagens variam conforme a data e o local.'],
    ],
    resumo: ['Inclui os três fundamentos da decisão de 30 de outubro (Mississippi Today, 2/11/2026).', 'Atualiza a situação do pedido de liminar.', 'Links internos para reportagens sobre energia de data centers.'],
  },

  'strictlyvc-los-angeles': {
    content: editar(
      ['<h2>Os temas da edição</h2>',
        h2('Os temas da edição') + p('Dois termos ajudam a entender a pauta. <em>Defense tech</em> é o nome dado às startups que vendem tecnologia para forças armadas e órgãos de segurança, como drones, sensores e sistemas de comunicação. <em>IA física</em> designa sistemas de inteligência artificial que controlam máquinas no mundo real, como robôs e veículos, em vez de apenas produzir texto ou imagens.')],
      ['+fim', p('O peso de contratos militares e espaciais nesse mercado aparece também na reportagem sobre o ', interno('spacex-contrato-bilionario-forca-espacial-eua', 'contrato da SpaceX com a Força Espacial dos EUA'), '.')],
    ),
    nota: 'Correção: a versão anterior informava que o StrictlyVC Los Angeles ocorreria em 18 de junho de 2025. O evento foi realizado em 18 de junho de 2026, em El Segundo (Califórnia). Também retiramos a descrição de "maior evento de tecnologia da Costa Oeste", que não tem fonte.',
    rechecagem: [['Lista completa de palestrantes', 'Continua sem fonte oficial completa; o texto cita apenas Ethan Thornton, confirmado pela TechCrunch.']],
    resumo: ['Explica os termos defense tech e IA física.', 'Link interno para a reportagem sobre o contrato da SpaceX com a Força Espacial.', 'Mantido curto: é a cobertura de um evento já realizado, sem novos fatos verificáveis.'],
  },

  'canada-proibir-empresas-usar-dados': {
    content: editar(
      ['<h2>Não é uma proibição total</h2>',
        h2('Preço dinâmico não é o mesmo que preço personalizado') + p('A diferença é importante. No preço dinâmico, o valor muda conforme a demanda e vale para todos ao mesmo tempo, como a tarifa de um aplicativo de transporte em horário de pico. No preço personalizado, duas pessoas podem ver valores diferentes pelo mesmo produto no mesmo momento, porque o sistema estima quanto cada uma está disposta a pagar. É esse segundo caso que preocupa reguladores, porque o consumidor normalmente não sabe que está vendo um preço diferente.')
        + h2('Não é uma proibição total')],
      ['apontam que os limites concretos dependerão de orientações do órgão regulador.</p>',
        'apontam que os limites concretos dependerão de orientações do órgão regulador.</p>' + p('A expressão "precificação por vigilância" não aparece de forma explícita no texto do projeto; o ministro Evan Solomon indicou que o tema será tratado em orientações do regulador, segundo o ',
          a('https://thenextweb.com/news/canada-surveillance-pricing-privacy-bill-carney-pipeda-replacement', 'The Next Web'), '. A mesma reportagem cita pesquisa do instituto Abacus Data em que 52% dos canadenses entrevistados apoiam proibir a prática.')],
      ['A fiscalização da privacidade no setor privado passa a um órgão regulador novo, segundo análise do escritório',
        'A fiscalização passa a uma nova Comissão de Segurança Digital e Proteção de Dados, com um Comissário de Privacidade e Dados do Consumidor, segundo a ' + a('https://iapp.org/news/a/canada-s-bill-c-36-introduces-privacy-reforms-enforcement-changes', 'IAPP') + ' e análise do escritório'],
      ['O projeto ainda precisa ser aprovado pela Câmara dos Comuns e pelo Senado canadense, e pode mudar durante a tramitação.',
        'O projeto ainda precisa ser aprovado pela Câmara dos Comuns e pelo Senado canadense, e pode mudar durante a tramitação. Em 22 de dezembro de 2026, a página oficial do projeto o mostrava em segunda leitura na Câmara dos Comuns.'],
      ['+fim', p('O uso de dados pessoais por empresas de tecnologia também aparece na reportagem sobre o ', interno('openai-private-safety-processing-zero-data-retention', 'processamento de dados sem retenção anunciado pela OpenAI'), '.')],
    ),
    fontesNovas: [
      F('https://thenextweb.com/news/canada-surveillance-pricing-privacy-bill-carney-pipeda-replacement', 'imprensa especializada', 'Termo não explícito no projeto; orientação futura do regulador; pesquisa Abacus (52%).'),
      F('https://iapp.org/news/a/canada-s-bill-c-36-introduces-privacy-reforms-enforcement-changes', 'imprensa especializada', 'Nova comissão e comissário responsáveis pela fiscalização.'),
    ],
    evidenciasNovas: ['LEGISinfo: C-36 em segunda leitura, sem nova etapa até 22/12/2026.', 'IAPP e The Next Web detalham a estrutura de fiscalização e o tratamento da precificação por vigilância.'],
    nota: 'Correção: a versão anterior informava que o projeto se chamava "Protecting Privacy and Correcting Harms Act" e que proibiria o uso de dados para cobrar preços diferentes. O nome correto é Protecting Privacy and Consumer Data Act, e o texto não prevê uma proibição total: os limites dependerão de regulamentação. Atualização: incluímos a situação da tramitação em dezembro de 2026 e o órgão responsável pela fiscalização.',
    rechecagem: [['Tramitação do C-36', 'Segunda leitura na Câmara dos Comuns, sem nova etapa registrada até 22/12/2026.'], ['Proibição da precificação personalizada', 'Não confirmada: o termo não está explícito no texto; dependerá de orientação do regulador.']],
    resumo: ['Recupera do original a distinção entre preço dinâmico e personalizado, útil ao leitor.', 'Atualiza a tramitação e a estrutura de fiscalização.', 'Inclui pesquisa de opinião citada pela imprensa.', 'Link interno para reportagem sobre privacidade de dados.'],
  },

  'anthropic-lanca-programa': {
    content: editar(
      ['A primeira turma, de cerca de 100 participantes, começa em outubro de 2026; as inscrições foram até 17 de julho. Novas turmas estão previstas para 2027, com datas que variam entre as páginas oficiais do programa.',
        'Segundo a página oficial para candidatos, a primeira turma, de cerca de 100 participantes, começou em 19 de outubro de 2026; a segunda, de 200, começa em 8 de março de 2027; e a terceira, de 700, em agosto de 2027, com inscrições até 28 de fevereiro de 2027. Parte da imprensa chegou a informar janeiro de 2027 para a segunda turma, mas as páginas oficiais indicam março.'],
      ['Os requisitos de elegibilidade estão na <a href="https://www.anthropic.com/claude-corps/fellow" rel="noopener noreferrer">página oficial</a>.',
        'Podem se candidatar pessoas com mais de 18 anos e menos de dois anos de experiência profissional em tempo integral, independentemente da formação, segundo o <a href="https://www.anthropic.com/news/claude-corps" rel="noopener noreferrer">anúncio da Anthropic</a>; os demais requisitos estão na <a href="https://www.anthropic.com/claude-corps/fellow" rel="noopener noreferrer">página oficial</a>.'],
      ['+fim', p('O efeito da IA sobre vagas de entrada também é tema das reportagens sobre ', interno('ia-elimina-empregos', 'demissões no setor de tecnologia em 2026'), ' e sobre os ', interno('oracle-demite-funcionarios-por-ia', 'cortes da Oracle'), '.')],
    ),
    evidenciasNovas: ['Páginas oficiais (anthropic.com/claude-corps/fellow e /news/claude-corps) consultadas em busca de 22/12/2026: turmas de 19/10/2026, 8/03/2027 e agosto de 2027; prazo de 28/02/2027.'],
    nota: 'Correção: a versão anterior informava que o programa foi lançado em 13 de junho de 2026; o anúncio foi em 11 de junho. Também retiramos afirmações sem fonte sobre a receita da Anthropic, a abertura de escritório em São Paulo e números de um programa brasileiro de capacitação. Atualização: incluímos as datas das turmas e os requisitos informados nas páginas oficiais.',
    rechecagem: [
      ['Datas das turmas de 2027', 'Resolvida: páginas oficiais indicam 8 de março e agosto de 2027; a menção a janeiro vem de imprensa secundária.'],
      ['Início da primeira turma', 'Confirmado: 19 de outubro de 2026, segundo a página oficial.'],
      ['Escritório da Anthropic em São Paulo', 'Continua fora do texto: não foi verificado nesta revisão.'],
    ],
    resumo: ['Resolve a pendência sobre as datas das turmas com as páginas oficiais.', 'Inclui os requisitos de elegibilidade verificáveis do original.', 'Links internos para reportagens sobre emprego e IA.'],
  },

  'ia-data-center': {
    content: editar(
      ['<li><strong>Meta:</strong>',
        '<li><strong>Microsoft:</strong> em setembro de 2024, assinou contrato de 20 anos para comprar toda a energia do reator 1 de Three Mile Island, na Pensilvânia, de 837 MW, que a Constellation pretende religar com o nome de Crane Clean Energy Center. A previsão inicial era 2028; em 2025 a empresa passou a falar em 2027 (' + a('https://www.utilitydive.com/news/constellation-three-mile-island-nuclear-power-plant-microsoft-data-center-ppa/727652/', 'Utility Dive') + ', ' + a('https://wnn.world-nuclear.org/articles/crane-clean-energy-centre-on-line-for-ahead-of-schedule-restart', 'World Nuclear News') + '). Não localizamos confirmação de que o reator já tenha voltado a operar.</li><li><strong>Meta:</strong>'],
      ['Os pedidos de conexão à rede, porém, ainda passam por análise, e os números divulgados por órgãos do setor variam conforme a data e o critério. Por isso, esta reportagem não cita um total único de demanda prevista.',
        'Os pedidos de conexão à rede, porém, ainda passam por análise. Em julho de 2026, o Operador Nacional do Sistema Elétrico (ONS) informou 22 pedidos de acesso à rede básica com contratos assinados, 18 deles já autorizados, segundo o ' + a('https://canalsolar.com.br/brasil-pedidos-data-centers-ons/', 'Canal Solar') + '; levantamento da ' + a('https://eixos.com.br/energia-eletrica/brasil-registra-52-pedidos-de-conexao-de-data-centers-a-rede-eletrica-ate-junho/', 'eixos') + ' contou 52 pedidos de conexão até junho. Como os números misturam pedidos em análise, aprovados e contratados, esta reportagem não soma uma demanda total prevista. O tema é detalhado na reportagem sobre o ' + interno('brasil-polo-mundial-data-centers-ia-investimentos-energia', 'Brasil como polo de data centers') + '.'],
      ['+fim', p('Quando a rede não dá conta, empresas recorrem a geração própria, como mostra o caso das ', interno('doj-defende-turbinas-a-gas', 'turbinas a gás da xAI no Mississippi'), '.')],
    ),
    fontesNovas: [
      F('https://www.utilitydive.com/news/constellation-three-mile-island-nuclear-power-plant-microsoft-data-center-ppa/727652/', 'imprensa especializada', 'Contrato de 20 anos entre Microsoft e Constellation para o reator de 837 MW.'),
      F('https://wnn.world-nuclear.org/articles/crane-clean-energy-centre-on-line-for-ahead-of-schedule-restart', 'imprensa especializada', 'Antecipação da religação para 2027.'),
      F('https://canalsolar.com.br/brasil-pedidos-data-centers-ons/', 'imprensa especializada', 'ONS: 22 pedidos com contrato assinado, 18 autorizados (julho de 2026).'),
      F('https://eixos.com.br/energia-eletrica/brasil-registra-52-pedidos-de-conexao-de-data-centers-a-rede-eletrica-ate-junho/', 'imprensa especializada', '52 pedidos de conexão de data centers até junho de 2026.'),
    ],
    evidenciasNovas: ['Recuperado do original, com fonte, o contrato da Microsoft com a Constellation (Three Mile Island).', 'Números do ONS e da eixos substituem os dados sem fonte da ABDC citados no original.'],
    nota: 'Correção: a versão anterior afirmava que o consumo de energia dos data centers passaria de 1.000 TWh até o fim de 2026. A projeção da Agência Internacional de Energia é de cerca de 945 TWh em 2030. Também retiramos dados sem fonte verificável, como a comparação entre um rack de servidores e 750 casas. Atualização: incluímos o contrato nuclear da Microsoft e dados do ONS sobre pedidos de conexão de data centers no Brasil.',
    rechecagem: [
      ['Religação de Three Mile Island', 'Prevista para 2027; nenhuma confirmação de operação localizada.'],
      ['Demanda de data centers no Brasil', 'Números variam conforme o critério; o texto cita os dados do ONS (julho de 2026) e da eixos, sem somar totais.'],
      ['Dados da ABDC do original (US$ 20 bilhões, 2.800 MW)', 'Não verificados; continuam fora do texto.'],
    ],
    resumo: ['Recupera do original, agora com fonte, o caso de Three Mile Island.', 'Substitui a ausência de números brasileiros por dados do ONS e da imprensa setorial, com ressalvas.', 'Links internos para reportagens relacionadas.'],
  },

  'trump-assina-decreto-ia': {
    content: editar(
      ['<h2>Diferença em relação a 2023</h2>',
        h2('Quem faz os testes') + p('A estrutura de avaliação gira em torno do Centro para Padrões e Inovação em IA (CAISI), ligado ao NIST, o instituto de padrões do Departamento de Comércio. Google, Microsoft e xAI já testavam modelos com o CAISI antes do decreto, segundo análises dos escritórios ',
          a('https://www.lw.com/en/insights/2026/06/president-trump-signs-executive-order-establishing-ai-cybersecurity-and-frontier-model-framework', 'Latham &amp; Watkins'), ' e ', a('https://skadden.com/insights/publications/2026/06/new-ai-executive-order', 'Skadden'),
          '. Não localizamos publicação oficial do processo de testes que deveria ficar pronto até 1º de agosto de 2026; por isso, não é possível afirmar se o prazo foi cumprido.')
        + h2('Diferença em relação a 2023')],
      ['Modelos americanos usados por brasileiros podem passar pela revisão voluntária nos EUA, mas isso não substitui as regras locais de proteção de dados e de defesa do consumidor.</p>',
        'Aprovado pelo Senado em dezembro de 2024, o projeto está na Câmara, que aprovou em 16 de dezembro de 2026 o regime de urgência por 298 votos, o que permite votá-lo direto no plenário (' + a('https://www.machadomeyer.com.br/inteligencia-juridica/direito-digital-e-protecao-de-dados/camara-aprova-urgencia-para-o-pl-de-ia-e-relator-propoe-lei-geral', 'Machado Meyer') + '). Veja os detalhes na reportagem sobre a ' + interno('brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21', 'votação do marco legal da IA') + '. Modelos americanos usados por brasileiros podem passar pela revisão voluntária nos EUA, mas isso não substitui as regras locais de proteção de dados e de defesa do consumidor.</p>'],
      ['+fim', p('O controle do governo americano sobre lançamentos de modelos ganhou outro capítulo com o ', interno('ia-mais-poderosa-do-mundo', 'acesso restrito ao GPT-5.6'), '.')],
    ),
    fontesNovas: [
      F('https://www.lw.com/en/insights/2026/06/president-trump-signs-executive-order-establishing-ai-cybersecurity-and-frontier-model-framework', 'análise jurídica', 'Papel do CAISI/NIST e testes já em curso com Google, Microsoft e xAI.'),
      F('https://www.machadomeyer.com.br/inteligencia-juridica/direito-digital-e-protecao-de-dados/camara-aprova-urgencia-para-o-pl-de-ia-e-relator-propoe-lei-geral', 'análise jurídica', 'Câmara aprovou a urgência do PL 2338/2023 em 16/12/2026.'),
    ],
    evidenciasNovas: ['Urgência do PL 2338/2023 aprovada na Câmara em 16/12/2026 (298 votos favoráveis).', 'Nenhuma publicação do processo de testes previsto para 1º/08/2026 localizada.'],
    nota: 'Correção: a versão anterior descrevia medidas de um decreto de janeiro de 2025 como se fossem do decreto assinado em 2 de junho de 2026, informava a assinatura em uma segunda-feira e citava especialistas ouvidos pelo site sem identificação. O texto foi reescrito com base na Ordem Executiva 14409. Atualização: incluímos o papel do CAISI e a tramitação do PL 2338/2023 em dezembro de 2026.',
    rechecagem: [
      ['Processo de testes com prazo em 1º/08/2026', 'Sem publicação oficial localizada; registrado como não confirmado.'],
      ['Tramitação do PL 2338/2023', 'Atualizado: urgência aprovada na Câmara em 16/12/2026; votação do mérito não confirmada nas fontes consultadas.'],
    ],
    resumo: ['Explica quem aplica os testes (CAISI/NIST).', 'Atualiza a tramitação do PL 2338/2023, retomando a comparação com o Brasil feita no original.', 'Links internos para o marco legal da IA e o caso do GPT-5.6.'],
  },

  'ia-armas-biologicas': {
    content: editar(
      ['<p>Críticos argumentam que definir quais sequências são perigosas envolve julgamento e que o custo de cumprir as regras pode pesar sobre empresas menores. As fontes consultadas divergem sobre o estágio de tramitação das propostas legislativas citadas na carta.</p>',
        p('Críticos argumentam que definir quais sequências são perigosas envolve julgamento e que o custo de cumprir as regras pode pesar sobre empresas menores.')
        + h2('O que aconteceu depois da carta')
        + ul(
          'No Senado, o ' + a('https://www.congress.gov/119/bills/s3741/BILLS-119s3741is.htm', 'projeto S. 3741') + ' (Biosecurity Modernization and Innovation Act), apresentado em janeiro de 2026 pelos senadores Tom Cotton e Amy Klobuchar, prevê triagem obrigatória de sequências e verificação de clientes. Ele aguarda a Comissão de Comércio.',
          'Na Câmara, o ' + a('https://www.govinfo.gov/content/pkg/BILLS-119hr3029rfs/html/BILLS-119hr3029rfs.htm', 'projeto H.R. 3029') + ' (Nucleic Acid Standards for Biosecurity Act), aprovado em julho de 2026, encarrega o Escritório de Política Científica da Casa Branca de coordenar padrões e ferramentas de triagem. Ele seguiu para o Senado.',
          'Em novembro de 2026, a Casa Branca publicou uma nova política nacional de triagem de síntese de ácidos nucleicos, que, segundo a ' + a('https://www.nti.org/risky-business/new-u-s-dna-screening-policy-covers-federal-grantees-what-about-everyone-else/', 'NTI') + ', continua valendo apenas para quem recebe recursos federais de pesquisa.',
        )
        + p('Em resumo: até 22 de dezembro de 2026, a triagem obrigatória para todos os fornecedores pedida na carta ainda não virou lei.')
        + p('Os riscos de modelos avançados também aparecem em testes de segurança, como mostra a reportagem sobre ', interno('modelos-ia-openai-anthropic-escapam-testes-seguranca', 'modelos que escapam de avaliações'), '. Sobre a resposta do governo americano à IA de fronteira, veja o ', interno('trump-assina-decreto-ia', 'decreto de junho de 2026'), '.')],
    ),
    fontesNovas: [
      F('https://www.congress.gov/119/bills/s3741/BILLS-119s3741is.htm', 'primária (Congresso dos EUA)', 'Texto do S. 3741, apresentado em janeiro de 2026.'),
      F('https://www.govinfo.gov/content/pkg/BILLS-119hr3029rfs/html/BILLS-119hr3029rfs.htm', 'primária (Congresso dos EUA)', 'H.R. 3029 aprovado na Câmara e enviado ao Senado.'),
      F('https://www.nti.org/risky-business/new-u-s-dna-screening-policy-covers-federal-grantees-what-about-everyone-else/', 'análise especializada (NTI)', 'Nova política de triagem de novembro de 2026, restrita a beneficiários de recursos federais.'),
    ],
    evidenciasNovas: ['Tramitação conferida: S. 3741 em comissão; H.R. 3029 aprovado na Câmara em julho de 2026; política de novembro de 2026 restrita a beneficiários federais.'],
    nota: 'Atualização: o texto foi ampliado com os signatários, os organizadores e os três pedidos da carta, e com a tramitação das propostas no Congresso dos EUA até dezembro de 2026. Retiramos da descrição a expressão "riscos existenciais", que não corresponde ao tema da carta.',
    rechecagem: [['Estágio das propostas legislativas', 'Resolvido: S. 3741 na Comissão de Comércio do Senado; H.R. 3029 aprovado na Câmara e enviado ao Senado. Nenhuma lei de triagem obrigatória geral até 22/12/2026.']],
    resumo: ['Resolve a pendência sobre a tramitação com os textos oficiais do Congresso.', 'Nova seção diz o que aconteceu depois da carta.', 'Links internos para reportagens sobre segurança de IA.'],
  },
};
