// Fase 5.1 — lote 04, artigos 36 a 40. Proposta para aprovação: nada aqui altera o banco.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos2 = [
  {
    slug: 'cometa-interestelar-3i-atlas-descoberta-nasa',
    recomendacao: 'corrigir',
    justificativa: 'Os fatos principais estão corretos; faltam o link para o estudo na Nature e a página da NASA, a dica de observação vale só para julho de 2026 e as imagens têm crédito errado.',
    diagnostico: [
      'Estudo da Nature (22/06/2026) citado sem link nem DOI.',
      'Orientação de observação em Gêmeos válida apenas para julho de 2026.',
      'Seção sobre "teorias de vida alienígena" sem fonte específica.',
      'Três imagens com crédito "Unsplash / CC0", aparentemente ilustrações genéricas.',
    ],
    title: 'Cometa interestelar 3I/ATLAS: o que se sabe sobre o terceiro visitante de fora do Sistema Solar',
    seoTitle: '3I/ATLAS: o que se sabe sobre o cometa interestelar',
    excerpt: 'Descoberto em 1º de julho de 2025, o 3I/ATLAS é o terceiro objeto interestelar já identificado. Um estudo publicado na Nature em junho de 2026 indica, pela composição isotópica, que ele se formou em uma região fria e distante de outro sistema.',
    metaDescription: 'O cometa 3I/ATLAS, descoberto em julho de 2025, é o terceiro objeto interestelar conhecido. Estudo na Nature indica origem fria e distante.',
    tags: ['3I/ATLAS', 'cometas', 'astronomia', 'NASA', 'objetos interestelares'],
    content: `<p>O cometa 3I/ATLAS foi descoberto em 1º de julho de 2025 pelo telescópio do sistema ATLAS no Chile, rede de alerta financiada pela NASA. É o terceiro objeto vindo de fora do Sistema Solar já identificado, depois de 1I/ʻOumuamua (2017) e 2I/Borisov (2019), segundo a ${a('https://science.nasa.gov/solar-system/comets/3i-atlas/', 'página da NASA sobre o cometa')}.</p>
<h2>Como se sabe que veio de fora</h2>
<p>A órbita do 3I/ATLAS é hiperbólica: o cometa passa pelo Sistema Solar uma única vez, rápido demais para ficar preso à gravidade do Sol. Isso indica que ele se formou ao redor de outra estrela e viajou pelo espaço interestelar.</p>
<h2>O que diz o estudo na Nature</h2>
<p>Em 22 de junho de 2026, a Nature publicou o estudo "Isotopic evidence for a cold and distant origin of 3I/ATLAS" (DOI 10.1038/s41586-026-10771-6), liderado por Martin Cordiner, do Centro Goddard da NASA. A análise de isótopos sugere que o cometa se formou em uma região fria e afastada de sua estrela de origem, segundo o ${a('https://www.natureasia.com/en/info/press-releases/detail/9366', 'comunicado da Nature')} e o ${a('https://www.scimex.org/newsfeed/interstellar-visitor-brings-chemical-clues-about-planet-formation-around-distant-stars', 'Scimex')}.</p>
<h2>Vida alienígena?</h2>
<p>Não há evidência de que o 3I/ATLAS seja algo além de um cometa natural. As observações mostram gás e poeira típicos de cometas, ainda que com proporções diferentes das dos cometas do Sistema Solar.</p>
<h2>Por que importa</h2>
<p>Objetos interestelares são amostras de outros sistemas planetários que passam ao alcance dos telescópios. Comparar sua composição com a dos cometas locais ajuda a entender se os sistemas planetários se formam de maneira parecida em toda a galáxia. A orientação de observação publicada na versão anterior deste texto valia para julho de 2026 e foi retirada.</p>`,
    fontes: [
      { url: 'https://science.nasa.gov/solar-system/comets/3i-atlas/', tipo: 'primária (NASA)', confirma: 'Descoberta em 01/07/2025 pelo ATLAS no Chile; terceiro objeto interestelar.' },
      { url: 'https://www.natureasia.com/en/info/press-releases/detail/9366', tipo: 'primária (Nature)', confirma: 'Estudo de 22/06/2026, título, DOI e liderança de Martin Cordiner.' },
      { url: 'https://www.scimex.org/newsfeed/interstellar-visitor-brings-chemical-clues-about-planet-formation-around-distant-stars', tipo: 'divulgação científica', confirma: 'Resumo do estudo e da origem fria e distante.' },
    ],
    evidencias: [
      'Descoberta e classificação confirmadas pela NASA.',
      'Estudo na Nature com título, DOI e data confirmados.',
      'Dica de observação (julho de 2026) retirada por estar vencida.',
      'Retiradas citações e detalhes de velocidade e trajetória não conferidos nesta revisão.',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: [],
    nota: 'Atualização: incluímos o link para o estudo publicado na Nature em 22 de junho de 2026 e para a página da NASA sobre o cometa. Retiramos uma orientação de observação que valia apenas para julho de 2026 e corrigimos créditos de imagens.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1539321908154-04927596764d) com w=800, imagem genérica de céu estrelado.',
      proposta: 'Usar imagem do 3I/ATLAS do Hubble ou do James Webb divulgada pela NASA ou pela ESA, com crédito, ou manter foto genérica com crédito do fotógrafo e legenda que não sugira ser o cometa.',
      licenca: `${LICENCA.nasa} Alternativa: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Imagem do cometa interestelar 3I/ATLAS feita por telescópio espacial',
      legenda: 'O 3I/ATLAS é o terceiro objeto interestelar já identificado.',
      credito: 'A definir conforme a origem (ex.: NASA, ESA)',
    },
    linksInternos: [
      { slug: 'cientistas-confirmam-atmosfera-exoplaneta-habitavel', ancora: 'os indícios de atmosfera no exoplaneta LHS 1140 b' },
      { slug: 'nasa-voyager-2-big-bang-energia', ancora: 'a Voyager 2 no espaço interestelar' },
      { slug: 'nasa-fotografa-cratera-falcon-9-lua', ancora: 'a cratera do Falcon 9 fotografada na Lua' },
    ],
  },
  {
    slug: 'xbox-demissoes-3200-cortes-ocultos-estudios-vendidos',
    recomendacao: 'corrigir',
    justificativa: 'Os números centrais estão confirmados, mas o slug e o texto falam em "cortes ocultos" e há um superlativo e um dado de "vazamento" sem fonte; o resumo está vazio.',
    diagnostico: [
      'Resumo vazio no banco.',
      'Superlativo "maior corte da história da indústria" sem fonte; a Microsoft falou em maior reestruturação da história do Xbox.',
      'Economia anual de US$ 450 milhões atribuída a "relatórios internos vazados", sem fonte.',
      'Seção "cortes ocultos" em estúdios parceiros sem fonte confirmada. O slug, que é preservado, contém "cortes-ocultos".',
      'URL da capa com "&amp;" e imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Xbox anuncia 3.200 cortes e se desfaz de quatro estúdios em reestruturação',
    seoTitle: 'Xbox anuncia 3.200 cortes e se desfaz de quatro estúdios',
    excerpt: 'Em 6 de julho de 2026, a Microsoft anunciou a maior reestruturação da história do Xbox: 3.200 cortes ao longo do ano fiscal, venda dos estúdios Ninja Theory e Undead Labs e independência de Double Fine e Compulsion Games.',
    metaDescription: 'Em 6/07/2026, o Xbox anunciou 3.200 cortes no ano fiscal, vendeu Ninja Theory e Undead Labs e tornou Double Fine e Compulsion independentes.',
    tags: ['Xbox', 'Microsoft', 'demissões', 'estúdios', 'games'],
    content: `<p>A Microsoft anunciou em 6 de julho de 2026 a maior reestruturação da história do Xbox. Segundo o ${a('https://axios.com/2026/07/06/microsoft-xbox-job-cuts-gaming-ai', 'Axios')}, a CEO da divisão, Asha Sharma, informou 1.600 cortes no dia do anúncio e um total de 3.200 ao longo do ano fiscal de 2027.</p>
<h2>O destino dos estúdios</h2>
<p>A reestruturação inclui a saída de quatro estúdios do grupo, de acordo com a ${a('https://www.pcgamer.com/gaming-industry/xbox-is-laying-off-3-200-people-and-dumping-4-studios/', 'PC Gamer')} e a ${a('https://au.variety.com/2026/more/news/xbox-layoffs-3200-4-studios-sold-38314/', 'Variety')}:</p>
<ul>
<li><strong>Ninja Theory</strong> e <strong>Undead Labs</strong> foram vendidos;</li>
<li><strong>Double Fine</strong> e <strong>Compulsion Games</strong> passaram a ser independentes;</li>
<li>a situação da <strong>Arkane</strong> estava em consulta no momento do anúncio.</li>
</ul>
<h2>O contexto</h2>
<p>Os cortes seguem uma série de demissões na indústria de jogos desde 2023, ligadas ao aumento dos custos de produção e à desaceleração de vendas após a pandemia. A cobertura do Axios relaciona a reestruturação a uma mudança de prioridades da divisão que inclui a inteligência artificial.</p>
<h2>O que não foi confirmado</h2>
<p>A versão anterior deste texto citava uma economia anual de US$ 450 milhões com base em "relatórios internos vazados" e demissões adicionais em estúdios parceiros. Essas informações não foram confirmadas em fontes verificáveis e foram retiradas.</p>`,
    fontes: [
      { url: 'https://axios.com/2026/07/06/microsoft-xbox-job-cuts-gaming-ai', tipo: 'imprensa', confirma: 'Anúncio de 06/07/2026; 1.600 cortes no dia e 3.200 no ano fiscal; "maior reestruturação da história do Xbox".' },
      { url: 'https://www.pcgamer.com/gaming-industry/xbox-is-laying-off-3-200-people-and-dumping-4-studios/', tipo: 'imprensa especializada', confirma: 'Saída de quatro estúdios.' },
      { url: 'https://au.variety.com/2026/more/news/xbox-layoffs-3200-4-studios-sold-38314/', tipo: 'imprensa', confirma: 'Estúdios vendidos e independentes.' },
    ],
    evidencias: [
      'Números, data e destino dos estúdios confirmados (Axios, PC Gamer, Variety).',
      'Superlativo substituído pela formulação da Microsoft ("maior reestruturação da história do Xbox").',
      'Retirados: economia de US$ 450 milhões e "cortes ocultos" em parceiros, sem fonte.',
      'Resumo preenchido (estava vazio).',
      'O slug contém "cortes-ocultos" e é preservado por regra; o título e o texto não usam mais a expressão.',
    ],
    naoVerificadas: ['Demissões em estúdios parceiros e economia anual estimada (retiradas por falta de fonte).'],
    nota: 'Correção: retiramos a afirmação de que os cortes seriam os maiores da história da indústria e um dado de economia atribuído a documentos vazados, sem fonte. O texto passou a nomear os estúdios afetados e a citar as fontes do anúncio de 6 de julho de 2026.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1605901309584-818e25960a8f) com "&amp;" gravado na URL e w=800.',
      proposta: 'Corrigir a URL e servir a foto com 1200 px ou mais, creditando o fotógrafo, ou usar imagem oficial do Xbox.',
      licenca: `${LICENCA.unsplash} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Controle de videogame do Xbox sobre uma mesa',
      legenda: 'A Microsoft anunciou 3.200 cortes no Xbox ao longo do ano fiscal de 2027.',
      credito: 'A definir conforme a origem aprovada',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'oracle-demite-funcionarios-por-ia', ancora: 'os cortes da Oracle' },
      { slug: 'ia-elimina-empregos', ancora: 'as demissões em tecnologia em 2026' },
      { slug: 'estigma-ia-games-steam-30-por-cento-rejeicao', ancora: 'o uso de IA generativa em jogos' },
    ],
  },
  {
    slug: 'corrida-alucinante-7-novos-modelos-ia-uma-semana',
    recomendacao: 'sugerir despublicação',
    justificativa: 'A tese central (sete lançamentos em uma semana e uma "crise de confiança", segundo um levantamento da Digital Applied) não pôde ser verificada: o levantamento e a maior parte dos lançamentos não foram localizados. Só dois fatos se confirmam. Como alternativa, caso o responsável prefira manter a URL, segue uma versão reescrita, curta e restrita ao que tem fonte. Nenhuma despublicação será feita sem autorização.',
    diagnostico: [
      'Título com "alucinante" e "crise de confiança nos bastidores", sem fonte.',
      'Levantamento da Digital Applied, lançamentos do Qwen3.8-Max-Preview e testes da Cursor não localizados.',
      'Data do Kimi K3 errada (16/07, não 17/07).',
      'Imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Kimi K3 e Gemini 3.6 Flash: o ritmo de lançamentos de modelos de IA em julho de 2026',
    seoTitle: 'Kimi K3, Gemini 3.6 Flash e o ritmo de lançamentos de IA',
    excerpt: 'Em julho de 2026, a Moonshot lançou o Kimi K3, com 2,8 trilhões de parâmetros, e o Google lançou o Gemini 3.6 Flash, substituído três semanas depois pelo 3.7 Flash. O ritmo dificulta avaliações independentes.',
    metaDescription: 'Em julho de 2026, a Moonshot lançou o Kimi K3 e o Google, o Gemini 3.6 Flash. Veja o que foi confirmado e por que o ritmo dificulta avaliações.',
    tags: ['modelos de IA', 'Kimi K3', 'Gemini', 'Moonshot', 'inteligência artificial'],
    content: `<p>Empresas de inteligência artificial passaram a lançar novos modelos em intervalos de semanas. Julho de 2026 teve dois exemplos confirmados.</p>
<h2>Kimi K3</h2>
<p>A empresa chinesa Moonshot AI lançou em 16 de julho de 2026 o Kimi K3, modelo com 2,8 trilhões de parâmetros, segundo o ${a('https://english.beijing.gov.cn/latest/news/202607/t20260718_4769700.html', 'governo de Pequim')} e a ${a('https://fortune.com/2026/07/16/moonshots-kimi-k3-pushes-chinese-ai-into-fable-level-territory/', 'Fortune')}, que o comparou aos modelos mais avançados de empresas americanas.</p>
<h2>Gemini 3.6 Flash</h2>
<p>O Google lançou em julho o Gemini 3.6 Flash. Três semanas depois, em 13 de agosto, apresentou o Gemini 3.7 Flash, conforme o ${a('https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/', 'blog oficial do Google')}, o que mostra a velocidade de substituição dos modelos.</p>
<h2>O problema da avaliação</h2>
<p>Quando novos modelos chegam a cada poucas semanas, empresas e desenvolvedores têm pouco tempo para testá-los antes de decidir se mudam de ferramenta. Avaliações independentes, que levam tempo, ficam defasadas rapidamente, e os números divulgados pelas próprias empresas ganham peso.</p>
<h2>Nota sobre esta versão</h2>
<p>A versão anterior deste texto citava sete lançamentos em uma semana e um levantamento de uma consultoria que não puderam ser confirmados. Essas informações foram retiradas.</p>`,
    fontes: [
      { url: 'https://english.beijing.gov.cn/latest/news/202607/t20260718_4769700.html', tipo: 'primária (governo de Pequim)', confirma: 'Lançamento do Kimi K3 em 16/07/2026.' },
      { url: 'https://fortune.com/2026/07/16/moonshots-kimi-k3-pushes-chinese-ai-into-fable-level-territory/', tipo: 'imprensa', confirma: 'Kimi K3 com 2,8 trilhões de parâmetros.' },
      { url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/', tipo: 'primária (Google)', confirma: 'Gemini 3.7 Flash em 13/08/2026, três semanas após o 3.6 Flash.' },
    ],
    evidencias: [
      'Kimi K3: data corrigida para 16/07/2026; 2,8 trilhões de parâmetros confirmados.',
      'Gemini 3.6 Flash confirmado indiretamente pelo anúncio do 3.7 Flash (checagem da Fase 5, lote 06).',
      'Não localizados: levantamento da Digital Applied, Qwen3.8-Max-Preview, lançamento da Black Forest Labs na semana citada e testes da Cursor.',
      'Título sem "alucinante" e "crise de confiança".',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: [
      'Levantamento da Digital Applied sobre o ritmo de lançamentos.',
      'Lançamentos do Qwen3.8-Max-Preview e de outros modelos na semana de 17 a 23 de julho.',
    ],
    nota: 'Correção: a versão anterior citava sete lançamentos de modelos de IA em uma semana e um levantamento que não puderam ser confirmados. O texto foi reescrito com os lançamentos verificados, e a data do Kimi K3 foi corrigida para 16 de julho de 2026.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1544383835-bda2bc66a55d) com w=800, crédito "Unsplash / CC0" no corpo.',
      proposta: 'Manter a foto com 1200 px ou mais e crédito do fotógrafo, se o artigo for mantido.',
      licenca: LICENCA.unsplash,
      larguraMinima: 1200,
      alt: 'Servidores em um data center',
      legenda: 'Empresas de IA passaram a lançar modelos em intervalos de semanas.',
      credito: 'Foto: [nome do fotógrafo]/Unsplash (conferir na página da foto)',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'google-lanca-gemini-3-7-flash-codigo-agentes', ancora: 'o lançamento do Gemini 3.7 Flash' },
      { slug: 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', ancora: 'a liberação do GPT-5.6' },
      { slug: 'anthropic-restabelece-fable-5-mythos-5', ancora: 'os modelos Fable 5 e Mythos 5 da Anthropic' },
    ],
  },
  {
    slug: 'brasil-libera-140-bilhoes-reindustrializacao-nib-ia',
    recomendacao: 'corrigir',
    justificativa: 'O anúncio está confirmado pelo governo, mas o texto não informa a data (22/06/2026, cinco semanas antes do cadastro), o título destaca uma prioridade à IA que as fontes oficiais não trazem e há números sem fonte.',
    diagnostico: [
      'Data do anúncio (22/06/2026) ausente; texto trata o fato como novidade.',
      'Título "coloca Inteligência Artificial na lista de prioridades" não sustentado pelas fontes oficiais consultadas.',
      'Números sem fonte: 85 mil bicicletas elétricas, 187 milhões de toneladas de CO2.',
      'Imagens com crédito "Unsplash / CC0"; capa (photo-1542838132) parece não ter relação com indústria.',
    ],
    title: 'Governo anuncia mais R$ 140 bilhões para a Nova Indústria Brasil até dezembro de 2026',
    seoTitle: 'Nova Indústria Brasil ganha mais R$ 140 bilhões do BNDES e da Finep',
    excerpt: 'Em 22 de junho de 2026, o governo federal anunciou R$ 140 bilhões adicionais para a Nova Indústria Brasil, sendo R$ 102,5 bilhões do BNDES e R$ 37,5 bilhões da Finep, para contratação até dezembro. O programa passa de R$ 750 bilhões desde 2023.',
    metaDescription: 'Em 22/06/2026, o governo anunciou mais R$ 140 bi para a Nova Indústria Brasil: R$ 102,5 bi do BNDES e R$ 37,5 bi da Finep, até dezembro de 2026.',
    tags: ['Nova Indústria Brasil', 'BNDES', 'Finep', 'política industrial', 'inovação'],
    content: `<p>O governo federal anunciou em 22 de junho de 2026, no Rio de Janeiro, durante a comemoração dos 74 anos do BNDES, um reforço de R$ 140 bilhões para a Nova Indústria Brasil (NIB), a política industrial lançada em 2024. Do total, R$ 102,5 bilhões vêm do BNDES e R$ 37,5 bilhões da Finep, para contratação até dezembro de 2026, segundo a ${a('https://agenciagov.ebc.com.br/noticias/202606/governo-do-brasil-anuncia-reforco-de-r-140-bilhoes-para-a-nova-industria-brasil', 'Agência Gov')}.</p>
<h2>O tamanho do programa</h2>
<p>Com o reforço, os recursos mobilizados pela NIB desde 2023 passam de R$ 750 bilhões, de acordo com a ${a('https://agenciagov.ebc.com.br/noticias/202606/nova-industria-brasil-ganha-mais-r-140-bilhoes-para-investimento-ate-dezembro-de-2026', 'Agência Gov')}. O dinheiro é oferecido principalmente na forma de financiamento, e não de doação: as empresas precisam apresentar projetos e cumprir as condições dos bancos públicos.</p>
<h2>As áreas da política industrial</h2>
<p>A NIB organiza os investimentos em missões, como cadeias agroindustriais, saúde, infraestrutura e mobilidade, transformação digital, bioeconomia e transição energética, e defesa. Projetos de tecnologia, inclusive de inteligência artificial, podem buscar recursos dentro dessas missões, mas as fontes oficiais consultadas não apontam a IA como prioridade específica do reforço anunciado.</p>
<h2>O que observar</h2>
<p>O efeito do programa depende da execução: quanto dos recursos anunciados será efetivamente contratado e se os projetos aumentarão a produtividade da indústria. Os balanços do BNDES e da Finep permitem acompanhar esses números.</p>`,
    fontes: [
      { url: 'https://agenciagov.ebc.com.br/noticias/202606/governo-do-brasil-anuncia-reforco-de-r-140-bilhoes-para-a-nova-industria-brasil', tipo: 'primária (governo federal)', confirma: 'Anúncio de R$ 140 bi em 22/06/2026; divisão BNDES/Finep.' },
      { url: 'https://agenciagov.ebc.com.br/noticias/202606/nova-industria-brasil-ganha-mais-r-140-bilhoes-para-investimento-ate-dezembro-de-2026', tipo: 'primária (governo federal)', confirma: 'Prazo até dezembro de 2026 e total acima de R$ 750 bi desde 2023.' },
    ],
    evidencias: [
      'Valor, data, divisão e prazo confirmados pela Agência Gov.',
      'Título não afirma mais que a IA virou prioridade, o que não consta das fontes oficiais.',
      'Retirados por falta de fonte: 85 mil bicicletas elétricas, 187 milhões de toneladas de CO2, portal para investidores e detalhes da estratégia até 2034.',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: ['Lista das missões da NIB citada de forma geral; conferir a redação oficial vigente no site do MDIC antes de publicar.'],
    nota: 'Correção: incluímos a data do anúncio (22 de junho de 2026) e a divisão dos recursos entre BNDES e Finep, com links para a Agência Gov. Retiramos números sem fonte e ajustamos o título, que destacava uma prioridade à inteligência artificial não citada nas fontes oficiais.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1542838132-92c53300491e) com w=800, aparentemente sem relação com indústria.',
      proposta: 'Usar foto de linha de produção industrial com licença livre identificada ou foto oficial do evento do BNDES (Agência Gov/BNDES), com crédito.',
      licenca: `${LICENCA.unsplash} Alternativa: fotos da Agência Gov têm termos próprios; conferir.`,
      larguraMinima: 1200,
      alt: 'Linha de produção industrial com equipamentos automatizados',
      legenda: 'A Nova Indústria Brasil financia projetos industriais por meio do BNDES e da Finep.',
      credito: 'A definir conforme a origem aprovada',
    },
    linksInternos: [
      { slug: 'academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico', ancora: 'as propostas da Academia Brasileira de Ciências' },
      { slug: 'brasil-polo-mundial-data-centers-ia-investimentos-energia', ancora: 'os data centers de IA no Brasil' },
      { slug: 'brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21', ancora: 'o marco legal da IA na Câmara' },
    ],
  },
  {
    slug: 'telescopio-swift-nasa-captura-buraco-negro-errante',
    recomendacao: 'corrigir',
    justificativa: 'A descoberta está confirmada pela NASA e pelo ZTF; o título é sensacionalista, há números divergentes entre fontes e o crédito da imagem cita a hospedagem.',
    diagnostico: [
      'Título com "Alerta cósmico" (sensacionalista).',
      'Distância ao centro da galáxia e temperatura (30 mil °C) divergem entre as fontes.',
      'Crédito "NASA / PIA22355 / Postimages"; a imagem deve ser servida da origem com crédito NASA/JPL-Caltech.',
      'Não interliga com a matéria do resgate do Swift.',
    ],
    title: 'Telescópio Swift ajuda a registrar buraco negro errante destruindo uma estrela fora do centro da galáxia',
    seoTitle: 'Swift ajuda a registrar buraco negro errante destruindo estrela',
    excerpt: 'Um evento de disrupção de maré, o TDE 2025abcr, detectado em novembro de 2025, revelou um buraco negro supermassivo fora do centro de sua galáxia destruindo uma estrela. O Swift, da NASA, ajudou a acompanhar o brilho ultravioleta.',
    metaDescription: 'O TDE 2025abcr, detectado pelo ZTF e acompanhado pelo Swift, mostrou um buraco negro supermassivo fora do centro da galáxia destruindo uma estrela.',
    tags: ['buracos negros', 'telescópio Swift', 'NASA', 'astronomia', 'ZTF'],
    content: `<p>Astrônomos registraram um buraco negro supermassivo fora do centro de sua galáxia destruindo uma estrela que se aproximou demais. O evento, chamado TDE 2025abcr, foi detectado em novembro de 2025 pelo Zwicky Transient Facility (ZTF) e acompanhado pelo telescópio Swift, da NASA, segundo a ${a('https://science.nasa.gov/missions/swift/nasas-swift-sees-wandering-mega-black-hole-shredding-star/', 'NASA')} e o ${a('https://www.ztf.caltech.edu/new/ztf-spots-tde2025abcr.html', 'ZTF')}. O resultado foi publicado na The Astrophysical Journal Letters em julho de 2026.</p>
<h2>O que é uma disrupção de maré</h2>
<p>Quando uma estrela passa muito perto de um buraco negro, a diferença de gravidade entre seus lados a estica e a despedaça. Parte do material cai no buraco negro e emite um clarão que pode durar meses, especialmente em luz ultravioleta e raios X, faixas que o Swift observa.</p>
<h2>Por que este caso é raro</h2>
<p>Buracos negros supermassivos costumam ficar no centro das galáxias. Encontrar um afastado do núcleo sugere que ele pode ter sido deslocado por uma fusão de galáxias ou que pertencia a uma galáxia menor absorvida. A distância exata ao centro varia entre as fontes e deve ser conferida no artigo científico; um estudo relacionado está no ${a('https://arxiv.org/html/2502.17661v2', 'arXiv')}.</p>
<h2>A relação com o resgate do Swift</h2>
<p>O Swift perdia altitude e teve as observações suspensas em 2026. Uma missão privada lançada em julho para elevar sua órbita foi cancelada em agosto, como mostramos em outra reportagem.</p>`,
    fontes: [
      { url: 'https://science.nasa.gov/missions/swift/nasas-swift-sees-wandering-mega-black-hole-shredding-star/', tipo: 'primária (NASA)', confirma: 'Swift ajuda a registrar buraco negro errante destruindo estrela.' },
      { url: 'https://www.ztf.caltech.edu/new/ztf-spots-tde2025abcr.html', tipo: 'primária (ZTF/Caltech)', confirma: 'TDE 2025abcr detectado em novembro de 2025; publicação na ApJ Letters.' },
      { url: 'https://arxiv.org/html/2502.17661v2', tipo: 'primária (preprint relacionado)', confirma: 'Dados sobre a posição fora do núcleo (conferir).' },
    ],
    evidencias: [
      'Evento, detecção e publicação confirmados (NASA, ZTF).',
      'Título sem "Alerta cósmico".',
      'Retirados números divergentes (distância ao centro, temperatura de 30 mil °C, brilho de "10 bilhões de sóis") até a conferência no artigo.',
      'Crédito da imagem deve ser NASA/JPL-Caltech, sem a hospedagem.',
    ],
    naoVerificadas: ['Distância do buraco negro ao centro da galáxia e temperatura do clarão (retiradas; conferir no artigo).'],
    nota: 'Correção: ajustamos o título, incluímos links para a NASA e para o ZTF e retiramos números que divergem entre as fontes. O crédito da imagem foi corrigido para NASA/JPL-Caltech, sem citar o serviço de hospedagem.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Imagem PIA22355 do catálogo da NASA re-hospedada no Postimages, com crédito "NASA / PIA22355 / Postimages".',
      proposta: 'Servir a PIA22355 a partir do Photojournal da NASA (photojournal.jpl.nasa.gov/catalog/PIA22355), com crédito NASA/JPL-Caltech, e confirmar que é ilustração.',
      licenca: LICENCA.nasa,
      larguraMinima: 1200,
      alt: 'Ilustração artística de uma estrela sendo despedaçada por um buraco negro',
      legenda: 'Representação artística de um evento de disrupção de maré.',
      credito: 'NASA/JPL-Caltech',
    },
    linksInternos: [
      { slug: 'nasa-missao-resgate-telescopio-swift-robo-link', ancora: 'a missão para salvar o telescópio Swift' },
      { slug: 'estrela-s301-rotacao-buraco-negro-sagitario-a', ancora: 'a estrela S301 e o buraco negro da Via Láctea' },
      { slug: 'fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz', ancora: 'o experimento sobre a radiação Hawking' },
    ],
  },
];
