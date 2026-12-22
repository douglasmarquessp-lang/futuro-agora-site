// Fase 5.1 — lote 06, artigos 56 a 60. Proposta para aprovação: nada aqui altera o banco.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos2 = [
  {
    slug: 'gta-6-vazamentos-gameplay-take-two-justica',
    recomendacao: 'corrigir',
    justificativa: 'Os pedidos judiciais estão confirmados; o texto precisa do contexto pós-lançamento (o jogo saiu em 19/11/2026), corrigir um erro de crase e um link interno com preço desatualizado, e trocar a foto genérica.',
    diagnostico: [
      'Título "Batalha judicial... vai à Justiça contra Microsoft e Discord": as intimações pedem dados para identificar o vazador, não são ações contra as empresas.',
      'Contexto "às vésperas do lançamento" desatualizado; o jogo foi lançado em 19/11/2026.',
      'Erro de crase ("vazaram as vésperas") e link interno com "preço de $80 dólares" (o preço é US$ 79,99).',
      'Imagens com "Unsplash / CC0"; capa genérica de cidade.',
    ],
    title: 'Take-Two pede à Justiça dados da Microsoft e do Discord para identificar autor de vazamentos de GTA 6',
    seoTitle: 'GTA 6: Take-Two intima Microsoft e Discord para achar vazador',
    excerpt: 'Em 20 de agosto de 2026, a Take-Two pediu à Justiça de Nova York intimações para que a Microsoft, dona do GitHub, e o Discord informem dados sobre "CyberLeek", apontado como autor de vazamentos de vídeos de GTA 6. O jogo foi lançado em novembro.',
    metaDescription: 'Em 20/08/2026, a Take-Two pediu intimações à Microsoft (GitHub) e ao Discord para identificar o autor de vazamentos de GTA 6. Veja o caso e o desfecho.',
    tags: ['GTA 6', 'Take-Two', 'Rockstar Games', 'vazamentos', 'Justiça'],
    content: `<p>A Take-Two Interactive, dona da Rockstar Games, protocolou em 20 de agosto de 2026, no Tribunal Federal do Distrito Sul de Nova York, pedidos de intimação (subpoenas) para que a Microsoft, dona do GitHub, e o Discord forneçam informações sobre o usuário "CyberLeek". Ele é apontado como responsável pela divulgação de vídeos de gameplay de Grand Theft Auto VI antes do lançamento, segundo a ${a('https://videogameschronicle.com/news/take-two-files-subpoenas-to-microsoft-and-discord-in-hunt-for-gta-6-leaker/', 'VGC')} e o ${a('https://www.windowscentral.com/gaming/microsoft-has-been-served-a-court-subpoena-by-take-two-over-grand-theft-auto-6', 'Windows Central')}. O prazo de resposta indicado nos documentos era 4 de setembro.</p>
<h2>O que é uma intimação desse tipo</h2>
<p>A intimação não é um processo contra a Microsoft ou o Discord. É um pedido para que as plataformas entreguem dados que ajudem a identificar quem publicou o material. Com a identificação, a empresa pode decidir que medidas tomar contra o responsável.</p>
<h2>Os vazamentos</h2>
<p>Os vídeos circularam em agosto, e novas gravações continuaram a aparecer mesmo depois dos pedidos, de acordo com a ${a('https://www.gamesradar.com/games/grand-theft-auto/to-obtain-the-identity-of-gta-6-leaker-rockstar-parent-take-two-subpoenas-microsoft-and-discord-as-yet-more-gameplay-footage-is-posted/', 'GamesRadar')}. A Rockstar já havia enfrentado um grande vazamento de GTA 6 em 2022.</p>
<h2>O lançamento</h2>
<p>GTA 6 foi lançado em 19 de novembro de 2026, por US$ 79,99 nos Estados Unidos. O resultado das intimações e a eventual identificação de "CyberLeek" não haviam sido divulgados nas fontes consultadas.</p>`,
    fontes: [
      { url: 'https://videogameschronicle.com/news/take-two-files-subpoenas-to-microsoft-and-discord-in-hunt-for-gta-6-leaker/', tipo: 'imprensa especializada', confirma: 'Pedidos de intimação em 20/08/2026; tribunal; prazo até 04/09.' },
      { url: 'https://www.windowscentral.com/gaming/microsoft-has-been-served-a-court-subpoena-by-take-two-over-grand-theft-auto-6', tipo: 'imprensa especializada', confirma: 'Intimação à Microsoft (GitHub).' },
      { url: 'https://www.gamesradar.com/games/grand-theft-auto/to-obtain-the-identity-of-gta-6-leaker-rockstar-parent-take-two-subpoenas-microsoft-and-discord-as-yet-more-gameplay-footage-is-posted/', tipo: 'imprensa especializada', confirma: 'Novas gravações após os pedidos.' },
    ],
    evidencias: [
      'Data, tribunal, empresas e prazo confirmados (VGC, Windows Central, GamesRadar).',
      'Título deixa de dizer que a Take-Two foi "à Justiça contra" as empresas.',
      'Lançamento em 19/11/2026 por US$ 79,99 conforme a checagem do lote 03.',
      'Retirada a descrição do conteúdo dos vídeos vazados.',
      'Erro de crase e link interno com preço desatualizado corrigidos.',
    ],
    naoVerificadas: ['Desfecho das intimações e identificação de "CyberLeek" (não localizados).'],
    nota: 'Correção: ajustamos o título para deixar claro que a Take-Two pediu dados à Microsoft e ao Discord para identificar o autor dos vazamentos, sem processar as empresas. Atualizamos o texto com o lançamento do jogo, em 19 de novembro de 2026, e incluímos links para as fontes.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1514565131-fce0801e5785) com w=800, imagem genérica de cidade.',
      proposta: 'Usar arte oficial de GTA 6 do site de imprensa da Rockstar, com crédito "Divulgação/Rockstar Games", após conferir os termos.',
      licenca: `${LICENCA.imprensa} Atual: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Arte oficial de Grand Theft Auto VI',
      legenda: 'GTA 6 foi lançado em 19 de novembro de 2026.',
      credito: 'Divulgação/Rockstar Games',
    },
    linksInternos: [
      { slug: 'gta-6-data-lancamento-preco-tudo-que-se-sabe', ancora: 'o lançamento de GTA 6 por US$ 79,99' },
      { slug: 'gta-6-jogo-do-ano-the-game-awards-2026', ancora: 'GTA 6 no The Game Awards 2026' },
      { slug: 'xbox-demissoes-3200-cortes-ocultos-estudios-vendidos', ancora: 'a reestruturação do Xbox' },
    ],
  },
  {
    slug: 'nasa-fotografa-cratera-falcon-9-lua',
    recomendacao: 'corrigir',
    justificativa: 'Os fatos estão confirmados pela NASA; o crédito atribui as imagens ao JPL e à hospedagem, quando são da NASA/Goddard e da Arizona State University.',
    diagnostico: [
      'Crédito "NASA/JPL-Caltech / Postimages"; as imagens do LRO são NASA/GSFC/Arizona State University.',
      'Datas das imagens (11 e 12/08/2026) e confirmação da previsão pela sonda Danuri ausentes.',
      'Link para a página da NASA ausente.',
      'Duas imagens com "Unsplash / CC0".',
    ],
    title: 'Sonda da NASA fotografa cratera deixada por estágio do Falcon 9 na Lua',
    seoTitle: 'LRO fotografa cratera de 18 m deixada por Falcon 9 na Lua',
    excerpt: 'O estágio superior do Falcon 9 que lançou a missão Blue Ghost 1, em janeiro de 2025, atingiu a Lua em 5 de agosto de 2026. A sonda LRO, da NASA, fotografou a cratera, com cerca de 18 metros de diâmetro, em 11 e 12 de agosto.',
    metaDescription: 'A sonda LRO fotografou em agosto de 2026 a cratera de cerca de 18 m deixada na Lua pelo estágio do Falcon 9 que lançou a Blue Ghost 1. Veja os detalhes.',
    tags: ['Lua', 'NASA', 'LRO', 'SpaceX', 'detritos espaciais'],
    content: `<p>O estágio superior do foguete Falcon 9 que lançou a missão Blue Ghost 1, da Firefly Aerospace, em janeiro de 2025, atingiu a superfície da Lua em 5 de agosto de 2026. A sonda Lunar Reconnaissance Orbiter (LRO), da NASA, fotografou a cratera resultante em 11 e 12 de agosto, segundo a ${a('https://science.nasa.gov/solar-system/moon/nasas-lro-images-falcon-9-crater-on-moon-learns-new-details/', 'NASA')}.</p>
<h2>O que as imagens mostram</h2>
<p>A cratera tem cerca de 18 metros (60 pés) de diâmetro, segundo a NASA. As imagens também estão na galeria da ${a('https://www.planetary.org/space-images/lro-images-of-spacex-falcon-9-impact-crater-on-the-moon', 'Planetary Society')}.</p>
<h2>A previsão do impacto</h2>
<p>O local e o horário do impacto haviam sido previstos com base no rastreamento do estágio, e a previsão foi confirmada com a ajuda da sonda sul-coreana Danuri, que também orbita a Lua.</p>
<h2>Por que importa</h2>
<p>Estágios de foguetes abandonados em órbitas altas podem acabar atingindo a Lua. Com o aumento das missões lunares, rastrear esses objetos e estudar os impactos ajuda a entender o problema dos detritos espaciais além da órbita terrestre e a calibrar modelos de formação de crateras.</p>`,
    fontes: [
      { url: 'https://science.nasa.gov/solar-system/moon/nasas-lro-images-falcon-9-crater-on-moon-learns-new-details/', tipo: 'primária (NASA)', confirma: 'Impacto em 05/08/2026; imagens de 11 e 12/08; cratera de cerca de 18 m; confirmação pela Danuri; crédito NASA/GSFC/ASU.' },
      { url: 'https://www.planetary.org/space-images/lro-images-of-spacex-falcon-9-impact-crater-on-the-moon', tipo: 'divulgação científica', confirma: 'Imagens do LRO da cratera.' },
    ],
    evidencias: [
      'Datas, tamanho e origem do estágio confirmados pela NASA.',
      'Crédito corrigido para NASA/Goddard/Arizona State University.',
      'Retirados detalhes de uma "caçada internacional" não conferidos nesta revisão; mantida apenas a confirmação pela Danuri.',
      'Imagens com "Unsplash / CC0" e crédito com hospedagem retirados.',
    ],
    naoVerificadas: [],
    nota: 'Correção: o crédito das imagens foi corrigido para NASA/Goddard/Arizona State University; a versão anterior citava o JPL e o serviço de hospedagem. Incluímos as datas do impacto e das imagens, com link para a NASA.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'GIF da NASA (assets.science.nasa.gov, "NASA_LRO_Falcon9impact_2026_GIF.gif") servido da origem; a capa já é a imagem correta, mas o crédito está errado.',
      proposta: 'Manter a imagem da origem e corrigir o crédito para NASA/Goddard/Arizona State University; para a capa, preferir uma versão estática (JPG/PNG) da mesma página, com 1200 px ou mais, porque GIFs animados não são indicados para miniaturas.',
      licenca: LICENCA.nasa,
      larguraMinima: 1200,
      alt: 'Imagens da sonda LRO mostrando a superfície lunar antes e depois do impacto do estágio do Falcon 9',
      legenda: 'A cratera tem cerca de 18 metros de diâmetro.',
      credito: 'NASA/Goddard/Arizona State University',
    },
    linksInternos: [
      { slug: 'spacex-contrato-bilionario-forca-espacial-eua', ancora: 'o contrato da SpaceX com a Força Espacial' },
      { slug: 'amazon-leo-lancamento-comercial-satelites-starlink', ancora: 'a constelação Amazon Leo' },
      { slug: 'nasa-voyager-2-big-bang-energia', ancora: 'a manobra que prolongou a Voyager 2' },
    ],
  },
  {
    slug: 'nevada-aprova-robotaxis-tesla-waymo-uber-las-vegas',
    recomendacao: 'corrigir',
    justificativa: 'A aprovação está confirmada pelo governo de Nevada; o título fala em "milhares de robotáxis" quando os números são tetos de frota, e falta o comunicado oficial.',
    diagnostico: [
      'Título "aprova milhares de robotáxis": os números são tetos; a Tesla disse que espera chegar a cerca de 2.500 de 5.000.',
      'Superlativo "uma das maiores aprovações já concedidas" sem fonte.',
      'Comunicado do governo de Nevada sem link; a Uber aparece como Aviari Services.',
      'Imagens com "Unsplash / CC0".',
    ],
    title: 'Nevada autoriza Tesla, Waymo e Uber a operar robotáxis pagos na região de Las Vegas',
    seoTitle: 'Nevada autoriza robotáxis da Tesla, Waymo e Uber em Las Vegas',
    excerpt: 'Em 20 de agosto de 2026, a Autoridade de Transporte de Nevada aprovou por unanimidade permissões para robotáxis pagos da Tesla, da Waymo e da Uber em Clark County, que inclui Las Vegas. Os números são tetos de frota.',
    metaDescription: 'Nevada aprovou em 20/08/2026 robotáxis pagos da Tesla (até 5 mil), Waymo e Uber (até mil cada) na região de Las Vegas. Os números são tetos de frota.',
    tags: ['robotáxis', 'Tesla', 'Waymo', 'Uber', 'carros autônomos'],
    content: `<p>A Autoridade de Transporte de Nevada aprovou por unanimidade, em 20 de agosto de 2026, permissões para que Tesla, Waymo e Uber operem serviços pagos de robotáxi em Clark County, região que inclui Las Vegas. O ${a('https://www.business.nv.gov/news-media/press-releases/2026/ntata/nevada-transportation-authority-approves-autonomous-vehicle-network-applications-for-tesla-waymo-and-aviari/', 'comunicado do governo de Nevada')} cita a Uber pelo nome da empresa que a representa no processo, Aviari Services.</p>
<h2>Os limites de frota</h2>
<p>A Tesla pode operar até 5 mil veículos. Waymo e Uber, esta com veículos da Motional e da Zoox, têm teto de mil veículos cada, segundo o ${a('https://techcrunch.com/2026/08/20/tesla-uber-and-waymo-all-get-the-ok-to-operate-thousands-of-robotaxis-in-nevada/', 'TechCrunch')}. Os números são limites máximos, não frotas em operação: na reunião, a Tesla afirmou que espera chegar a cerca de 2.500 veículos, de acordo com a ${a('https://insideevs.com/news/805700/nevada-robotaxi-permits-tesla-waymo-uber-paid-rides/', 'InsideEVs')}.</p>
<h2>A reação</h2>
<p>Taxistas e motoristas da região se manifestaram contra as permissões durante o processo. A autorização também mantém o debate sobre a segurança dos veículos autônomos e a responsabilidade em caso de acidentes.</p>
<h2>Por que importa</h2>
<p>Las Vegas, com grande fluxo de turistas, é um dos mercados em que as empresas de robotáxi buscam expandir. A expansão em Nevada se soma às operações das empresas em outros estados e amplia a escala dos testes comerciais desses serviços.</p>`,
    fontes: [
      { url: 'https://www.business.nv.gov/news-media/press-releases/2026/ntata/nevada-transportation-authority-approves-autonomous-vehicle-network-applications-for-tesla-waymo-and-aviari/', tipo: 'primária (governo de Nevada)', confirma: 'Aprovação de Tesla, Waymo e Aviari (Uber).' },
      { url: 'https://techcrunch.com/2026/08/20/tesla-uber-and-waymo-all-get-the-ok-to-operate-thousands-of-robotaxis-in-nevada/', tipo: 'imprensa especializada', confirma: 'Aprovação unânime em 20/08/2026; tetos de 5 mil e mil.' },
      { url: 'https://insideevs.com/news/805700/nevada-robotaxi-permits-tesla-waymo-uber-paid-rides/', tipo: 'imprensa especializada', confirma: 'Tesla espera cerca de 2.500 veículos.' },
    ],
    evidencias: [
      'Aprovação, data, empresas e tetos confirmados (governo de Nevada, TechCrunch).',
      'Ressalva da Tesla sobre o teto incluída (InsideEVs).',
      'Título sem "milhares de robotáxis"; superlativo retirado.',
      'Oposição dos taxistas mencionada conforme a checagem da Fase 5, sem citações não conferidas.',
      'Imagens com "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: [],
    nota: 'Correção: esclarecemos que os números de veículos aprovados em Nevada são tetos de frota, e não frotas em operação, retiramos um superlativo sem fonte e incluímos o link para o comunicado oficial de 20 de agosto de 2026.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1549317661-bd32c8ce0db2) com w=800, carro genérico.',
      proposta: 'Manter a foto com 1200 px ou mais e crédito do fotógrafo, ou usar foto oficial de divulgação de uma das empresas.',
      licenca: `${LICENCA.unsplash} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Carro em uma avenida urbana à noite',
      legenda: 'Nevada autorizou robotáxis pagos na região de Las Vegas.',
      credito: 'Foto: [nome do fotógrafo]/Unsplash (conferir na página da foto)',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'revolucao-agentes-autonomo', ancora: 'os agentes autônomos' },
      { slug: 'ia-elimina-empregos', ancora: 'o impacto da automação no emprego' },
      { slug: 'modelos-ia-openai-anthropic-escapam-testes-seguranca', ancora: 'os testes de segurança de sistemas autônomos de IA' },
    ],
  },
  {
    slug: 'google-lanca-gemini-3-7-flash-codigo-agentes',
    recomendacao: 'corrigir',
    justificativa: 'O lançamento está confirmado no blog do Google; falta o prazo do preço promocional (até 31/12/2026) e os valores seguintes, além do link oficial.',
    diagnostico: [
      'Preço promocional sem prazo; vale até 31/12/2026, depois sobe para US$ 1,50 por milhão de tokens de entrada e US$ 7,50 de saída.',
      'Post oficial sem link; data (13/08/2026) ausente.',
      'Ganhos de desempenho "segundo a própria Google" sem números conferidos.',
      'Imagens com "Unsplash / CC0".',
    ],
    title: 'Google lança Gemini 3.7 Flash com foco em código e agentes',
    seoTitle: 'Gemini 3.7 Flash: Google foca em código e agentes',
    excerpt: 'O Google lançou em 13 de agosto de 2026 o Gemini 3.7 Flash, três semanas depois do 3.6 Flash, com foco em programação e agentes. O preço promocional vale até 31 de dezembro de 2026.',
    metaDescription: 'O Google lançou o Gemini 3.7 Flash em 13/08/2026, com foco em código e agentes. O preço promocional vale até 31/12/2026; veja os valores seguintes.',
    tags: ['Google', 'Gemini', 'modelos de IA', 'programação', 'agentes de IA'],
    content: `<p>O Google lançou em 13 de agosto de 2026 o Gemini 3.7 Flash, modelo de inteligência artificial com foco em programação e em agentes, sistemas que executam tarefas em várias etapas. O anúncio foi feito por Tulsee Doshi, diretora sênior de gestão de produtos, no ${a('https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/', 'blog oficial do Google')}, três semanas depois do lançamento do Gemini 3.6 Flash. A ${a('https://9to5google.com/2026/08/13/gemini-3.7-flash-launch/', '9to5Google')} e a ${a('https://siliconangle.com/2026/08/13/google-launches-gemini-3-7-flash-coding-ai-agent-projects/', 'SiliconANGLE')} também cobriram o lançamento.</p>
<h2>A linha Flash</h2>
<p>Os modelos Flash são a linha do Gemini voltada a equilibrar desempenho e custo, usada em aplicações com grande volume de pedidos. O Google afirma que o 3.7 Flash melhora o desempenho em tarefas de código e de agentes em relação à versão anterior; os números de cada teste estão no anúncio oficial.</p>
<h2>Preço</h2>
<p>O modelo foi lançado com preço introdutório válido até 31 de dezembro de 2026. Depois disso, passa a custar US$ 1,50 por milhão de tokens de entrada e US$ 7,50 por milhão de tokens de saída, segundo a ${a('https://www.infoworld.com/article/4209622/google-cuts-gemini-3-7-flash-prices-as-enterprise-ai-economics-diverge-and-pro-cadence-slows.html', 'InfoWorld')}.</p>
<h2>Por que importa</h2>
<p>O intervalo de três semanas entre duas versões mostra a velocidade de substituição dos modelos de IA. Para empresas que usam esses modelos, isso exige acompanhar mudanças de desempenho e de preço com frequência.</p>`,
    fontes: [
      { url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/', tipo: 'primária (Google)', confirma: 'Lançamento em 13/08/2026; foco em código e agentes; três semanas após o 3.6 Flash.' },
      { url: 'https://9to5google.com/2026/08/13/gemini-3.7-flash-launch/', tipo: 'imprensa especializada', confirma: 'Cobertura do lançamento.' },
      { url: 'https://siliconangle.com/2026/08/13/google-launches-gemini-3-7-flash-coding-ai-agent-projects/', tipo: 'imprensa especializada', confirma: 'Cargo de Tulsee Doshi.' },
      { url: 'https://www.infoworld.com/article/4209622/google-cuts-gemini-3-7-flash-prices-as-enterprise-ai-economics-diverge-and-pro-cadence-slows.html', tipo: 'imprensa especializada', confirma: 'Preço introdutório até 31/12/2026 e valores seguintes.' },
    ],
    evidencias: [
      'Lançamento, data e foco confirmados no blog do Google.',
      'Prazo do preço promocional e valores seguintes incluídos (InfoWorld).',
      'Retirados números de desempenho, a integração com o "Gemini Spark" e detalhes de salvaguardas não conferidos nesta revisão.',
      'Imagens com "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: ['Integração com o "Gemini Spark" e novas salvaguardas citadas na versão anterior (retiradas; conferir no anúncio).'],
    nota: 'Atualização: incluímos o link para o anúncio oficial de 13 de agosto de 2026 e informamos que o preço promocional do Gemini 3.7 Flash vale até 31 de dezembro de 2026, com os valores que passam a valer depois.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Imagem do blog do Google (storage.googleapis.com, "gemini-3-7-flash.width-1300.png"), 1300 px, servida da origem.',
      proposta: 'Manter a imagem da origem com crédito "Divulgação/Google" se os termos permitirem a reprodução em cobertura jornalística.',
      licenca: LICENCA.imprensa,
      larguraMinima: 1200,
      alt: 'Imagem de divulgação do Gemini 3.7 Flash',
      legenda: 'O Gemini 3.7 Flash foi lançado em 13 de agosto de 2026.',
      credito: 'Divulgação/Google',
    },
    linksInternos: [
      { slug: 'corrida-alucinante-7-novos-modelos-ia-uma-semana', ancora: 'o ritmo de lançamentos de modelos de IA' },
      { slug: 'google-lanca-pixel-11-tensor-g6-gemini', ancora: 'o Pixel 11 com Gemini' },
      { slug: 'google-corta-acesso-da-meta-ao-gemini', ancora: 'o corte de acesso da Meta ao Gemini' },
    ],
  },
  {
    slug: 'fda-autoriza-robo-coleta-sangue-aletta-vitestro',
    recomendacao: 'corrigir',
    justificativa: 'A autorização está confirmada pela FDA, mas o título "sem intervenção humana" é incorreto: o uso exige supervisão de profissional treinado.',
    diagnostico: [
      'Título "sem intervenção humana" e meta description "sem intervenção manual": a FDA exige supervisão de profissional, que inicia cada sessão.',
      'Comunicado da FDA (19/08/2026) sem link; via De Novo não mencionada.',
      'Dados clínicos completos não publicados, ressalva ausente.',
      'Crédito "divulgação/Vitestro / Postimages" e imagens com "Unsplash / CC0".',
    ],
    title: 'FDA autoriza robô que faz coleta de sangue de forma autônoma, sob supervisão',
    seoTitle: 'FDA autoriza Aletta, robô de coleta de sangue sob supervisão',
    excerpt: 'A FDA autorizou em 19 de agosto de 2026 o Aletta, da holandesa Vitestro, primeiro robô que faz coleta de sangue de forma autônoma. O uso é para adultos, em ambiente ambulatorial, sob supervisão de um profissional treinado.',
    metaDescription: 'A FDA autorizou em 19/08/2026 o Aletta, da Vitestro, robô que coleta sangue de forma autônoma em adultos, sob supervisão de um profissional treinado.',
    tags: ['FDA', 'robótica médica', 'saúde', 'Vitestro', 'inovação'],
    content: `<p>A Food and Drug Administration (FDA), agência que regula medicamentos e dispositivos médicos nos Estados Unidos, autorizou em 19 de agosto de 2026 o Aletta, robô da empresa holandesa Vitestro que faz coleta de sangue de forma autônoma. É o primeiro dispositivo do tipo autorizado no país, segundo o ${a('https://fda.gov/news-events/press-announcements/fda-authorizes-first-its-kind-robotic-blood-draw-device', 'comunicado da FDA')}.</p>
<h2>As condições de uso</h2>
<p>A autorização, concedida pela via De Novo, destinada a dispositivos novos de risco baixo a moderado, vale para adultos em ambiente ambulatorial. O aparelho deve ser usado sob supervisão de um profissional treinado, que inicia cada sessão. Um flebotomista pode supervisionar até três aparelhos ao mesmo tempo. Michelle Tarver, diretora do Centro de Dispositivos e Saúde Radiológica da FDA, comentou a decisão no comunicado.</p>
<h2>Como funciona</h2>
<p>O robô localiza a veia com sensores de imagem e realiza a punção e a coleta de forma automatizada. A proposta é padronizar o procedimento e reduzir tentativas malsucedidas, de acordo com a ${a('https://medtechdive.com/news/vitestro-secures-fda-nod-for-robotic-blood-draw-device/828358', 'MedTech Dive')}.</p>
<h2>Limites</h2>
<p>Os dados clínicos completos que embasaram a autorização não foram publicados nas fontes consultadas. A adoção dependerá de custo, aceitação de pacientes e profissionais e desempenho em uso real.</p>`,
    fontes: [
      { url: 'https://fda.gov/news-events/press-announcements/fda-authorizes-first-its-kind-robotic-blood-draw-device', tipo: 'primária (FDA)', confirma: 'Autorização em 19/08/2026; adultos; ambulatorial; supervisão; até três aparelhos por flebotomista; declaração de Michelle Tarver.' },
      { url: 'https://medtechdive.com/news/vitestro-secures-fda-nod-for-robotic-blood-draw-device/828358', tipo: 'imprensa especializada', confirma: 'Via De Novo e funcionamento.' },
    ],
    evidencias: [
      'Autorização, data e condições confirmadas no comunicado da FDA.',
      'Título sem "sem intervenção humana".',
      'Ressalva sobre dados clínicos não publicados incluída (checagem da Fase 5).',
      'Retirados detalhes do histórico da Vitestro e números de testes não conferidos nesta revisão.',
      'Crédito com hospedagem e imagens com "Unsplash / CC0" retirados.',
    ],
    naoVerificadas: ['Detalhes técnicos de funcionamento (sensores) atribuídos à MedTech Dive; conferir no comunicado da empresa.'],
    nota: 'Correção: a versão anterior dizia que o robô coleta sangue sem intervenção humana. A autorização da FDA, de 19 de agosto de 2026, exige supervisão de um profissional treinado, que inicia cada sessão. Título e texto foram corrigidos, com link para o comunicado.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1516549655169-df83a0774514) com w=800, imagem genérica de ambiente hospitalar.',
      proposta: 'Usar foto oficial do Aletta da sala de imprensa da Vitestro, com crédito "Divulgação/Vitestro", após conferir os termos.',
      licenca: `${LICENCA.imprensa} Atual: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Robô Aletta, da Vitestro, em ambiente de coleta de sangue',
      legenda: 'O Aletta deve ser usado sob supervisão de um profissional treinado.',
      credito: 'Divulgação/Vitestro',
    },
    linksInternos: [
      { slug: 'implante-duplo-bypass-neural-tetraplegia-northwell', ancora: 'o implante que devolveu movimento a um paciente' },
      { slug: 'medicina-espacial-astronautas-realizam-exame-raio-x-orbita', ancora: 'os primeiros raios-X feitos em órbita' },
      { slug: 'cientistas-criam-material-muda-cor-toque-tato-robos', ancora: 'o sensor tátil para robôs' },
    ],
  },
];
