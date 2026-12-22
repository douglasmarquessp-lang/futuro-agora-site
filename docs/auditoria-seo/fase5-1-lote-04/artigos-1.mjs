// Fase 5.1 — lote 04, artigos 31 a 35. Proposta para aprovação: nada aqui altera o banco.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos1 = [
  {
    slug: 'cientistas-confirmam-atmosfera-exoplaneta-habitavel',
    recomendacao: 'reescrever',
    justificativa: 'O título e o resumo afirmam uma confirmação que não existe: os estudos indicam uma atmosfera como possibilidade, e o resultado mais recente é contestado. O texto precisa ser reescrito para refletir o estado real da pesquisa.',
    diagnostico: [
      'Título com "Histórico", "confirmam" e "pela 1ª vez": afirmação incorreta.',
      'Resumo diz "atmosfera confirmada de verdade por medição direta"; os estudos com o James Webb (2024) falam em indício tentativo, e a detecção de hélio de 2026 é contestada.',
      'Meta description atribui a descoberta a "astrônomos de Harvard" sem fonte.',
      'Três imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Exoplaneta LHS 1140 b pode ter atmosfera, mas a confirmação ainda depende de novos dados',
    seoTitle: 'LHS 1140 b: indícios de atmosfera ainda sem confirmação',
    excerpt: 'Observações do telescópio James Webb indicam que o exoplaneta rochoso LHS 1140 b, na zona habitável de sua estrela, pode ter atmosfera. Um estudo de 2026 relatou hélio escapando do planeta, mas o resultado é contestado. Veja o que se sabe.',
    metaDescription: 'O James Webb encontrou indícios de atmosfera no exoplaneta LHS 1140 b, na zona habitável, mas não há confirmação. Veja os estudos e as ressalvas.',
    tags: ['exoplanetas', 'James Webb', 'LHS 1140 b', 'astronomia', 'zona habitável'],
    content: `<p>O LHS 1140 b é um exoplaneta rochoso, maior que a Terra, que orbita uma anã vermelha a cerca de 48 anos-luz. Ele foi descoberto em 2017 por uma equipe liderada por Jason Dittmann, em estudo publicado na ${a('https://www.nature.com/articles/nature22055', 'Nature')}, e está na zona habitável de sua estrela, a faixa em que poderia haver água líquida na superfície.</p>
<h2>O que os estudos encontraram</h2>
<p>Observações com o telescópio espacial James Webb, publicadas em 2024, indicaram que o planeta pode ter uma atmosfera rica em nitrogênio ou em dióxido de carbono. Os próprios autores descreveram o resultado como tentativo, segundo o ${a('https://arxiv.org/html/2406.15136v1', 'artigo no arXiv')}.</p>
<p>Em 2026, outro estudo relatou a detecção de hélio escapando do planeta, o que seria um sinal de atmosfera, de acordo com o ${a('https://www.eurekalert.org/news-releases/1135989', 'comunicado divulgado no EurekAlert!')}. A ${a('https://scientificamerican.com/article/a-super-earth-exoplanets-leaking-helium-could-be-evidence-of-a-complex-atmosphere', 'Scientific American')} registrou, porém, que o hélio não apareceu em observações feitas em 2025, o que deixa o resultado em discussão.</p>
<h2>Por que é difícil confirmar</h2>
<p>A atmosfera de um planeta distante é estudada pela luz da estrela que atravessa o ar do planeta durante um trânsito. O sinal é muito pequeno, e a atividade da própria estrela pode imitar ou esconder a assinatura de gases. Por isso, a confirmação exige observações repetidas e análises independentes.</p>
<h2>Há vida lá?</h2>
<p>Não há nenhum indício de vida. Mesmo uma atmosfera confirmada só indicaria que o planeta reúne uma das condições necessárias para a habitabilidade.</p>
<h2>Por que importa</h2>
<p>Planetas rochosos ao redor de anãs vermelhas são os alvos mais acessíveis para estudar atmosferas fora do Sistema Solar. Saber se eles conseguem manter uma atmosfera, apesar da radiação intensa dessas estrelas, é uma das principais perguntas da astronomia atual.</p>`,
    fontes: [
      { url: 'https://www.nature.com/articles/nature22055', tipo: 'primária (artigo científico)', confirma: 'Descoberta do LHS 1140 b em 2017 (Dittmann et al.).' },
      { url: 'https://arxiv.org/html/2406.15136v1', tipo: 'primária (preprint)', confirma: 'Indício tentativo de atmosfera com o James Webb (2024).' },
      { url: 'https://www.eurekalert.org/news-releases/1135989', tipo: 'primária (comunicado)', confirma: 'Estudo de 2026 com detecção de hélio.' },
      { url: 'https://scientificamerican.com/article/a-super-earth-exoplanets-leaking-helium-could-be-evidence-of-a-complex-atmosphere', tipo: 'divulgação científica', confirma: 'Ressalva: hélio não observado em 2025.' },
    ],
    evidencias: [
      '"Confirmam" e "pela 1ª vez" eram incorretos (checagem da Fase 5): os estudos indicam possibilidade, não confirmação.',
      'Descoberta de 2017 confirmada (Nature 544).',
      'Retirada a atribuição a "astrônomos de Harvard", sem fonte conferida.',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: ['Autoria e instituição do estudo de 2026 sobre o hélio (o texto cita apenas o comunicado).'],
    nota: 'Correção: a versão anterior afirmava que cientistas haviam confirmado uma atmosfera no exoplaneta LHS 1140 b. Os estudos indicam essa possibilidade, mas não a confirmam, e o resultado mais recente é contestado. O título e o texto foram corrigidos.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1451187580459-43490279c0fa) com w=800, imagem genérica da Terra vista do espaço.',
      proposta: 'Usar ilustração do LHS 1140 b de agência científica (NASA, ESA ou ESO) com crédito, ou manter a foto com crédito do fotógrafo, sem sugerir que mostra o planeta.',
      licenca: `${LICENCA.unsplash} Alternativa: ${LICENCA.eso}`,
      larguraMinima: 1200,
      alt: 'Ilustração artística de um exoplaneta rochoso orbitando uma anã vermelha',
      legenda: 'Representação artística. Não há imagem direta do LHS 1140 b.',
      credito: 'A definir conforme a origem aprovada',
    },
    linksInternos: [
      { slug: 'cometa-interestelar-3i-atlas-descoberta-nasa', ancora: 'o cometa interestelar 3I/ATLAS' },
      { slug: 'hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo', ancora: 'a supernova registrada pelo Hubble' },
      { slug: 'estrela-s301-rotacao-buraco-negro-sagitario-a', ancora: 'a estrela S301 no centro da Via Láctea' },
    ],
  },
  {
    slug: 'gpt-live-openai-voz-tempo-real-dependencia-emocional',
    recomendacao: 'corrigir',
    justificativa: 'O lançamento está documentado pela OpenAI, mas o texto começava com um parágrafo de outra matéria (o Diálogo Global da ONU), faltavam a data e os links, e a capa parece ilustração sintética sem aviso.',
    diagnostico: [
      'Parágrafo de abertura pertence a outra pauta (Diálogo Global da ONU) e fala em "segunda-feira"; o GPT-Live foi lançado numa quarta-feira, 08/07/2026.',
      'Data de lançamento e links para o anúncio e o system card ausentes.',
      'Seção sobre o caso "Sky" e outras comparações sem fonte conferida.',
      'Capa re-hospedada no Postimages com nome de arquivo típico de imagem gerada no ChatGPT, sem aviso de imagem sintética; uma imagem do corpo creditada a "FuturoAgora.tech".',
    ],
    title: 'OpenAI lança o GPT-Live, voz em tempo real no ChatGPT, com monitoramento de dependência emocional',
    seoTitle: 'GPT-Live: voz em tempo real no ChatGPT e cuidado com dependência',
    excerpt: 'A OpenAI lançou em 8 de julho de 2026 o GPT-Live, modo de voz do ChatGPT que ouve e fala ao mesmo tempo. Junto com o lançamento, a empresa descreveu medidas para identificar sinais de dependência emocional.',
    metaDescription: 'Lançado em 8/07/2026, o GPT-Live permite conversar por voz com o ChatGPT em tempo real. Veja como funciona e as medidas contra dependência emocional.',
    tags: ['OpenAI', 'ChatGPT', 'voz', 'saúde mental', 'inteligência artificial'],
    content: `<p>A OpenAI lançou em 8 de julho de 2026 o ${a('https://openai.com/index/introducing-gpt-live', 'GPT-Live')}, novo modo de voz do ChatGPT. Diferentemente do modo anterior, ele funciona em duplex completo: ouve e fala ao mesmo tempo, o que permite interromper a resposta e conversar de forma mais natural.</p>
<h2>O que muda</h2>
<p>Segundo o ${a('https://deploymentsafety.openai.com/gpt-live', 'documento de segurança do modelo (system card)')}, o GPT-Live pode consultar a web durante a conversa. Em um teste de busca de informações, o BrowseComp, ele alcançou 75,2%, contra 0,7% do Modo de Voz Avançado anterior. A conversa por voz deixa de ser uma sequência de turnos, como explica o ${a('https://the-decoder.com/chatgpt-can-now-listen-and-talk-at-the-same-time-making-ai-conversations-seem-more-human/', 'The Decoder')}.</p>
<h2>Dependência emocional</h2>
<p>Junto com o lançamento, a OpenAI descreveu medidas para monitorar sinais de dependência emocional no uso do modo de voz; os critérios estão no anúncio e no system card. A preocupação tem base em pesquisa da própria empresa: em março de 2025, a OpenAI e o MIT Media Lab publicaram ${a('https://openai.com/index/affective-use-study/', 'estudos sobre o uso afetivo do ChatGPT')}, com quase mil participantes, que associaram o uso intenso a mais solidão em parte dos usuários.</p>
<h2>Por que importa</h2>
<p>Quanto mais natural fica a conversa com uma IA, maior a chance de as pessoas criarem vínculos com ela. As medidas anunciadas são uma resposta a esse risco, mas sua eficácia só poderá ser avaliada com o tempo e com dados independentes.</p>
<p>Quem sentir que o uso de qualquer tecnologia está prejudicando a saúde emocional pode procurar apoio profissional. No Brasil, o CVV atende gratuitamente pelo telefone 188.</p>`,
    fontes: [
      { url: 'https://openai.com/index/introducing-gpt-live', tipo: 'primária (OpenAI)', confirma: 'Lançamento do GPT-Live em 08/07/2026; voz em duplex completo; medidas de bem-estar.' },
      { url: 'https://deploymentsafety.openai.com/gpt-live', tipo: 'primária (system card)', confirma: 'BrowseComp de 75,2% contra 0,7%; avaliações de segurança.' },
      { url: 'https://the-decoder.com/chatgpt-can-now-listen-and-talk-at-the-same-time-making-ai-conversations-seem-more-human/', tipo: 'imprensa especializada', confirma: 'Funcionamento em duplex completo.' },
      { url: 'https://openai.com/index/affective-use-study/', tipo: 'primária (OpenAI e MIT Media Lab)', confirma: 'Estudos de março de 2025 sobre uso afetivo do ChatGPT.' },
    ],
    evidencias: [
      'Removido o parágrafo de abertura que tratava do Diálogo Global da ONU (outra pauta).',
      'Data de lançamento (08/07/2026) e números do BrowseComp confirmados no anúncio e no system card.',
      'Estudo OpenAI/MIT Media Lab de março de 2025 confirmado.',
      'Retiradas por falta de fonte conferida: seção sobre o caso "Sky" e comparações com concorrentes.',
      'Incluída orientação de apoio (CVV 188), serviço público gratuito.',
    ],
    naoVerificadas: [],
    nota: 'Correção: retiramos um parágrafo de abertura que pertencia a outra reportagem, incluímos a data de lançamento do GPT-Live (8 de julho de 2026) e links para o anúncio e para o documento de segurança da OpenAI.',
    imagem: {
      classificacao: 'Imagem ilustrativa sintética',
      atual: 'Imagem re-hospedada no Postimages com nome "file-000000003e44...png", padrão de arquivos exportados por gerador de imagens; sem aviso.',
      proposta: 'Confirmar com o editor a origem. Se for gerada por IA, manter só como ilustração com o aviso "Imagem ilustrativa gerada por IA" e servir de cópia própria (/media); se não, usar imagem oficial da OpenAI.',
      licenca: 'Origem provável: gerador de imagens (não confirmada). Imagens sintéticas exigem aviso visível e não podem representar fatos ou pessoas reais.',
      larguraMinima: 1200,
      alt: 'Ilustração de uma pessoa conversando por voz com um assistente de inteligência artificial no celular',
      legenda: 'Imagem ilustrativa gerada por IA.',
      credito: 'Imagem ilustrativa gerada por IA',
      observacao: 'A identificação de imagem sintética é específica desta capa, sem declaração genérica sobre IA no site.',
    },
    linksInternos: [
      { slug: 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', ancora: 'a liberação do GPT-5.6 e do ChatGPT Work' },
      { slug: 'openai-private-safety-processing-zero-data-retention', ancora: 'o sistema de segurança da OpenAI sem retenção de dados' },
      { slug: 'meta-lanca-oculos-inteligentes', ancora: 'os óculos inteligentes da Meta com assistente de voz' },
    ],
  },
  {
    slug: 'china-cria-waico-brasil-membro-fundador-geopolitica-ia',
    recomendacao: 'corrigir',
    justificativa: 'A criação da WAICO e a adesão do Brasil estão confirmadas; faltam links, há um número sem fonte e o crédito da capa está errado.',
    diagnostico: [
      'Número do AI Index (US$ 285,9 bi de investimento privado nos EUA) sem conferência.',
      'Interpretações geopolíticas apresentadas como fato ("fragmentação real").',
      'Rodapé cita "Forças Terrestres" e Wall Street Journal sem links.',
      'Capa com crédito "Postimages".',
    ],
    title: 'China cria a WAICO, organização de cooperação em IA, com o Brasil entre os 29 fundadores',
    seoTitle: 'China cria a WAICO com o Brasil entre os 29 países fundadores',
    excerpt: 'Em 16 de julho de 2026, 29 países, entre eles o Brasil, assinaram em Xangai o acordo que cria a Organização Mundial de Cooperação em IA (WAICO). Veja o que se sabe da entidade e por que ela importa na disputa com os EUA.',
    metaDescription: 'Em 16/07/2026, 29 países, entre eles o Brasil, criaram em Xangai a WAICO, organização de cooperação em IA liderada pela China. Entenda o que muda.',
    tags: ['China', 'WAICO', 'governança da IA', 'Brasil', 'geopolítica'],
    content: `<p>Em 16 de julho de 2026, na véspera da Conferência Mundial de Inteligência Artificial (WAIC), 29 países assinaram em Xangai o acordo que cria a Organização Mundial de Cooperação em IA, conhecida pela sigla em inglês WAICO. O Brasil está entre os signatários, segundo o ${a('https://english.shanghai.gov.cn/en-WAICHighlights/20260717/bf06ab51a50a43a58e1d1c63855df461.html', 'governo de Xangai')}, a ${a('https://www.caixinglobal.com/2026-07-17/china-launches-shanghai-based-ai-governance-body-with-29-founding-nations-102465524.html', 'Caixin')} e o ${a('https://thenextweb.com/news/china-world-ai-cooperation-organization-waico-signed', 'The Next Web')}.</p>
<h2>O que é a WAICO</h2>
<p>A entidade tem sede em Xangai e se propõe a promover cooperação internacional em inteligência artificial, com foco em desenvolvimento, padrões técnicos e acesso de países em desenvolvimento à tecnologia. A estrutura, o orçamento e as regras de funcionamento ainda dependem de definição pelos membros.</p>
<h2>A disputa com os Estados Unidos</h2>
<p>A criação da WAICO ocorre num momento em que Estados Unidos e China disputam influência sobre as regras globais da IA. Os EUA têm apostado em acordos com aliados e em controles de exportação de chips; a China busca atrair países do Sul Global para uma organização própria. Analistas divergem sobre se isso levará a blocos com regras diferentes.</p>
<h2>O Brasil</h2>
<p>A participação brasileira como membro fundador coloca o país em uma posição de diálogo com os dois lados, já que o Brasil também participa de fóruns da ONU e de outros grupos multilaterais sobre o tema. O alcance prático da adesão dependerá dos compromissos que forem definidos pela organização.</p>`,
    fontes: [
      { url: 'https://english.shanghai.gov.cn/en-WAICHighlights/20260717/bf06ab51a50a43a58e1d1c63855df461.html', tipo: 'primária (governo de Xangai)', confirma: 'Assinatura do acordo da WAICO por 29 países em 16/07/2026.' },
      { url: 'https://www.caixinglobal.com/2026-07-17/china-launches-shanghai-based-ai-governance-body-with-29-founding-nations-102465524.html', tipo: 'imprensa', confirma: 'Sede em Xangai e 29 países fundadores.' },
      { url: 'https://thenextweb.com/news/china-world-ai-cooperation-organization-waico-signed', tipo: 'imprensa especializada', confirma: 'Criação da WAICO e signatários.' },
    ],
    evidencias: [
      'Data, local, número de países e adesão brasileira confirmados (governo de Xangai, Caixin, The Next Web).',
      'Retirado o número do AI Index (US$ 285,9 bi), não conferido.',
      'Retiradas comparações de capacidade tecnológica entre EUA e China sem fonte.',
      'Crédito "Postimages" e imagem do corpo com "Unsplash / CC0" retirados.',
    ],
    naoVerificadas: ['Comunicado do Itamaraty sobre a adesão do Brasil (não localizado nesta revisão).'],
    nota: 'Correção: incluímos a data e as fontes oficiais da criação da WAICO, retiramos um dado de investimento que não pôde ser conferido e corrigimos o crédito da imagem, que citava o serviço de hospedagem em vez do autor.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do horizonte de Xangai re-hospedada no Postimages, com crédito "Postimages"; o nome do arquivo sugere origem em banco de imagens, não confirmada.',
      proposta: 'Identificar a origem da foto (o nome sugere banco de imagens gratuito) e creditar o autor, ou usar foto oficial da WAIC.',
      licenca: LICENCA.postimg,
      larguraMinima: 1200,
      alt: 'Horizonte de Pudong, em Xangai, à beira do rio Huangpu',
      legenda: 'A WAICO terá sede em Xangai.',
      credito: 'A definir conforme a origem identificada',
    },
    linksInternos: [
      { slug: 'onu-dialogo-global-governanca-ia-genebra-brasil', ancora: 'o Diálogo Global sobre Governança da IA, da ONU' },
      { slug: 'usa-china-ia', ancora: 'a disputa entre EUA e China pela IA' },
      { slug: 'trump-assina-decreto-ia', ancora: 'o decreto de Trump sobre inteligência artificial' },
    ],
  },
  {
    slug: 'medicina-espacial-astronautas-realizam-exame-raio-x-orbita',
    recomendacao: 'corrigir',
    justificativa: 'O fato é verdadeiro e relevante, mas o texto não nomeia o estudo, a revista e as instituições corretas, cita participação canadense sem fonte e usa capa de origem desconhecida.',
    diagnostico: [
      'Não informa que as imagens são de 2025 (missão Fram2, lançada em 31/03/2025) e que o estudo foi divulgado em julho de 2026.',
      'Cita "pesquisadores americanos e canadenses"; as fontes citam Stanford, UC San Diego, MIT e Mayo Clinic.',
      'Meta description com "revolucionando".',
      'Capa do Postimages com crédito "Postimages" em imagem aparentemente conceitual.',
    ],
    title: 'Primeiros raios-X de pessoas em órbita são publicados em estudo na Radiology',
    seoTitle: 'Primeiros raios-X de humanos no espaço: o estudo da missão Fram2',
    excerpt: 'Astronautas da missão privada Fram2, lançada em março de 2025, fizeram as primeiras radiografias diagnósticas de seres humanos em órbita. O estudo, liderado por pesquisadora de Stanford, foi publicado na Radiology e divulgado em julho de 2026.',
    metaDescription: 'Estudo na Radiology descreve os primeiros raios-X de humanos em órbita, feitos na missão Fram2 em 2025. Veja como foi o teste e o que ele permite.',
    tags: ['medicina espacial', 'raio-X', 'Fram2', 'SpaceX', 'saúde'],
    content: `<p>Astronautas da missão privada Fram2, da SpaceX, fizeram as primeiras radiografias diagnósticas de seres humanos em órbita. O resultado foi publicado na revista Radiology no estudo "SpaceXray" e divulgado em 14 de julho de 2026 pela ${a('https://www.rsna.org/media/press/2026/2663', 'Sociedade Radiológica da América do Norte (RSNA)')}.</p>
<h2>A missão</h2>
<p>A Fram2 foi lançada em 31 de março de 2025 e foi a primeira missão tripulada a sobrevoar os polos da Terra. Durante o voo, a tripulação usou um aparelho portátil de raios-X para obter imagens de partes do corpo dos próprios astronautas. As imagens podem ser vistas na ${a('https://www.scientificamerican.com/article/see-the-first-x-rays-of-humans-taken-in-space/', 'Scientific American')}.</p>
<h2>Quem fez o estudo</h2>
<p>A pesquisa foi liderada por Sheyna Gifford, da Universidade Stanford, com participação de pesquisadores da Universidade da Califórnia em San Diego, do MIT e da Mayo Clinic, segundo o comunicado da RSNA.</p>
<h2>Por que importa</h2>
<p>Até então, a principal ferramenta de imagem médica em voos espaciais era o ultrassom. A radiografia permite avaliar fraturas e outros problemas que o ultrassom não mostra bem. Em missões longas à Lua ou a Marte, em que o retorno rápido à Terra é impossível, a capacidade de fazer diagnósticos a bordo pode ser decisiva.</p>
<h2>Limites</h2>
<p>O teste envolveu poucas imagens e uma tripulação pequena. Ainda é preciso avaliar a proteção contra radiação, o tamanho e o consumo dos equipamentos e o treinamento necessário para usá-los em missões futuras.</p>`,
    fontes: [
      { url: 'https://www.rsna.org/media/press/2026/2663', tipo: 'primária (RSNA)', confirma: 'Estudo SpaceXray na Radiology, divulgado em 14/07/2026, liderado por Sheyna Gifford (Stanford); instituições participantes.' },
      { url: 'https://www.scientificamerican.com/article/see-the-first-x-rays-of-humans-taken-in-space/', tipo: 'divulgação científica', confirma: 'Primeiros raios-X de humanos no espaço, na missão Fram2.' },
    ],
    evidencias: [
      'Estudo, revista, data de divulgação e liderança confirmados (RSNA).',
      'Missão Fram2 lançada em 31/03/2025 (checagem da Fase 5).',
      'Instituições corrigidas: Stanford, UC San Diego, MIT e Mayo Clinic; retirada a menção a pesquisadores canadenses.',
      'Retirada a seção sobre o papel futuro da IA, sem fonte.',
      'Capa do Postimages e imagens com "Unsplash / CC0" retiradas da proposta.',
    ],
    naoVerificadas: [],
    nota: 'Correção: incluímos o nome do estudo, a revista e as instituições participantes e retiramos a menção a pesquisadores canadenses, que não consta das fontes. Também informamos que as radiografias foram feitas na missão Fram2, em 2025.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Imagem re-hospedada no Postimages ("amo-web-page-photo.jpg"), com crédito "Postimages"; parece imagem conceitual, de origem não identificada.',
      proposta: 'Usar imagem da missão Fram2 ou do estudo divulgada pela RSNA ou pela SpaceX, com crédito, após conferir os termos.',
      licenca: `${LICENCA.postimg} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Radiografia feita a bordo da cápsula Dragon durante a missão Fram2',
      legenda: 'As radiografias foram feitas em 2025, durante a missão Fram2.',
      credito: 'A definir conforme a origem (ex.: RSNA/Radiology)',
    },
    linksInternos: [
      { slug: 'implante-duplo-bypass-neural-tetraplegia-northwell', ancora: 'o implante que devolveu movimento a um paciente com tetraplegia' },
      { slug: 'fda-autoriza-robo-coleta-sangue-aletta-vitestro', ancora: 'o robô de coleta de sangue autorizado pela FDA' },
      { slug: 'spacex-contrato-bilionario-forca-espacial-eua', ancora: 'o contrato da SpaceX com a Força Espacial' },
    ],
  },
  {
    slug: 'android-12-novas-armas-golpes-roubo-celular-pix',
    recomendacao: 'reescrever',
    justificativa: 'O título promete "12 armas" e uma proteção contra "Pix falso" que o Google não anunciou; o resumo está vazio; a URL da capa tem "&amp;". O conteúdo útil (proteções do Android 17 e piloto no Brasil) é reorganizado com base nos posts oficiais.',
    diagnostico: [
      'Título com "12 novas armas" (contagem do próprio texto) e "Pix falso" (o Google não menciona Pix).',
      'Resumo vazio no banco.',
      'Recurso de ocultar códigos por até três horas sem fonte oficial.',
      'URL da capa gravada com "&amp;" e três imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Android 17 amplia proteções contra golpes e roubo de celular, com piloto no Brasil',
    seoTitle: 'Android 17: novas proteções contra golpes e roubo de celular',
    excerpt: 'O Google anunciou novas proteções do Android 17 contra golpes por telefone e roubo de aparelhos, com testes começando pelo Brasil. Entre elas está a verificação de ligações de bancos parceiros. Veja o que foi anunciado oficialmente.',
    metaDescription: 'Android 17 traz proteções contra golpes e roubo de celular, com piloto no Brasil e verificação de chamadas de bancos. Veja o que o Google anunciou.',
    tags: ['Android 17', 'Google', 'segurança', 'golpes', 'roubo de celular'],
    content: `<p>O Google anunciou em maio de 2026 um pacote de proteções de segurança e privacidade para o Android 17, com foco em golpes por telefone e roubo de celulares. Parte dos recursos começa a ser testada no Brasil, segundo o ${a('https://blog.google/security/whats-new-in-android-security-privacy-2026/', 'blog de segurança do Google')} e o ${a('https://blog.google/intl/pt-br/produtos/android-chrome-play/novas-protecoes-contra-roubo-e-fraude-comecando-pelo-brasil/', 'blog do Google Brasil')}.</p>
<h2>Ligações de bancos verificadas</h2>
<p>Um dos recursos integra o sistema a aplicativos de bancos parceiros para ajudar a identificar chamadas falsas feitas em nome do banco. Entre os bancos citados no anúncio brasileiro estão Itaú e Nubank. O alvo é a "falsa central", golpe em que criminosos se passam pelo banco para obter senhas ou induzir transferências. Os detalhes de funcionamento variam conforme o banco e o aparelho e estão descritos nos posts do Google.</p>
<h2>Proteções contra roubo</h2>
<p>O pacote também amplia as proteções contra roubo de aparelhos e de dados e reforça controles de privacidade, como o acesso de aplicativos à localização e aos contatos, de acordo com o Google e com o ${a('https://www.bleepingcomputer.com/news/security/android-17-to-expand-banking-scam-call-and-privacy-protections/', 'BleepingComputer')}. A lista completa e a disponibilidade de cada recurso estão nos anúncios oficiais.</p>
<h2>Códigos de verificação</h2>
<p>Segundo a ${a('https://www.helpnetsecurity.com/2026/05/13/google-android-security-2026/', 'Help Net Security')}, o sistema também passa a ocultar códigos de verificação de uso único por até três horas em determinadas situações, para dificultar que golpistas os capturem. Esse detalhe não foi localizado nos posts oficiais do Google.</p>
<h2>O que fazer agora</h2>
<p>Os recursos chegam de forma gradual e dependem do modelo do aparelho e da versão do sistema. Independentemente disso, valem as regras básicas: bancos não pedem senhas nem códigos por telefone, e, em caso de dúvida, o cliente deve desligar e ligar para o número oficial do banco.</p>`,
    fontes: [
      { url: 'https://blog.google/security/whats-new-in-android-security-privacy-2026/', tipo: 'primária (Google)', confirma: 'Proteções do Android 17 contra golpes e roubo (maio de 2026).' },
      { url: 'https://blog.google/intl/pt-br/produtos/android-chrome-play/novas-protecoes-contra-roubo-e-fraude-comecando-pelo-brasil/', tipo: 'primária (Google Brasil)', confirma: 'Piloto no Brasil e bancos parceiros.' },
      { url: 'https://www.bleepingcomputer.com/news/security/android-17-to-expand-banking-scam-call-and-privacy-protections/', tipo: 'imprensa especializada', confirma: 'Proteções contra chamadas falsas de bancos e de privacidade.' },
      { url: 'https://www.helpnetsecurity.com/2026/05/13/google-android-security-2026/', tipo: 'imprensa especializada (secundária)', confirma: 'Ocultação de códigos por até três horas (não confirmada em post oficial).' },
    ],
    evidencias: [
      'Proteções e piloto no Brasil confirmados nos posts do Google (maio de 2026).',
      'Título sem "12 armas"; retirada a menção a "Pix falso", que o Google não fez.',
      'Recurso das três horas atribuído à Help Net Security e marcado como não confirmado em fonte oficial.',
      'Retiradas seções com detalhes técnicos não conferidos nesta revisão (criptografia pós-quântica, selo de autenticidade, isolamento por hardware, tempos de espera de senha); o texto remete à lista oficial.',
      'URL da capa com "&amp;" e imagens com "Unsplash / CC0" a corrigir.',
    ],
    naoVerificadas: ['Ocultação de códigos de verificação por até três horas (atribuída à Help Net Security).'],
    nota: 'Correção: o título e o texto foram revistos com base nos anúncios oficiais do Google. Retiramos a contagem de "12 recursos" e a menção a proteção específica contra "Pix falso", que não constam dos anúncios, e incluímos links para as fontes.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1563986768609-322da13575f3) com "&amp;" gravado na URL e w=800.',
      proposta: 'Corrigir a URL, servir a foto com 1200 px ou mais e creditar o fotógrafo, ou usar imagem oficial do Google.',
      licenca: `${LICENCA.unsplash} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Celular Android com alerta de segurança na tela',
      legenda: 'O Android 17 traz proteções contra golpes por telefone e roubo de aparelhos.',
      credito: 'A definir conforme a origem aprovada',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'apple-corrige-falha-imageio-iphone-spyware', ancora: 'a correção de segurança da Apple no iPhone' },
      { slug: 'google-lanca-pixel-11-tensor-g6-gemini', ancora: 'o lançamento do Pixel 11' },
      { slug: '5-funcoes-samsung', ancora: 'recursos dos celulares Samsung' },
    ],
  },
];
