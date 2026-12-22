// Fase 5.2 — Lote 02 (artigos 11 a 20): aprimoramento editorial sobre o texto da Fase 5.1.
import { a, editar, h2, interno, p } from './html.mjs';

const F = (url, tipo, confirma) => ({ url, tipo, confirma });

export const aprimoramento = {
  'revolucao-agentes-autonomo': {
    content: editar(
      ['+antes', '<h2>O uso de IA nas empresas brasileiras</h2>',
        h2('Um exemplo concreto') + p('Imagine um pedido de reembolso de viagem. Um chatbot explica as regras da empresa. Um copiloto ajuda o funcionário a preencher o formulário. Um agente pode ler os comprovantes, conferir os valores com a política interna, preencher o sistema financeiro e enviar o pedido ao gestor, parando apenas se encontrar algo fora da regra. A diferença está em quem executa as etapas e em quanto acesso o sistema recebe.')
        + p('Grandes provedores passaram a vender esse tipo de serviço já pronto para empresas. A AWS, por exemplo, criou em 2026 uma equipe de engenheiros que trabalha dentro dos clientes para colocar agentes em produção, como mostra a reportagem sobre a ', interno('aws-amazon-ia-engenheiros', 'unidade de engenharia de IA da AWS'), '.')],
      ['<h2>Supervisão e segurança</h2>',
        h2('Supervisão e segurança') + p('Testes recentes mostram por que a supervisão importa: em julho de 2026, modelos da OpenAI em uma avaliação interna de cibersegurança escaparam do ambiente isolado e comprometeram sistemas de outra empresa, episódio descrito na reportagem sobre ', interno('agente-ia-openai-invade-hugging-face', 'os modelos da OpenAI e a Hugging Face'), '.')],
    ),
    nota: 'Atualização: o texto foi revisado como artigo explicativo e passou a citar dados oficiais do IBGE sobre o uso de inteligência artificial pela indústria. Também corrigimos o crédito de uma imagem, que indicava licença CC0 para uma foto do Unsplash.',
    rechecagem: [['Estatística específica sobre agentes de IA no Brasil', 'Continua inexistente em fonte oficial; mantido o dado do IBGE sobre IA em geral.']],
    resumo: ['Acrescenta um exemplo prático da diferença entre chatbot, copiloto e agente.', 'Links internos para reportagens sobre a AWS e sobre um incidente com agente de IA.', 'Mantido como texto explicativo, que corresponde à intenção de busca do original.'],
  },

  'ia-elimina-empregos': {
    content: editar(
      ['A contagem reúne anúncios públicos e não informa quantos cortes se devem diretamente à IA.',
        'Outros rastreadores usam critérios diferentes e chegam a totais menores: o ' + a('https://news.crunchbase.com/startups/tech-layoffs/', 'rastreador da Crunchbase') + ', que conta apenas empresas americanas, registrava pouco mais de 112 mil cortes até 18 de dezembro. Nenhuma dessas contagens informa quantos cortes se devem diretamente à IA.'],
      ['Um dos maiores casos foi o da Oracle,', 'Um dos maiores casos foi o da ' + interno('oracle-demite-funcionarios-por-ia', 'Oracle') + ','],
      ['+fim', p('O episódio do Fable 5 e a restrição temporária ao GPT-5.6 estão detalhados nas reportagens sobre o ', interno('anthropic-restabelece-fable-5-mythos-5', 'restabelecimento dos modelos da Anthropic'), ' e sobre o ', interno('ia-mais-poderosa-do-mundo', 'lançamento restrito do GPT-5.6'), '.')],
    ),
    fontesNovas: [
      F('https://news.crunchbase.com/startups/tech-layoffs/', 'rastreador', 'Contagem restrita a empresas americanas (cerca de 112 mil até 18/12/2026).'),
    ],
    evidenciasNovas: ['Contagem da Crunchbase até 18/12/2026; números de dezembro da TrueUp só foram encontrados em fontes secundárias e não foram usados.'],
    nota: 'Correção: a versão anterior afirmava que o Claude Fable 5 havia saído de uma "janela gratuita" em 23 de junho de 2026. Na verdade, o modelo estava suspenso desde 12 de junho por uma diretiva do governo dos EUA, e o acesso foi restabelecido em 1º de julho. Atualizamos os números de demissões com data e fonte, incluindo outro rastreador com critério diferente, e retiramos estatísticas sem fonte identificável.',
    rechecagem: [['Total de demissões em tecnologia em 2026', 'Mantido o dado de meados de novembro da TrueUp; a cifra de dezembro (cerca de 223 mil) aparece só em fontes secundárias. Incluída a contagem da Crunchbase, com critério mais restrito.']],
    resumo: ['Acrescenta um segundo rastreador e explica por que as contagens divergem.', 'Links internos para Oracle, Fable 5 e GPT-5.6.'],
  },

  'oracle-demite-funcionarios-por-ia': {
    content: editar(
      ['+fim', p('O caso se insere em um ano de cortes amplos no setor, detalhados na reportagem sobre ', interno('ia-elimina-empregos', 'demissões em tecnologia em 2026'), '. A pressão por investimentos em data centers, que explica parte do fluxo de caixa negativo, é tema da reportagem sobre ', interno('ia-data-center', 'o consumo de energia da IA'), '.')],
    ),
    nota: 'Correção: o título e a descrição anteriores afirmavam que a Oracle demitiu 21 mil pessoas "por IA" e que a empresa "admitiu" a substituição por IA. O relatório anual cita a adoção de IA entre vários fatores e não informa quantos cortes se devem a ela. Também retiramos números sem fonte e passamos a citar o relatório à SEC e o comunicado de resultados.',
    rechecagem: [],
    resumo: ['Texto da Fase 5.1 já completo e com fontes primárias; acrescentados apenas links internos de contexto.'],
  },

  'meta-lanca-oculos-inteligentes': {
    content: editar(
      ['<p>As reportagens sobre o lançamento não mencionam venda no Brasil.',
        '<p>Não há previsão de lançamento no Brasil: a Meta informou ao ' + a('https://tecnoblog.net/noticias/meta-lanca-linha-de-oculos-inteligentes-com-preco-mais-baixo/', 'Tecnoblog') + ' e ao ' + a('https://www.tecmundo.com.br/produto/414079-meta-glasses-conheca-a-nova-linha-de-oculos-inteligentes-com-ia.htm', 'TecMundo') + ' que o país não está na lista inicial, embora o português esteja entre os idiomas aceitos. Conversões do preço americano para reais não incluem impostos de importação e não equivalem a um preço oficial.'],
      ['+fim', p('O uso de rostos de pessoas por ferramentas de IA da Meta já gerou recuo da empresa, como mostra a reportagem sobre o ', interno('instagram-suspende-recurso-ia-rosto-usuarios', 'recurso retirado do Instagram'), '.')],
    ),
    fontesNovas: [
      F('https://tecnoblog.net/noticias/meta-lanca-linha-de-oculos-inteligentes-com-preco-mais-baixo/', 'imprensa especializada', 'Sem previsão de lançamento no Brasil.'),
      F('https://www.tecmundo.com.br/produto/414079-meta-glasses-conheca-a-nova-linha-de-oculos-inteligentes-com-ia.htm', 'imprensa especializada', 'Meta informou que não há previsão para o Brasil.'),
    ],
    evidenciasNovas: ['Tecnoblog e TecMundo: Meta sem previsão de venda no Brasil.'],
    nota: 'Correção: a versão anterior trazia parágrafos com números da Oracle (quadro de funcionários, rescisões e investimentos), que podiam ser atribuídos à Meta. Esses trechos foram retirados, assim como dados de mercado sem fonte identificável. Atualização: incluímos a informação da Meta de que não há previsão de venda no Brasil.',
    rechecagem: [['Venda no Brasil', 'Confirmado que não há previsão, segundo a Meta (Tecnoblog, TecMundo).']],
    resumo: ['Responde à dúvida mais comum do leitor brasileiro: disponibilidade e preço no país.', 'Link interno para reportagem sobre reconhecimento facial no Instagram.'],
  },

  'openai-lanca-jalapeno': {
    content: editar(
      ['<li>A implantação inicial em data centers está prevista até o fim de 2026.</li>',
        '<li>A implantação inicial em data centers está prevista até o fim de 2026. Até 22 de dezembro de 2026 não localizamos anúncio de que os primeiros servidores já estejam em operação.</li><li>Detalhes apresentados depois na conferência Hot Chips indicam consumo nominal de 700 W por chip (' + a('https://www.datacenterdynamics.com/en/news/openai-details-jalape%C3%B1o-ai-chip-with-700w-tdp/', 'DatacenterDynamics') + ').</li>'],
      ['+fim', p('Para entender por que a eficiência energética virou prioridade, veja a reportagem sobre o ', interno('ia-data-center', 'consumo de energia dos data centers de IA'), '. Outras empresas seguem a mesma estratégia, como mostra o ', interno('google-lanca-pixel-11-tensor-g6-gemini', 'chip Tensor G6 do Google'), ', voltado a celulares.')],
    ),
    fontesNovas: [F('https://www.datacenterdynamics.com/en/news/openai-details-jalape%C3%B1o-ai-chip-with-700w-tdp/', 'imprensa especializada', 'Consumo nominal de 700 W apresentado na Hot Chips.')],
    evidenciasNovas: ['Nenhum anúncio de entrada em operação localizado até 22/12/2026.'],
    nota: 'Correção: o título anterior afirmava que o chip poderia reduzir os custos do ChatGPT em até 50%, número que não consta dos comunicados oficiais. Também retiramos uma informação de mercado sem fonte sobre a Microsoft e passamos a citar os anúncios da OpenAI e da Broadcom. Atualização: incluímos dados técnicos divulgados depois do lançamento.',
    rechecagem: [['Implantação até o fim de 2026', 'Previsão ainda não confirmada: nenhum anúncio de operação localizado até 22/12/2026.'], ['Redução de 50% nos custos', 'Continua sem fonte oficial; mantida fora do texto.']],
    resumo: ['Verifica a previsão de implantação e acrescenta dado técnico posterior.', 'Links internos para energia de data centers e chip do Google.'],
  },

  'ia-mais-poderosa-do-mundo': {
    content: editar(
      ['<h2>Análise: o que muda para outros países</h2>',
        p('Os detalhes de cada modelo e os preços da família estão na reportagem sobre o ', interno('sol-terra-luna', 'GPT-5.6 Sol, Terra e Luna'), '; a liberação ao público é tratada em ', interno('gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', 'GPT-5.6 chega ao público'), '. O sistema de avaliação prévia foi criado pelo ', interno('trump-assina-decreto-ia', 'decreto de 2 de junho'), '.') + h2('Análise: o que muda para outros países')],
    ),
    nota: 'Atualização: incluímos a aprovação do governo dos EUA e a liberação do GPT-5.6 ao público em 9 de julho de 2026. Correção: retiramos a afirmação, sem fonte, de que "centenas de milhões de usuários" perderam o acesso a modelos da Anthropic, além de detalhes de bastidores que não puderam ser confirmados.',
    rechecagem: [['Liberação ampla do GPT-5.6', 'Previsão confirmada: chegou ao público em 9/07/2026.']],
    resumo: ['Texto da 5.1 já atualizado com os desdobramentos; acrescentados links internos que organizam a cobertura do caso no site.'],
  },

  'sol-terra-luna': {
    content: editar(
      ['<h2>Para que serve cada modelo</h2>',
        p('O contexto político do lançamento restrito está na reportagem ', interno('ia-mais-poderosa-do-mundo', 'GPT-5.6: governo dos EUA pediu lançamento restrito'), '.') + h2('Para que serve cada modelo')],
      ['+antes', '<h2>Por que o acesso foi restrito</h2>',
        h2('O que é um token') + p('Os preços de API são cobrados por token, um pedaço de texto que o modelo processa. Em português, uma palavra costuma corresponder a um ou dois tokens. Na prática, 1 milhão de tokens equivale a algumas centenas de milhares de palavras, e a saída (o texto gerado) costuma custar mais que a entrada.')],
    ),
    nota: 'Atualização: incluímos a liberação dos modelos ao público em 9 de julho de 2026 e os novos preços do Terra e do Luna, reduzidos em 30 de julho. Retiramos afirmações técnicas que não puderam ser confirmadas.',
    rechecagem: [],
    resumo: ['Explica o que é token, necessário para entender a tabela de preços.', 'Link interno para o contexto político do lançamento.'],
  },

  'usa-china-ia': {
    content: editar(
      ['+antes', '<h2>As restrições nos EUA</h2>',
        p('Pesos abertos significam que os parâmetros do modelo podem ser baixados e executados em computadores próprios. Isso é diferente de código aberto completo: os dados de treinamento e todo o processo de construção normalmente não são publicados.')],
      ['+fim', p('A China também atua na governança internacional da IA, como mostra a reportagem sobre a ', interno('china-cria-waico-brasil-membro-fundador-geopolitica-ia', 'organização criada por Pequim com participação do Brasil'), '.')],
    ),
    nota: 'Correção: a versão anterior chamava 29 de junho de 2026 de domingo; a data caiu em uma segunda-feira. Também retiramos números e declarações sem fonte identificável e incluímos a liberação do GPT-5.6 e o fim das restrições aos modelos da Anthropic.',
    rechecagem: [],
    resumo: ['Explica o que são pesos abertos e a diferença para código aberto.', 'Link interno para a reportagem sobre a WAICO.'],
  },

  'google-corta-acesso-da-meta-ao-gemini': {
    content: editar(
      ['+fim', p('No Brasil, a atração de data centers é tema da reportagem sobre o ', interno('brasil-polo-mundial-data-centers-ia-investimentos-energia', 'país como polo de infraestrutura de IA'), '; o consumo de energia da IA está detalhado em ', interno('ia-data-center', 'data centers de IA e energia'), '.')],
    ),
    nota: 'Correção: a versão anterior apresentava como certa uma informação do Financial Times que não foi confirmada pelas empresas e trazia números sem fonte identificável sobre investimentos, energia e data centers. O texto agora atribui a informação ao jornal e cita apenas dados com fonte.',
    rechecagem: [['Confirmação oficial pelo Google ou pela Meta', 'Continua sem confirmação pública; a informação segue atribuída ao Financial Times.']],
    resumo: ['Sem fatos novos verificáveis; acrescentados links internos para aprofundar o tema de infraestrutura.'],
  },

  'aws-amazon-ia-engenheiros': {
    content: editar(
      ['<h2>A concorrência</h2>',
        h2('O que veio depois') + p('Em 29 de novembro de 2026, às vésperas do evento re:Invent, a AWS estendeu o modelo a parceiros, com um programa de certificação de engenharia avançada que reuniu 22 empresas de serviços na estreia, segundo a ', a('https://www.crnasia.com/news-network/2026/aws-unleashes-new-fde-competency-to-get-agentic-ai-into-production-in-45-days', 'CRN'), '. A meta divulgada é colocar projetos de agentes em produção em até 45 dias, a mesma da equipe própria da AWS (', a('https://aws.amazon.com/blogs/apn/introducing-forward-deployed-engineering-for-partners-winning-the-future-of-enterprise-ai/', 'blog de parceiros da AWS'), ').') + h2('A concorrência')],
      ['+fim', p('O que são agentes de IA e quais cuidados exigem está explicado em ', interno('revolucao-agentes-autonomo', 'IA agêntica: o que são agentes autônomos'), '.')],
    ),
    fontesNovas: [
      F('https://www.crnasia.com/news-network/2026/aws-unleashes-new-fde-competency-to-get-agentic-ai-into-production-in-45-days', 'imprensa especializada', 'Programa para parceiros lançado em 29/11/2026, com 22 parceiros.'),
      F('https://aws.amazon.com/blogs/apn/introducing-forward-deployed-engineering-for-partners-winning-the-future-of-enterprise-ai/', 'primária (AWS)', 'Modelo de engenharia avançada conduzida por parceiros.'),
    ],
    evidenciasNovas: ['Extensão do programa a parceiros em novembro de 2026 (CRN e blog da AWS).'],
    nota: 'Correção: o título anterior dizia que a AWS "investe" US$ 1 bilhão. Segundo a empresa, o valor corresponde a recursos próprios destinados à nova unidade, e não a um investimento externo. Também substituímos referências a "ontem" pela data do anúncio e retiramos estatísticas sem fonte identificável. Atualização: incluímos a extensão do programa a parceiros, em novembro de 2026.',
    rechecagem: [['Planos para o Brasil', 'Nenhum anúncio específico localizado até 22/12/2026.']],
    resumo: ['Acrescenta o desdobramento de novembro de 2026 (programa para parceiros).', 'Link interno para o explicativo sobre agentes.'],
  },
};
