// Fase 5.2 — Lote 04 (artigos 31 a 40): aprimoramento editorial sobre o texto da Fase 5.1.
import { a, editar, h2, interno, p, ul } from './html.mjs';

const F = (url, tipo, confirma) => ({ url, tipo, confirma });

const KIMI_GOV = 'https://english.beijing.gov.cn/latest/news/202607/t20260718_4769700.html';
const KIMI_FORTUNE = 'https://fortune.com/2026/07/16/moonshots-kimi-k3-pushes-chinese-ai-into-fable-level-territory/';
const GEMINI37 = 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/';

export const aprimoramento = {
  'cientistas-confirmam-atmosfera-exoplaneta-habitavel': {
    content: editar(
      ['<p>Em 2026, outro estudo relatou a detecção de hélio escapando do planeta, o que seria um sinal de atmosfera, de acordo com o',
        '<p>Em julho de 2026, um estudo liderado por Collin Cherubim e publicado na revista Science relatou a detecção de hélio escapando do planeta durante um trânsito observado em setembro de 2024 com um espectrógrafo do telescópio Magellan Clay, no Chile, o que seria um sinal de atmosfera, de acordo com o'],
      ['o que deixa o resultado em discussão.</p>',
        'o que deixa o resultado em discussão.</p>' + p('Em agosto de 2026, duas análises independentes de quatro trânsitos observados pelo James Webb, divulgadas como preprints e ainda sem revisão por pares, não encontraram o hélio. Uma delas impõe limites rígidos à fuga de hélio (', a('https://arxiv.org/abs/2608.13470', 'arXiv 2608.13470'), '); a outra sugere que a detecção feita em solo pode ser espúria, embora não descarte que o sinal apareça só em parte dos trânsitos (', a('https://arxiv.org/abs/2608.13473', 'arXiv 2608.13473'), ').')],
      ['+fim', p('Outra pesquisa recente sobre objetos de fora do Sistema Solar é a do ', interno('cometa-interestelar-3i-atlas-descoberta-nasa', 'cometa interestelar 3I/ATLAS'), '.')],
    ),
    fontesNovas: [
      F('https://arxiv.org/abs/2608.13470', 'primária (preprint)', 'Limites rígidos à fuga de hélio em quatro trânsitos do JWST.'),
      F('https://arxiv.org/abs/2608.13473', 'primária (preprint)', 'Nenhum hélio detectado em quatro trânsitos do JWST; detecção em solo pode ser espúria.'),
    ],
    evidenciasNovas: ['Autoria (Collin Cherubim) e revista (Science, 16/07/2026) do estudo sobre hélio confirmadas.', 'Dois preprints de agosto de 2026 contestam a detecção.'],
    notaAcrescimo: 'Atualização: incluímos a autoria do estudo sobre o hélio e duas análises posteriores, feitas com o telescópio James Webb, que não encontraram o sinal.',
    naoVerificadas: [],
    rechecagem: [
      ['Autoria e instituição do estudo sobre o hélio', 'Resolvido: Collin Cherubim et al., Science, julho de 2026.'],
      ['Confirmação da atmosfera (previsão do original)', 'Não se confirmou: o hélio foi contestado por duas análises do JWST em agosto de 2026.'],
    ],
    resumo: ['Resolve a pendência de autoria e acrescenta o desdobramento de agosto de 2026, que reforça a cautela do título.', 'Link interno para o 3I/ATLAS.'],
  },

  'gpt-live-openai-voz-tempo-real-dependencia-emocional': {
    content: editar(
      ['<h2>Por que importa</h2>',
        h2('Por que importa') + p('O lançamento ocorreu um dia antes da liberação ampla do ', interno('gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', 'GPT-5.6 e do ChatGPT Work'), '.')],
    ),
    rechecagem: [],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },

  'china-cria-waico-brasil-membro-fundador-geopolitica-ia': {
    content: editar(
      ['O alcance prático da adesão dependerá dos compromissos que forem definidos pela organização.</p>',
        'O alcance prático da adesão dependerá dos compromissos que forem definidos pela organização.</p>' + p('Segundo a ', a('https://teletime.com.br/16/07/2026/brasil-assina-fundacao-da-waico-iniciativa-da-china-para-governanca-de-ia/', 'Teletime'), ', o Ministério da Ciência, Tecnologia e Inovação informou que o Brasil participará da organização em temas como governança da IA e cooperação tecnológica. Não localizamos nota do Itamaraty com o texto integral da posição brasileira.')
        + p('No processo da ONU, o país participa do ', interno('onu-dialogo-global-governanca-ia-genebra-brasil', 'Diálogo Global sobre Governança da IA'), '. A disputa entre EUA e China por modelos e regras é tema também da reportagem sobre o ', interno('usa-china-ia', 'GLM-5.2 e as restrições americanas'), '.')],
    ),
    fontesNovas: [F('https://teletime.com.br/16/07/2026/brasil-assina-fundacao-da-waico-iniciativa-da-china-para-governanca-de-ia/', 'imprensa especializada', 'Posição do MCTI sobre a participação brasileira.')],
    evidenciasNovas: ['Teletime (16/07/2026) registra a posição do MCTI; nota do Itamaraty não localizada.'],
    rechecagem: [['Comunicado do Itamaraty', 'Continua não localizado; incluída a posição do MCTI, com fonte.']],
    resumo: ['Inclui a posição oficial brasileira disponível (MCTI).', 'Links internos para ONU e disputa EUA–China.'],
  },

  'medicina-espacial-astronautas-realizam-exame-raio-x-orbita': {
    content: editar(
      ['+fim', p('Outro estudo de saúde no espaço e de robótica médica recente é o do ', interno('fda-autoriza-robo-coleta-sangue-aletta-vitestro', 'robô de coleta de sangue autorizado pela FDA'), '.')],
    ),
    rechecagem: [],
    resumo: ['Texto adequado ao porte da notícia; acrescentado link interno.'],
  },

  'android-12-novas-armas-golpes-roubo-celular-pix': {
    content: editar(
      ['+antes', '<h2>Ligações de bancos verificadas</h2>',
        p('A versão estável do Android 17 começou a chegar aos celulares Pixel 6 e posteriores em 16 de junho de 2026, segundo o ', a('https://www.gsmarena.com/android_17_stable_update_is_rolling_out_to_pixel_phones-news-73308.php', 'GSMArena'), '; aparelhos de outras marcas recebem a atualização conforme o calendário de cada fabricante.')],
      ['+fim', p('Recursos de segurança dos celulares Samsung, como o Bloqueador automático e a Pasta Segura, estão explicados em ', interno('5-funcoes-samsung', '5 funções pouco conhecidas do Samsung Galaxy'), '.')],
    ),
    fontesNovas: [F('https://www.gsmarena.com/android_17_stable_update_is_rolling_out_to_pixel_phones-news-73308.php', 'imprensa especializada', 'Versão estável do Android 17 liberada aos Pixel em 16/06/2026.')],
    evidenciasNovas: ['Data da versão estável do Android 17 conferida.'],
    rechecagem: [
      ['Chegada do Android 17 (previsão do anúncio de maio)', 'Confirmada: versão estável liberada aos Pixel em 16/06/2026.'],
      ['Ocultação de códigos por até três horas', 'Continua sem confirmação nos posts oficiais; mantida atribuída à Help Net Security.'],
    ],
    resumo: ['Confirma a chegada do Android 17 e esclarece que outras marcas seguem calendário próprio.', 'Link interno para os recursos de segurança da Samsung.'],
  },

  'cometa-interestelar-3i-atlas-descoberta-nasa': {
    content: editar(
      ['+fim', p('Outra pesquisa recente sobre mundos distantes é a do ', interno('cientistas-confirmam-atmosfera-exoplaneta-habitavel', 'exoplaneta LHS 1140 b'), '.')],
    ),
    rechecagem: [],
    resumo: ['Texto adequado ao porte do tema; acrescentado link interno.'],
  },

  'xbox-demissoes-3200-cortes-ocultos-estudios-vendidos': {
    content: editar(
      ['+antes', '<h2>O contexto</h2>',
        p('Em outubro, a Microsoft confirmou que pretendia fechar a Arkane Lyon, na França, com 217 empregos em risco, e deu prazo até 13 de dezembro de 2026 para encontrar comprador ou parceiro, segundo a ', a('https://www.kitguru.net/gaming/matthew-wilson/arkane-lyon-gets-an-extra-month-to-find-a-buyer-or-partner/', 'KitGuru'), ' e o ', a('https://insider-gaming.com/arkane-lyon-has-been-given-an-extra-month-to-find-a-buyer/', 'Insider Gaming'), '. Até 22 de dezembro não localizamos anúncio sobre o desfecho.')],
      ['+fim', p('Cortes em empresas de tecnologia em 2026 estão reunidos em ', interno('ia-elimina-empregos', 'demissões em tecnologia'), '.')],
    ),
    fontesNovas: [
      F('https://www.kitguru.net/gaming/matthew-wilson/arkane-lyon-gets-an-extra-month-to-find-a-buyer-or-partner/', 'imprensa especializada', 'Prazo da Arkane Lyon prorrogado até 13/12/2026.'),
      F('https://insider-gaming.com/arkane-lyon-has-been-given-an-extra-month-to-find-a-buyer/', 'imprensa especializada', 'Prorrogação de um mês para encontrar comprador.'),
    ],
    evidenciasNovas: ['Situação da Arkane Lyon conferida; desfecho não localizado até 22/12/2026.'],
    notaAcrescimo: 'Atualização: incluímos o andamento do caso da Arkane Lyon.',
    rechecagem: [['Destino da Arkane', 'Atualizado: fechamento planejado, prazo para comprador até 13/12/2026; desfecho não localizado.']],
    resumo: ['Atualiza a situação da Arkane, que estava em aberto.', 'Link interno para demissões no setor.'],
  },

  'corrida-alucinante-7-novos-modelos-ia-uma-semana': {
    recomendacao: 'reescrever',
    justificativa: 'Decisão do responsável editorial: manter a URL com uma reportagem reescrita e útil. A tese original (sete lançamentos em uma semana, segundo um levantamento não localizado) foi abandonada. O texto passa a reunir, com datas e fontes, os lançamentos de modelos de IA confirmados entre o fim de junho e meados de agosto de 2026, ligando-os às reportagens do próprio site. Nada foi inventado: cada lançamento citado tem fonte externa ou reportagem própria com fonte.',
    title: 'A corrida dos modelos de IA em 2026: os lançamentos de junho a agosto',
    seoTitle: 'Corrida dos modelos de IA: lançamentos de junho a agosto de 2026',
    excerpt: 'GPT-5.6, GLM-5.2, Kimi K3 e Gemini 3.7 Flash: em cerca de sete semanas, empresas dos EUA e da China lançaram ou liberaram modelos de IA. Veja o que foi confirmado e por que o ritmo dificulta avaliações.',
    metaDescription: 'GPT-5.6, GLM-5.2, Kimi K3 e Gemini 3.7 Flash: veja, com datas e fontes, os modelos de IA lançados entre junho e agosto de 2026 e os limites das avaliações.',
    tags: ['modelos de IA', 'GPT-5.6', 'Kimi K3', 'Gemini', 'GLM-5.2', 'inteligência artificial'],
    content: p('Empresas de inteligência artificial passaram a lançar novos modelos em intervalos de semanas. Entre o fim de junho e meados de agosto de 2026, o ritmo ficou especialmente visível, com lançamentos nos Estados Unidos e na China e, ao mesmo tempo, interferência inédita do governo americano no calendário de alguns deles.')
      + h2('Os lançamentos confirmados')
      + ul(
        '<strong>26 de junho — GPT-5.6:</strong> a OpenAI anunciou a família Sol, Terra e Luna, inicialmente restrita a parceiros a pedido do governo dos EUA. Detalhes em ' + interno('sol-terra-luna', 'GPT-5.6 Sol, Terra e Luna') + '.',
        '<strong>Fim de junho — GLM-5.2:</strong> a chinesa Zhipu AI publicou um modelo de pesos abertos, com licença que permite uso comercial. Veja ' + interno('usa-china-ia', 'Zhipu lança o GLM-5.2 aberto') + '.',
        '<strong>1º de julho — Fable 5 e Mythos 5:</strong> a Anthropic começou a restabelecer o acesso aos dois modelos, suspensos desde 12 de junho por uma diretiva do governo americano. Veja ' + interno('anthropic-restabelece-fable-5-mythos-5', 'Anthropic restabelece o Fable 5') + '.',
        '<strong>8 e 9 de julho — GPT-Live e liberação do GPT-5.6:</strong> a OpenAI lançou um modo de voz em tempo real e, no dia seguinte, liberou o GPT-5.6 ao público. Veja ' + interno('gpt-live-openai-voz-tempo-real-dependencia-emocional', 'GPT-Live') + ' e ' + interno('gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', 'GPT-5.6 chega ao público') + '.',
        '<strong>16 de julho — Kimi K3:</strong> a chinesa Moonshot AI lançou um modelo com 2,8 trilhões de parâmetros, segundo o ' + a(KIMI_GOV, 'governo de Pequim') + ' e a ' + a(KIMI_FORTUNE, 'Fortune') + ', que o comparou aos modelos mais avançados de empresas americanas.',
        '<strong>Julho e 13 de agosto — Gemini 3.6 Flash e 3.7 Flash:</strong> o Google lançou o Gemini 3.6 Flash em julho e, três semanas depois, o substituiu pelo 3.7 Flash, conforme o ' + a(GEMINI37, 'blog oficial do Google') + '. Veja ' + interno('google-lanca-gemini-3-7-flash-codigo-agentes', 'Gemini 3.7 Flash') + '.',
      )
      + h2('O que o ritmo revela')
      + p('Três tendências aparecem nesse período. Primeiro, a disputa entre EUA e China deixou de ser só por chips e passou a incluir a forma de distribuição: empresas chinesas têm publicado modelos de pesos abertos, enquanto as americanas oferecem acesso por assinatura e API. Segundo, o governo dos EUA passou a influenciar o calendário de lançamentos, com base no ', interno('trump-assina-decreto-ia', 'decreto de junho de 2026'), '. Terceiro, versões intermediárias, como os modelos "Flash" do Google, passaram a ser trocadas em questão de semanas.')
      + h2('O problema da avaliação')
      + p('Quando novos modelos chegam a cada poucas semanas, empresas e desenvolvedores têm pouco tempo para testá-los antes de decidir se mudam de ferramenta. Avaliações independentes, que levam tempo, ficam defasadas rapidamente, e os números divulgados pelas próprias empresas ganham peso. Testes de segurança também correm atrás do calendário, como mostra a reportagem sobre ', interno('modelos-ia-openai-anthropic-escapam-testes-seguranca', 'modelos que escapam de avaliações'), '.')
      + p('Para quem usa esses modelos no trabalho, a recomendação prática é não migrar a cada lançamento: vale testar o novo modelo nas próprias tarefas, comparar custo e qualidade e manter um plano para o caso de o acesso ser restringido, como ocorreu com o GPT-5.6 e o Fable 5.')
      + h2('Nota sobre esta versão')
      + p('A versão anterior deste texto falava em sete lançamentos em uma única semana, com base em um levantamento de uma consultoria que não pôde ser localizado. Essa informação foi retirada, e o texto passou a reunir apenas lançamentos confirmados.'),
    nota: 'Correção: a versão anterior citava sete lançamentos de modelos de IA em uma semana e um levantamento que não puderam ser confirmados. O texto foi reescrito com os lançamentos verificados entre junho e agosto de 2026, e a data do Kimi K3 foi corrigida para 16 de julho de 2026.',
    naoVerificadas: ['Levantamento da Digital Applied sobre o ritmo de lançamentos (citado no original; não localizado, retirado).', 'Lançamento do Qwen3.8-Max-Preview e de outros modelos na semana de 17 a 23 de julho (não confirmados; retirados).', 'Data exata do lançamento do Gemini 3.6 Flash (o texto informa apenas "julho").'],
    rechecagem: [
      ['"Sete lançamentos em uma semana"', 'Não confirmado; afirmação abandonada.'],
      ['Levantamento da Digital Applied', 'Continua não localizado.'],
      ['Qwen3.8-Max-Preview', 'Continua sem fonte confiável; fora do texto.'],
    ],
    resumo: ['Decisão sobre o artigo 38: manter a URL com reportagem reescrita, sem a tese dos "sete lançamentos em uma semana".', 'Reúne seis lançamentos confirmados (26/06 a 13/08/2026), cada um com fonte externa ou reportagem própria com fonte.', 'Separa fatos (lista datada) de análise (tendências e recomendação prática).', 'Oito links internos, transformando o texto em página de referência sobre o período.'],
  },

  'brasil-libera-140-bilhoes-reindustrializacao-nib-ia': {
    content: editar(
      ['+fim', p('O governo aposta em outra frente para atrair investimentos em tecnologia: o Redata, regime tributário para data centers sancionado em setembro, detalhado em ', interno('brasil-polo-mundial-data-centers-ia-investimentos-energia', 'data centers de IA no Brasil'), '. Sobre o diagnóstico da ciência brasileira, veja o ', interno('academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico', 'roteiro da Academia Brasileira de Ciências'), '.')],
    ),
    rechecagem: [['Lista oficial das missões da NIB', 'Não conferida no site do MDIC nesta revisão (acesso não testado); mantida a descrição geral.']],
    resumo: ['Texto adequado; acrescentados links internos sobre políticas públicas de tecnologia.'],
  },

  'telescopio-swift-nasa-captura-buraco-negro-errante': {
    content: editar(
      ['Uma missão privada lançada em julho para elevar sua órbita foi cancelada em agosto, como mostramos em outra reportagem.',
        'Uma missão privada lançada em julho para elevar sua órbita foi cancelada em agosto, como mostra a reportagem sobre a ' + interno('nasa-missao-resgate-telescopio-swift-robo-link', 'tentativa de resgate do Swift') + '.'],
    ),
    rechecagem: [['Distância ao centro da galáxia e temperatura do clarão', 'Continuam sem conferência no artigo científico; fora do texto.']],
    resumo: ['Substitui a referência "outra reportagem" por link interno.'],
  },
};
