// Fase 5.1 — lote 07, artigos 61 a 65. Proposta para aprovação: nada aqui altera o banco.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos1 = [
  {
    slug: 'iceberg-manhattan-geleira-petermann-groenlandia',
    recomendacao: 'corrigir',
    justificativa: 'Os fatos estão confirmados pela ESA e o crédito da capa está correto; o problema é atribuir à ESA comparações históricas que vêm de outras fontes e não datar a ruptura.',
    diagnostico: [
      'Data da ruptura (04/08/2026) ausente.',
      'Meta description atribui à ESA a comparação "maior desde 2012", que aparece na Ocean News; outra comparação ("maior no Ártico desde 2020") é da Universidade de Ottawa.',
      'Espessura "até 150 metros" sem fonte conferida.',
      'Capa com crédito ESA/Copernicus correto (boa prática); duas imagens do corpo com "Unsplash / CC0".',
    ],
    title: 'Iceberg do tamanho de Manhattan se desprende da Geleira Petermann, na Groenlândia',
    seoTitle: 'Iceberg do tamanho de Manhattan se solta da Geleira Petermann',
    excerpt: 'Em 4 de agosto de 2026, um bloco de cerca de 76 km² se desprendeu da língua de gelo flutuante da Geleira Petermann, no noroeste da Groenlândia, segundo imagens do satélite Sentinel-1 divulgadas pela ESA.',
    metaDescription: 'Imagens do Sentinel-1, da ESA, mostram que um iceberg de cerca de 76 km² se desprendeu da Geleira Petermann, na Groenlândia, em 4 de agosto de 2026.',
    tags: ['Groenlândia', 'geleiras', 'ESA', 'Sentinel-1', 'mudanças climáticas'],
    content: `<p>Um bloco de gelo de cerca de 76 quilômetros quadrados, área comparável à da ilha de Manhattan, se desprendeu em 4 de agosto de 2026 da língua de gelo flutuante da Geleira Petermann, no noroeste da Groenlândia. O evento foi registrado pelo satélite Sentinel-1, do programa europeu Copernicus, e divulgado pela ${a('https://www.esa.int/ESA_Multimedia/Images/2026/08/Petermann_Glacier_calves_huge_iceberg', 'Agência Espacial Europeia (ESA)')}.</p>
<h2>Sinais antes da ruptura</h2>
<p>A deterioração do gelo já era visível nas imagens de 3 de agosto, véspera da ruptura. A ESA acompanha as fraturas da geleira desde 2019 com interferometria de radar, técnica que compara imagens de satélite para medir pequenos deslocamentos, como mostra outra ${a('https://www.esa.int/ESA_Multimedia/Images/2026/08/Sentinel-1_interferometry_highlights_fractures_of_Petermann_ice_tongue', 'publicação da agência')}.</p>
<h2>Um evento raro, mas não inédito</h2>
<p>A Petermann já havia perdido grandes blocos em 2010 e 2012. Segundo a ${a('https://oceannews.com/news/science-technology/sentinel-1-tracks-largest-petermann-glacier-calving-event-since-2012/', 'Ocean News')}, este é o maior desprendimento da geleira desde 2012. A ${a('https://www.uottawa.ca/research-innovation/news-all/greenland-glacier-break-creates-new-ice-island', 'Universidade de Ottawa')} descreveu o evento como o maior do tipo no Ártico desde 2020.</p>
<h2>Por que importa</h2>
<p>Línguas de gelo flutuantes funcionam como um freio para as geleiras. Quando elas perdem grandes áreas, o gelo em terra pode escoar mais rápido para o oceano, o que contribui para a elevação do nível do mar. Um único evento, porém, não basta para indicar tendência; isso depende de séries longas de observação.</p>`,
    fontes: [
      { url: 'https://www.esa.int/ESA_Multimedia/Images/2026/08/Petermann_Glacier_calves_huge_iceberg', tipo: 'primária (ESA)', confirma: 'Ruptura em 04/08/2026; cerca de 76 km²; deterioração visível em 03/08.' },
      { url: 'https://www.esa.int/ESA_Multimedia/Images/2026/08/Sentinel-1_interferometry_highlights_fractures_of_Petermann_ice_tongue', tipo: 'primária (ESA)', confirma: 'Monitoramento das fraturas desde 2019.' },
      { url: 'https://oceannews.com/news/science-technology/sentinel-1-tracks-largest-petermann-glacier-calving-event-since-2012/', tipo: 'imprensa especializada', confirma: 'Maior desprendimento da Petermann desde 2012.' },
      { url: 'https://www.uottawa.ca/research-innovation/news-all/greenland-glacier-break-creates-new-ice-island', tipo: 'universidade', confirma: 'Maior evento do tipo no Ártico desde 2020.' },
    ],
    evidencias: [
      'Data, área e monitoramento confirmados pela ESA.',
      'Comparações históricas atribuídas a cada fonte, e não à ESA.',
      'Espessura de até 150 metros retirada até conferência.',
      'Crédito da capa mantido (dados Copernicus Sentinel modificados, processados pela ESA).',
      'Imagens do corpo com "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: ['Espessura do iceberg (até 150 metros; retirada).'],
    nota: 'Correção: incluímos a data da ruptura (4 de agosto de 2026) e atribuímos as comparações históricas às fontes que as fizeram; a versão anterior as atribuía à ESA. Também incluímos links para as imagens da agência.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Imagem da ESA (esa.int, "Petermann_Glacier_calves_huge_iceberg_pillars.jpg") servida da origem, com crédito "dados Copernicus Sentinel modificados, processados pela ESA".',
      proposta: 'Manter a imagem e o crédito. Conferir na página da ESA a licença (em geral CC BY-SA 3.0 IGO) e a largura disponível.',
      licenca: LICENCA.esa,
      larguraMinima: 1200,
      alt: 'Imagem de radar do Sentinel-1 mostrando o iceberg separado da Geleira Petermann',
      legenda: 'O bloco de cerca de 76 km² se desprendeu em 4 de agosto de 2026.',
      credito: 'Contém dados Copernicus Sentinel modificados (2026), processados pela ESA',
    },
    linksInternos: [
      { slug: 'nasa-fotografa-cratera-falcon-9-lua', ancora: 'imagens de satélite da cratera na Lua' },
      { slug: 'cometa-interestelar-3i-atlas-descoberta-nasa', ancora: 'o cometa interestelar 3I/ATLAS' },
      { slug: 'doj-defende-turbinas-a-gas', ancora: 'o debate sobre energia e emissões' },
    ],
  },
  {
    slug: 'witcher-3-remastered-gratuito-switch-2-battlenet',
    recomendacao: 'corrigir',
    justificativa: 'O anúncio está confirmado; o texto fala de um lançamento futuro que já ocorreu (29/09/2026), não diz com clareza quem recebe o upgrade gratuito e credita a imagem à hospedagem.',
    diagnostico: [
      'Lançamento de 29/09/2026 tratado como futuro.',
      'Quem recebe o upgrade gratuito precisa ficar claro (donos do jogo nas plataformas qualificadas).',
      'Comunicado da CD Projekt Red sem link; expansão Songs of the Past (2027) não mencionada.',
      'Crédito "CD Projekt Red / Postimages"; capa do Unsplash genérica.',
    ],
    title: 'The Witcher 3 Remastered é lançado como atualização gratuita e chega ao Switch 2',
    seoTitle: 'The Witcher 3 Remastered: upgrade gratuito e versão para Switch 2',
    excerpt: 'Anunciado na Gamescom 2026, The Witcher 3: Wild Hunt Remastered foi lançado em 29 de setembro como atualização gratuita para quem já tem o jogo, com chegada ao Switch 2 e ao Battle.net. Uma expansão paga está prevista para 2027.',
    metaDescription: 'The Witcher 3 Remastered saiu em 29/09/2026 como upgrade gratuito para quem tem o jogo, com versões para Switch 2 e Battle.net. Expansão paga vem em 2027.',
    tags: ['The Witcher 3', 'CD Projekt Red', 'Nintendo Switch 2', 'remaster', 'games'],
    content: `<p>A CD Projekt Red anunciou na Opening Night Live da Gamescom 2026 The Witcher 3: Wild Hunt Remastered, versão atualizada do jogo de 2015. O lançamento ocorreu em 29 de setembro de 2026, segundo o ${a('https://press.cdprojektred.com/en/news/1845/the-witcher-3-wild-hunt-remastered-for-nintendo-switch-2-featured-on-latest-nintendo-direct', 'comunicado da empresa')}, a ${a('https://www.gematsu.com/2026/08/the-witcher-3-wild-hunt-remastered-announced', 'Gematsu')} e o ${a('https://engadget.com/2244195/a-remastered-the-witcher-3-will-be-released-september-29', 'Engadget')}.</p>
<h2>Quem recebe de graça</h2>
<p>O Remastered é uma atualização gratuita para quem já tem o jogo nas plataformas qualificadas, inclusive as expansões. As condições por plataforma estão no comunicado oficial.</p>
<h2>Novas plataformas</h2>
<p>A versão chegou ao Nintendo Switch 2 e ao Battle.net, a loja da Blizzard, em parceria com a empresa.</p>
<h2>Nova expansão</h2>
<p>A CD Projekt Red também anunciou Songs of the Past, expansão paga ambientada na região de Letten, prevista para 2027.</p>
<h2>Por que importa</h2>
<p>Oferecer a nova versão de graça a quem já comprou o jogo contrasta com a prática comum de vender remasterizações como produtos novos, tema que gerou críticas a outros lançamentos de 2026.</p>`,
    fontes: [
      { url: 'https://press.cdprojektred.com/en/news/1845/the-witcher-3-wild-hunt-remastered-for-nintendo-switch-2-featured-on-latest-nintendo-direct', tipo: 'primária (CD Projekt Red)', confirma: 'Remastered, Switch 2 e data de 29/09/2026.' },
      { url: 'https://www.gematsu.com/2026/08/the-witcher-3-wild-hunt-remastered-announced', tipo: 'imprensa especializada', confirma: 'Anúncio; upgrade gratuito; Battle.net; Songs of the Past.' },
      { url: 'https://engadget.com/2244195/a-remastered-the-witcher-3-will-be-released-september-29', tipo: 'imprensa especializada', confirma: 'Lançamento em 29 de setembro.' },
    ],
    evidencias: [
      'Anúncio, data, gratuidade, plataformas e expansão confirmados (CD Projekt Red, Gematsu, Engadget).',
      'Texto passou ao pretérito.',
      'Retiradas listas de melhorias técnicas não conferidas nesta revisão.',
      'Crédito com hospedagem e imagens com "Unsplash / CC0" retirados.',
    ],
    naoVerificadas: ['Lista completa de plataformas qualificadas para o upgrade gratuito (remetida ao comunicado).'],
    nota: 'Atualização: informamos que The Witcher 3 Remastered foi lançado em 29 de setembro de 2026, esclarecemos quem recebe a atualização gratuita e incluímos o link para o comunicado da CD Projekt Red. O crédito de uma imagem foi corrigido.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1518005020951-eccb494ad742) com w=800, imagem genérica sem relação com o jogo.',
      proposta: 'Usar arte oficial do kit de imprensa da CD Projekt Red (press.cdprojektred.com), com crédito "Divulgação/CD Projekt Red", após conferir os termos.',
      licenca: `${LICENCA.imprensa} Atual: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Arte oficial de The Witcher 3: Wild Hunt Remastered',
      legenda: 'The Witcher 3 Remastered foi lançado em 29 de setembro de 2026.',
      credito: 'Divulgação/CD Projekt Red',
    },
    linksInternos: [
      { slug: 'elden-ring-tarnished-edition-switch-2-lancamento', ancora: 'Elden Ring no Switch 2' },
      { slug: 'assassins-creed-black-flag-remake', ancora: 'as críticas aos itens pagos de AC Black Flag Resynced' },
      { slug: 'gta-6-jogo-do-ano-the-game-awards-2026', ancora: 'o The Game Awards 2026' },
    ],
  },
  {
    slug: 'amazon-leo-lancamento-comercial-satelites-starlink',
    recomendacao: 'corrigir',
    justificativa: 'A informação principal está correta, mas a situação regulatória está desatualizada (a FCC dispensou o prazo de julho de 2026) e há um número do Starlink e uma legenda sem fonte.',
    diagnostico: [
      'Texto fala em prazo da FCC "apertado" para metade da constelação; a FCC dispensou o prazo intermediário de 30/07/2026.',
      '"Starlink com mais de 10 mil satélites ativos, segundo a CNBC" sem localização da reportagem.',
      'Legenda "Atlas V preparado para lançar os satélites" com crédito "divulgação/Amazon / Postimages" sem origem comprovada.',
      'Rebatização de Project Kuiper para Amazon Leo (novembro de 2025) não explicada.',
    ],
    title: 'Amazon Leo se aproxima do serviço comercial de internet via satélite, rival do Starlink',
    seoTitle: 'Amazon Leo avança para o serviço comercial contra o Starlink',
    excerpt: 'A Amazon afirma ter satélites suficientes para iniciar o serviço do Amazon Leo, antigo Project Kuiper, ainda em 2026. A FCC dispensou o prazo intermediário de lançamentos de julho, mas manteve a meta final de 2029.',
    metaDescription: 'O Amazon Leo, antigo Project Kuiper, prevê iniciar o serviço comercial em 2026. A FCC dispensou o prazo de julho e manteve a meta de 2029. Entenda.',
    tags: ['Amazon Leo', 'Project Kuiper', 'Starlink', 'internet via satélite', 'FCC'],
    content: `<p>O Amazon Leo, sistema de internet via satélite da Amazon, se aproxima do início do serviço comercial. O nome substituiu Project Kuiper em novembro de 2025, como registrou a ${a('https://aviationweek.com/space/satellites/amazon-rebrands-project-kuiper-amazon-leo', 'Aviation Week')}. Em julho de 2026, com cerca de 396 satélites em órbita, a empresa previa iniciar o serviço comercial ainda no mesmo ano, segundo a ${a('https://www.euronews.com/next/2026/07/03/amazon-set-to-launch-leo-its-rival-to-spacexs-starlink-internet-later-this-year', 'Euronews')}.</p>
<h2>A situação regulatória</h2>
<p>A licença da Comissão Federal de Comunicações dos EUA (FCC) previa que metade da constelação estivesse em órbita até 30 de julho de 2026. A FCC dispensou esse prazo intermediário e manteve o prazo final, de 2029, segundo a ${a('https://www.fierce-network.com/broadband/fcc-waives-amazon-leos-july-2026-satellite-launch-deadline', 'Fierce Network')} e a ${a('https://www.geekwire.com/2026/fcc-gives-amazon-leo-more-leeway-on-its-satellite-deployment-schedule/', 'GeekWire')}. Em contrapartida, a Amazon perdeu a prioridade de uso de espectro até março de 2028.</p>
<h2>A concorrência</h2>
<p>O Starlink, da SpaceX, já opera com milhares de satélites e milhões de clientes em vários países, incluindo o Brasil.</p>
<h2>O que observar</h2>
<p>A data de início do serviço comercial, os países atendidos e os preços ainda dependem de anúncios da Amazon. O ritmo de lançamentos nos próximos meses é o principal indicador do avanço do projeto.</p>`,
    fontes: [
      { url: 'https://aviationweek.com/space/satellites/amazon-rebrands-project-kuiper-amazon-leo', tipo: 'imprensa especializada', confirma: 'Rebatização em novembro de 2025.' },
      { url: 'https://www.euronews.com/next/2026/07/03/amazon-set-to-launch-leo-its-rival-to-spacexs-starlink-internet-later-this-year', tipo: 'imprensa', confirma: 'Cerca de 396 satélites; serviço comercial previsto para 2026.' },
      { url: 'https://www.fierce-network.com/broadband/fcc-waives-amazon-leos-july-2026-satellite-launch-deadline', tipo: 'imprensa especializada', confirma: 'Dispensa do prazo de 30/07/2026.' },
      { url: 'https://www.geekwire.com/2026/fcc-gives-amazon-leo-more-leeway-on-its-satellite-deployment-schedule/', tipo: 'imprensa especializada', confirma: 'Prazo final de 2029; perda de prioridade de espectro até março de 2028.' },
    ],
    evidencias: [
      'Rebatização e previsão do serviço confirmadas.',
      'Situação regulatória atualizada com a dispensa da FCC.',
      'Retirado o número de "mais de 10 mil satélites do Starlink", sem reportagem localizada.',
      'Retiradas legenda e foto atribuídas à Amazon sem origem comprovada.',
      'Situação comercial em dezembro de 2026 não confirmada nesta revisão.',
    ],
    naoVerificadas: ['Início efetivo do serviço comercial até dezembro de 2026.', 'Número de satélites ativos do Starlink (retirado).'],
    nota: 'Atualização: informamos que a FCC dispensou o prazo intermediário de lançamentos do Amazon Leo, previsto para julho de 2026, e manteve a meta final de 2029. Retiramos um número sobre o Starlink sem fonte localizada e uma foto de origem não comprovada.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1506703719100-a0f3a48c0f86) com w=800, imagem genérica de céu.',
      proposta: 'Usar foto oficial de lançamento do Amazon Leo da sala de imprensa da Amazon, com crédito, ou manter a foto do Unsplash com crédito do fotógrafo e legenda genérica.',
      licenca: `${LICENCA.unsplash} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Céu noturno com estrelas',
      legenda: 'O Amazon Leo prevê iniciar o serviço comercial em 2026.',
      credito: 'A definir conforme a origem aprovada',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'spacex-contrato-bilionario-forca-espacial-eua', ancora: 'o contrato da SpaceX com a Força Espacial' },
      { slug: 'aws-amazon-ia-engenheiros', ancora: 'a AWS e a IA na Amazon' },
      { slug: 'nasa-fotografa-cratera-falcon-9-lua', ancora: 'a cratera do Falcon 9 na Lua' },
    ],
  },
  {
    slug: 'estrela-s301-rotacao-buraco-negro-sagitario-a',
    recomendacao: 'corrigir',
    justificativa: 'A descoberta está confirmada na Nature e no ESO; faltam links e a ressalva de que a medição exige pelo menos duas órbitas, e o crédito da imagem precisa seguir o padrão do ESO.',
    diagnostico: [
      'Artigo na Nature (19/08/2026) e comunicados do ESO e do Instituto Max Planck sem link.',
      'Não informa que a medição da rotação depende de pelo menos duas órbitas completas (cerca de 17 anos).',
      'Legenda "imagem real de infravermelho do VLT" a confirmar; crédito "ESO/GRAVITY collaboration / Postimages".',
      'Duas imagens com "Unsplash / CC0".',
    ],
    title: 'Estrela mais rápida da Via Láctea pode permitir medir o giro do buraco negro central',
    seoTitle: 'S301: estrela pode revelar o giro do buraco negro da Via Láctea',
    excerpt: 'A colaboração GRAVITY+, do ESO, descobriu a S301, estrela que chega a quase 25 mil km/s ao passar perto de Sagitário A*. O estudo saiu na Nature em agosto de 2026 e indica que ela pode permitir medir a rotação do buraco negro.',
    metaDescription: 'A S301, descoberta pelo GRAVITY+ e publicada na Nature em 19/08/2026, chega a quase 25 mil km/s e pode revelar a rotação de Sagitário A*.',
    tags: ['Sagitário A*', 'buracos negros', 'ESO', 'Via Láctea', 'astronomia'],
    content: `<p>Astrônomos da colaboração GRAVITY+, que usa o Interferômetro do Very Large Telescope (VLTI), do Observatório Europeu do Sul (ESO), descobriram a S301, a estrela mais rápida já observada na Via Láctea. O estudo "Discovery of a star sensitive to the spin of Sagittarius A*" foi publicado na Nature em 19 de agosto de 2026, segundo o ${a('https://www.eso.org/public/archives/releases/sciencepapers/eso2612/eso2612a.pdf', 'ESO')} e o ${a('https://www.mpg.de/26915272/a-star-with-an-extreme-orbit-s301-feels-the-rotation-of-the-milky-way-s-central-black-hole', 'Instituto Max Planck')}.</p>
<h2>Uma órbita extrema</h2>
<p>A S301 completa uma volta ao redor de Sagitário A*, o buraco negro supermassivo do centro da galáxia, a cada 8,7 anos. No ponto mais próximo, passa a cerca de 1,7 bilhão de quilômetros do buraco negro, aproximadamente 11 vezes a distância entre a Terra e o Sol, e atinge quase 25 mil km/s, cerca de 8% da velocidade da luz, de acordo com o ${a('https://observatoiredeparis.psl.eu/the-fastest-star-in-the-milky.html', 'Observatório de Paris')}.</p>
<h2>Por que ela pode medir o giro</h2>
<p>Um buraco negro em rotação arrasta o espaço-tempo ao seu redor. Uma estrela que passa tão perto sofre efeitos desse arrasto, que alteram sua órbita de forma mensurável. Por isso, a S301 é a primeira candidata a permitir a medição direta da rotação de Sagitário A*.</p>
<h2>Paciência</h2>
<p>A medição não é imediata: depende do acompanhamento de pelo menos duas órbitas completas, o que significa cerca de 17 anos de observações.</p>`,
    fontes: [
      { url: 'https://www.eso.org/public/archives/releases/sciencepapers/eso2612/eso2612a.pdf', tipo: 'primária (artigo científico, via ESO)', confirma: 'Título do artigo na Nature (19/08/2026); órbita de 8,7 anos.' },
      { url: 'https://www.mpg.de/26915272/a-star-with-an-extreme-orbit-s301-feels-the-rotation-of-the-milky-way-s-central-black-hole', tipo: 'primária (Instituto Max Planck)', confirma: 'Descoberta pelo GRAVITY+; sensibilidade à rotação.' },
      { url: 'https://observatoiredeparis.psl.eu/the-fastest-star-in-the-milky.html', tipo: 'primária (Observatório de Paris)', confirma: 'Quase 25 mil km/s; cerca de 1,7 bilhão de km no ponto mais próximo.' },
    ],
    evidencias: [
      'Descoberta, publicação, data, período orbital, distância e velocidade confirmados.',
      'Ressalva de pelo menos duas órbitas incluída (checagem da Fase 5).',
      'Conversões: 25 mil km/s equivalem a cerca de 8,3% da velocidade da luz; 1,7 bilhão de km, a cerca de 11,4 vezes a distância Terra–Sol.',
      'Retirada a seção sobre a origem da estrela ("separação violenta"), não conferida nesta revisão.',
      'Crédito corrigido para o padrão do ESO, sem a hospedagem.',
    ],
    naoVerificadas: ['Se a imagem de capa (eso2612a) é observação real ou ilustração (conferir na página do ESO).'],
    nota: 'Correção: incluímos links para o artigo publicado na Nature em 19 de agosto de 2026 e para os comunicados das instituições, registramos que a medição da rotação depende de pelo menos duas órbitas completas da estrela e corrigimos o crédito da imagem.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Imagem eso2612a servida da origem (cdn.eso.org/images/screen), com crédito "ESO/GRAVITY collaboration / Postimages".',
      proposta: 'Manter a imagem da origem, preferindo a versão de maior resolução do ESO, com crédito "ESO/GRAVITY Collaboration" e licença CC BY 4.0; confirmar na página se é observação ou ilustração e ajustar a legenda.',
      licenca: LICENCA.eso,
      larguraMinima: 1200,
      alt: 'Imagem do centro da Via Láctea divulgada pelo ESO com a posição da estrela S301',
      legenda: 'A S301 orbita Sagitário A*, o buraco negro supermassivo do centro da Via Láctea.',
      credito: 'ESO/GRAVITY Collaboration (CC BY 4.0)',
    },
    linksInternos: [
      { slug: 'telescopio-swift-nasa-captura-buraco-negro-errante', ancora: 'o buraco negro errante registrado com ajuda do Swift' },
      { slug: 'fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz', ancora: 'o experimento sobre a radiação Hawking' },
      { slug: 'cientistas-confirmam-atmosfera-exoplaneta-habitavel', ancora: 'o exoplaneta LHS 1140 b' },
    ],
  },
  {
    slug: 'implante-duplo-bypass-neural-tetraplegia-northwell',
    recomendacao: 'corrigir',
    justificativa: 'O estudo está confirmado; o texto não informa a data da publicação (julho de 2026), generaliza a partir de um único participante e usa capa repetida de outro artigo.',
    diagnostico: [
      'Data da publicação na Nature Medicine (16/07/2026) ausente; matéria cadastrada em setembro.',
      'Estudo com um único participante apresentado de forma genérica ("paciente com tetraplegia").',
      'Seção "sinais compartilhados entre duas pessoas" sem fonte conferida.',
      'Capa do Unsplash igual à do artigo da ABC; crédito "Feinstein Institutes / Postimages".',
    ],
    title: 'Implante de "duplo bypass neural" devolve movimento e tato à mão de homem com tetraplegia',
    seoTitle: 'Duplo bypass neural devolve movimento e tato a homem tetraplégico',
    excerpt: 'Um estudo publicado na Nature Medicine em 16 de julho de 2026 descreve como o "duplo bypass neural", do Feinstein Institutes, devolveu a Keith Thomas, tetraplégico desde 2020, a capacidade de comer e beber sozinho. O estudo tem um único participante.',
    metaDescription: 'Estudo na Nature Medicine (16/07/2026) mostra que o duplo bypass neural do Feinstein Institutes devolveu movimento e tato a um homem com tetraplegia.',
    tags: ['neurotecnologia', 'interface cérebro-máquina', 'tetraplegia', 'saúde', 'Feinstein Institutes'],
    content: `<p>Keith Thomas, que ficou tetraplégico após um acidente de mergulho em 2020, voltou a se alimentar e a beber de um copo usando a própria mão graças a um sistema experimental chamado "duplo bypass neural", desenvolvido pelo Feinstein Institutes for Medical Research, da rede de saúde Northwell. O estudo foi capa da Nature Medicine em 16 de julho de 2026, segundo o ${a('https://thenextweb.com/news/feinstein-double-neural-bypass-bci-paralysis-nature-medicine', 'The Next Web')} e o ${a('https://lasvegassun.com/news/2026/jul/16/feinstein-institutes-technology-that-restores-move/', 'Las Vegas Sun')}.</p>
<h2>Como funciona</h2>
<p>Em 2023, Thomas recebeu cinco matrizes de eletrodos no cérebro. O sistema contorna a lesão nos dois sentidos, daí o nome: leva ao braço os comandos de movimento captados no cérebro e devolve ao cérebro informações de toque da mão, como explica a ${a('https://spectrum.ieee.org/brain-computer-interface-2671662991', 'IEEE Spectrum')}.</p>
<h2>Ganhos duradouros</h2>
<p>O resultado que mais chamou atenção foi a persistência: parte dos ganhos de movimento e sensibilidade continuou mesmo com o sistema desligado.</p>
<h2>Limites</h2>
<p>O estudo tem um único participante. Ensaios com mais pacientes estão planejados e serão necessários para saber se os resultados se repetem e para quem a técnica é indicada.</p>`,
    fontes: [
      { url: 'https://thenextweb.com/news/feinstein-double-neural-bypass-bci-paralysis-nature-medicine', tipo: 'imprensa especializada', confirma: 'Publicação na Nature Medicine; ganhos com o sistema desligado.' },
      { url: 'https://lasvegassun.com/news/2026/jul/16/feinstein-institutes-technology-that-restores-move/', tipo: 'imprensa', confirma: 'Data de 16/07/2026; Keith Thomas; acidente em 2020.' },
      { url: 'https://spectrum.ieee.org/brain-computer-interface-2671662991', tipo: 'imprensa especializada', confirma: 'Implante em 2023 com cinco matrizes de eletrodos; funcionamento do sistema.' },
    ],
    evidencias: [
      'Data, participante, implante e ganhos duradouros confirmados (checagem da Fase 5).',
      'Ressalva de participante único e ensaios futuros incluída.',
      'Retirada a seção sobre "sinais compartilhados entre duas pessoas", não conferida nesta revisão.',
      'Artigo na Nature Medicine e comunicado do Feinstein não localizados com URL nesta revisão; o texto cita a cobertura da imprensa.',
      'Crédito com hospedagem e imagens com "Unsplash / CC0" retirados.',
    ],
    naoVerificadas: ['DOI do artigo na Nature Medicine e link para o comunicado do Feinstein Institutes.'],
    nota: 'Atualização: incluímos a data da publicação do estudo na Nature Medicine (16 de julho de 2026) e registramos que ele tem um único participante. Retiramos uma afirmação que não pôde ser conferida e corrigimos créditos de imagens.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1507679799987-c73779587ccf) com w=800, a mesma usada no artigo da Academia Brasileira de Ciências.',
      proposta: 'Usar foto oficial do Feinstein Institutes/Northwell, com crédito "Divulgação/Feinstein Institutes", após conferir os termos, ou imagem genérica de neurociência diferente das usadas em outros artigos.',
      licenca: `${LICENCA.imprensa} Atual: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Keith Thomas segurando um copo com a própria mão durante o estudo',
      legenda: 'O estudo do Feinstein Institutes foi publicado na Nature Medicine em julho de 2026.',
      credito: 'Divulgação/Feinstein Institutes (após conferir os termos)',
    },
    linksInternos: [
      { slug: 'fda-autoriza-robo-coleta-sangue-aletta-vitestro', ancora: 'o robô de coleta de sangue autorizado pela FDA' },
      { slug: 'cientistas-criam-material-muda-cor-toque-tato-robos', ancora: 'o sensor que dá tato a robôs' },
      { slug: 'medicina-espacial-astronautas-realizam-exame-raio-x-orbita', ancora: 'os primeiros raios-X feitos em órbita' },
    ],
  },
];
