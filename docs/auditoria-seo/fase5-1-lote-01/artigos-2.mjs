// Fase 5.1 — lote 01, artigos 6 a 10. Proposta para aprovação: nada aqui altera o banco.
const a = (href, text) => `<a href="${href}" rel="noopener noreferrer">${text}</a>`;

export const artigos2 = [
  {
    slug: 'canada-proibir-empresas-usar-dados',
    categoria: '💡Inovação',
    original: {
      title: 'Canadá quer proibir empresas de usar seus dados para cobrar preços mais altos: entenda o que está em jogo',
      excerpt: 'O Canadá quer proibir que empresas usem dados pessoais para cobrar preços diferentes de cada consumidor. O Projeto de Lei C-36 propõe reformar a privacidade no setor privado — e o debate interessa diretamente ao Brasil.',
      metaDescription: 'O Canadá apresentou o Projeto de Lei C-36, que endurece as regras de privacidade no setor privado e mira a precificação personalizada de preços. Entenda o que muda para consumidores, empresas e o que o debate tem a ver com o Brasil.',
      imageUrl: 'https://i.postimg.cc/ryPvWHHC/jason-hafso-C2ke-INMOh-IE-unsplash.jpg',
    },
    title: 'Canadá propõe nova lei de privacidade que mira preços definidos com dados pessoais',
    seoTitle: 'Projeto C-36: Canadá propõe lei contra preços baseados em vigilância',
    excerpt: 'O Projeto de Lei C-36, apresentado em 15 de junho de 2026, substitui parte da lei de privacidade do setor privado canadense e prevê regras contra a chamada precificação por vigilância.',
    metaDescription: 'O projeto C-36, apresentado no Canadá em 15 de junho de 2026, cria nova lei de privacidade e regras contra preços definidos com dados pessoais. Veja o que muda.',
    tags: ['privacidade', 'proteção de dados', 'Canadá', 'precificação dinâmica', 'LGPD'],
    content: `<p>O governo do Canadá apresentou em 15 de junho de 2026 o Projeto de Lei C-36, a Protecting Privacy and Consumer Data Act (Lei de Proteção da Privacidade e dos Dados do Consumidor). A proposta substitui a parte da atual lei federal de privacidade do setor privado, a PIPEDA, que trata de dados pessoais, e inclui regras contra o que o governo chama de precificação por vigilância inadequada. A tramitação pode ser acompanhada na ${a('https://www.parl.ca/legisinfo/en/bill/45-1/C-36', 'página do projeto no Parlamento canadense')}.</p>
<h2>O que é precificação por vigilância</h2>
<p>É a prática de usar dados pessoais, como histórico de navegação, localização ou compras anteriores, para cobrar preços diferentes de cada consumidor pelo mesmo produto. Segundo o ${a('https://www.canada.ca/en/innovation-science-economic-development/news/2026/06/government-of-canada-introduces-legislation-to-protect-canadians-privacy-in-the-digital-age.html', 'comunicado do governo canadense')}, o projeto pretende proteger os consumidores do uso inadequado de seus dados para esse fim.</p>
<h2>Não é uma proibição total</h2>
<p>Ao contrário do que sugerem algumas manchetes, o texto não proíbe todo preço personalizado. Escritórios de advocacia que analisaram o projeto, como ${a('https://www.dlapiper.com/en-us/insights/publications/2026/06/canada-tables-bill-c36-the-protecting-privacy-and-consumer-data-act', 'DLA Piper')} e ${a('https://www.bennettjones.com/insights/blogs/2026/06/bill-c-36-and-canadian-privacy-reform', 'Bennett Jones')}, apontam que os limites concretos dependerão de orientações do órgão regulador.</p>
<h2>O que mais muda</h2>
<ul>
<li>Uma nova lei de privacidade do consumidor passa a valer para o setor privado no lugar da parte correspondente da PIPEDA.</li>
<li>A fiscalização da privacidade no setor privado passa a um órgão regulador novo, segundo análise do escritório ${a('https://www.nortonrosefulbright.com/en/insights/publications/2026/06/bill-c-36-the-government-of-canadas-latest-attempt-at-private-sector-privacy-reform', 'Norton Rose Fulbright')}.</li>
<li>O governo destaca proteção específica para dados de crianças e o direito de pedir a exclusão de dados pessoais.</li>
<li>O projeto ainda precisa ser aprovado pela Câmara dos Comuns e pelo Senado canadense, e pode mudar durante a tramitação.</li>
</ul>
<h2>E no Brasil?</h2>
<p>A ${a('https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm', 'Lei Geral de Proteção de Dados (Lei 13.709/2018)')} não trata especificamente de preços personalizados, mas garante ao titular o direito de pedir a revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem seus interesses (artigo 20). O debate canadense mostra uma alternativa: regras específicas para o uso de dados na formação de preços, em vez de depender apenas de princípios gerais.</p>`,
    fontes: [
      { url: 'https://www.parl.ca/legisinfo/en/bill/45-1/C-36', tipo: 'primária', confirma: 'Projeto C-36, primeira leitura em 15/06/2026.' },
      { url: 'https://www.canada.ca/en/innovation-science-economic-development/news/2026/06/government-of-canada-introduces-legislation-to-protect-canadians-privacy-in-the-digital-age.html', tipo: 'primária', confirma: 'Objetivos do projeto e menção à precificação por vigilância inadequada.' },
      { url: 'https://www.dlapiper.com/en-us/insights/publications/2026/06/canada-tables-bill-c36-the-protecting-privacy-and-consumer-data-act', tipo: 'análise jurídica', confirma: 'Nome oficial e estrutura do projeto.' },
      { url: 'https://www.bennettjones.com/insights/blogs/2026/06/bill-c-36-and-canadian-privacy-reform', tipo: 'análise jurídica', confirma: 'Substituição da PIPEDA.' },
      { url: 'https://www.nortonrosefulbright.com/en/insights/publications/2026/06/bill-c-36-the-government-of-canadas-latest-attempt-at-private-sector-privacy-reform', tipo: 'análise jurídica', confirma: 'Novo órgão regulador; terceira tentativa de reforma desde 2020.' },
      { url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm', tipo: 'primária', confirma: 'LGPD, artigo 20.' },
    ],
    evidencias: [
      'Nome "Protecting Privacy and Correcting Harms Act" → incorreto; o nome é Protecting Privacy and Consumer Data Act.',
      '"Canadá quer proibir" → o projeto não proíbe toda precificação personalizada; a regra depende de regulamentação.',
      'Multas de C$ 25 milhões ou 5% do faturamento → valores sem atribuição verificada; não incluídos.',
      'Conteúdo original tinha títulos <h3> com estilos inline; a proposta usa <h2> sem estilos.',
    ],
    nota: 'Correção: a versão anterior informava que o projeto se chamava "Protecting Privacy and Correcting Harms Act" e que proibiria o uso de dados para cobrar preços diferentes. O nome correto é Protecting Privacy and Consumer Data Act, e o texto não prevê uma proibição total: os limites dependerão de regulamentação.',
    imagem: {
      atual: 'Foto de Jason Hafso no Unsplash, via Postimages.',
      proposta: 'Manter a foto com o crédito correto, servida do original.',
      licenca: 'NÃO VERIFICADA DE CONFIRMAÇÃO na página do Unsplash (ID C2keINMOhIE). Licença Unsplash; não é CC0.',
      larguraMinima: 1200,
      alt: 'Bandeira do Canadá hasteada',
      legenda: 'O Projeto C-36 foi apresentado ao Parlamento canadense em 15 de junho de 2026.',
      credito: 'Foto: Jason Hafso/Unsplash',
      observacao: 'Conferir visualmente se a foto mostra a bandeira; se não mostrar, reescrever o alt.',
    },
    linksInternos: [
      { slug: 'trump-assina-decreto-ia', ancora: 'decreto de Trump sobre segurança de modelos de IA' },
      { slug: 'onu-dialogo-global-governanca-ia-genebra-brasil', ancora: 'diálogo global da ONU sobre governança da IA' },
    ],
  },
  {
    slug: 'anthropic-lanca-programa',
    categoria: '💻 Tecnologia',
    original: {
      title: 'Anthropic Lança Programa de US$ 150 Milhões para Levar IA às ONGs — e o Brasil Precisa Prestar Atenção',
      excerpt: 'Anthropic Lança Programa de US$ 150 Milhões para Levar IA às ONGs ',
      metaDescription: 'A empresa por trás do Claude acaba de anunciar um dos maiores programas de IA para impacto social já criados no mundo. […] e acende um sinal de alerta para o Brasil, que ainda engatinha na qualificação de jovens para a nova economia digital.',
      imageUrl: 'https://i.postimg.cc/HLmxmn4n/1781865522480.png',
    },
    title: 'Anthropic lança Claude Corps, programa de US$ 150 milhões para levar IA a ONGs nos EUA',
    seoTitle: 'Claude Corps: Anthropic investe US$ 150 milhões para levar IA a ONGs',
    excerpt: 'Anunciado em 11 de junho de 2026, o Claude Corps vai contratar 1.000 jovens profissionais para trabalhar por um ano em ONGs americanas. No Brasil, estudos recentes mostram por que a qualificação de jovens em IA importa.',
    metaDescription: 'Claude Corps, da Anthropic, prevê US$ 150 milhões e 1.000 bolsistas em ONGs dos EUA. Veja como funciona e o que estudos mostram sobre IA e emprego no Brasil.',
    tags: ['Anthropic', 'Claude', 'ONGs', 'qualificação profissional', 'mercado de trabalho'],
    content: `<p>A Anthropic, empresa que desenvolve o assistente Claude, anunciou em 11 de junho de 2026 o ${a('https://www.anthropic.com/news/claude-corps', 'Claude Corps')}, programa de US$ 150 milhões para levar inteligência artificial a organizações sem fins lucrativos nos Estados Unidos.</p>
<h2>Como funciona</h2>
<ul>
<li>O programa prevê 1.000 participantes, chamados de fellows, alocados em mais de 400 ONGs durante um ano, em tempo integral.</li>
<li>Cada participante recebe salário de US$ 85 mil, com benefícios, e a organização anfitriã recebe US$ 10 mil.</li>
<li>A ${a('https://www.codepath.org/news/introducing-claude-corps', 'CodePath')}, organização de ensino de tecnologia, é a empregadora formal e cuida da formação. A ${a('https://socialfinance.org/work/claude-corps/', 'Social Finance')} também participa da iniciativa.</li>
<li>A primeira turma, de cerca de 100 participantes, começa em outubro de 2026; as inscrições foram até 17 de julho. Novas turmas estão previstas para 2027, com datas que variam entre as páginas oficiais do programa.</li>
</ul>
<p>O programa é restrito aos Estados Unidos. Os requisitos de elegibilidade estão na ${a('https://www.anthropic.com/claude-corps/fellow', 'página oficial')}.</p>
<h2>As críticas</h2>
<p>A ${a('https://fortune.com/2026/06/11/anthropic-claude-corps-nonprofit-fellows-fox-henhouse/', 'Fortune')} registrou críticas de que o programa também leva as ONGs a organizar seu trabalho em torno do Claude, um produto da própria empresa. A Anthropic disse que avaliará os resultados do primeiro ano antes de decidir sobre a continuidade.</p>
<h2>O contexto brasileiro</h2>
<p>Não há anúncio de versão brasileira do programa. Mas o tema da qualificação de jovens é relevante no país. Um ${a('https://blogdoibre.fgv.br/sites/blogdoibre.fgv.br/files/u139/inteligencia_artificial_generativa_e_mercado_de_trabalho_no_brasil.pdf', 'estudo preliminar do FGV IBRE')}, assinado pelo pesquisador Daniel Duque, comparou dados da PNAD Contínua de 2022 e 2025 e estimou que jovens de 18 a 29 anos em ocupações expostas à IA generativa têm chance de emprego cerca de 5% menor e renda cerca de 7% menor (${a('https://olhardigital.com.br/2026/04/19/inteligencia-artificial/ia-ja-reduz-emprego-e-renda-de-jovens-brasileiros-diz-estudo/', 'Olhar Digital')}).</p>
<p>No setor público, o ${a('https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial', 'Plano Brasileiro de Inteligência Artificial')} prevê R$ 23,03 bilhões entre 2024 e 2028, com ações de formação e capacitação. Iniciativas privadas também existem: em junho de 2026, a Microsoft e a Gerando Falcões ${a('https://news.microsoft.com/source/latam/noticias-da-microsoft/gerando-falcoes-e-microsoft-usam-ia-e-gamificacao-para-formar-jovens-da-periferia-para-profissoes-do-futuro/', 'concluíram a primeira turma de um curso')} de IA e gamificação para jovens de 15 a 18 anos de periferias.</p>`,
    fontes: [
      { url: 'https://www.anthropic.com/news/claude-corps', tipo: 'primária', confirma: 'Anúncio, valor, número de participantes, parceiros.' },
      { url: 'https://www.codepath.org/news/introducing-claude-corps', tipo: 'primária (parceira)', confirma: 'Papel da CodePath, salário.' },
      { url: 'https://socialfinance.org/work/claude-corps/', tipo: 'primária (parceira)', confirma: 'Participação da Social Finance.' },
      { url: 'https://www.anthropic.com/claude-corps/fellow', tipo: 'primária', confirma: 'Requisitos, prazo de 17/07/2026 e início da primeira turma.' },
      { url: 'https://www.anthropic.com/claude-corps/host', tipo: 'primária', confirma: 'Organizações anfitriãs e calendário das turmas.' },
      { url: 'https://fortune.com/2026/06/11/anthropic-claude-corps-nonprofit-fellows-fox-henhouse/', tipo: 'imprensa', confirma: 'Data de 11/06/2026 e críticas.' },
      { url: 'https://blogdoibre.fgv.br/sites/blogdoibre.fgv.br/files/u139/inteligencia_artificial_generativa_e_mercado_de_trabalho_no_brasil.pdf', tipo: 'primária (estudo)', confirma: 'Estudo do FGV IBRE.' },
      { url: 'https://olhardigital.com.br/2026/04/19/inteligencia-artificial/ia-ja-reduz-emprego-e-renda-de-jovens-brasileiros-diz-estudo/', tipo: 'imprensa', confirma: 'Resultados de 5% e 7%.' },
      { url: 'https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial', tipo: 'primária', confirma: 'PBIA, R$ 23,03 bilhões em 2024–2028.' },
      { url: 'https://news.microsoft.com/source/latam/noticias-da-microsoft/gerando-falcoes-e-microsoft-usam-ia-e-gamificacao-para-formar-jovens-da-periferia-para-profissoes-do-futuro/', tipo: 'primária', confirma: 'Primeira turma concluída, faixa etária.' },
    ],
    evidencias: [
      '"13 de junho de 2026" → o anúncio foi em 11 de junho.',
      'Receita de US$ 26 bilhões → sem fonte; a receita anualizada já passava de US$ 30 bilhões em abril de 2026. Removido por não ser o tema.',
      'Escritório da Anthropic em São Paulo em 2026 → sem anúncio oficial; em maio de 2026 a empresa indicou escritório só depois de 2027. Removido.',
      'COLAI com 21 jovens e bairros específicos → números e locais não confirmados no comunicado da Microsoft; removidos.',
      '"R$ 490.000" → sem fonte; removido.',
      '30 milhões de trabalhadores expostos → é de estudo complementar com metodologia da OIT; não incluído para evitar mistura de estudos.',
      'Datas conferidas: inscrições até 17/07/2026 e primeira turma em outubro de 2026 (página oficial de participantes). As datas das turmas seguintes divergem entre as páginas oficiais (janeiro de 2027 na página de organizações; 8 de março de 2027 na de participantes); o texto diz apenas "2027".',
      'Requisitos de experiência: a página oficial diz não haver limite de anos de experiência, ao contrário do que a imprensa informou; o texto não cita requisitos e remete à página oficial.',
      'Título sem "o Brasil Precisa Prestar Atenção".',
    ],
    nota: 'Correção: a versão anterior informava que o programa foi lançado em 13 de junho de 2026; o anúncio foi em 11 de junho. Também retiramos afirmações sem fonte sobre a receita da Anthropic, a abertura de escritório em São Paulo e números de um programa brasileiro de capacitação.',
    imagem: {
      atual: 'Postimages (1781865522480.png); origem e licença desconhecidas.',
      proposta: 'Ilustração própria com o nome do programa e os números principais, sem logotipos de terceiros.',
      licenca: 'Ilustração própria: direitos do FuturoAgora.tech. Uso de logotipo ou imagem da Anthropic só com autorização ou dentro dos termos da área de imprensa, a confirmar.',
      larguraMinima: 1200,
      alt: 'Ilustração com o texto Claude Corps: US$ 150 milhões e 1.000 participantes em ONGs dos EUA',
      legenda: 'Claude Corps, programa anunciado pela Anthropic em 11 de junho de 2026.',
      credito: 'Arte: FuturoAgora.tech',
    },
    linksInternos: [
      { slug: 'ia-elimina-empregos', ancora: 'efeitos da IA sobre o emprego' },
      { slug: 'anthropic-restabelece-fable-5-mythos-5', ancora: 'outros anúncios da Anthropic em 2026' },
    ],
  },
  {
    slug: 'ia-data-center',
    categoria: '🤖Inteligência Artificial',
    original: {
      title: 'A IA Que Apaga as Luzes: Como a Corrida por Inteligência Artificial Está Criando uma Crise Global de Energia',
      excerpt: 'Como a Corrida por Inteligência Artificial Está Criando uma Crise Global de Energia',
      metaDescription: 'Enquanto Anthropic ultrapassa a OpenAI em receita e assina megacontratos de computação, o mundo descobre que o verdadeiro gargalo da IA não são os algoritmos — é a tomada de energia elétrica',
      imageUrl: 'https://i.postimg.cc/Vv0r6TSj/ismail-enes-ayhan-l-VZjvw-u9V8-unsplash.jpg',
    },
    title: 'Data centers de IA e energia: o que dizem os números de 2026',
    seoTitle: 'Consumo de energia dos data centers de IA: números da AIE e da ONU',
    excerpt: 'A Agência Internacional de Energia projeta que o consumo dos data centers chegue a cerca de 945 TWh em 2030. Empresas de IA fecham contratos de energia e computação na casa dos gigawatts.',
    metaDescription: 'Data centers consumiram 415 TWh em 2024 e podem chegar a 945 TWh em 2030, segundo a AIE. Veja os contratos de energia das empresas de IA e o debate no Brasil.',
    tags: ['data centers', 'energia', 'inteligência artificial', 'Anthropic', 'Meta'],
    content: `<p>A expansão da inteligência artificial depende de data centers, e data centers dependem de eletricidade. Os números divulgados por organismos internacionais e pelas próprias empresas em 2026 ajudam a dimensionar o desafio.</p>
<h2>Quanto os data centers consomem</h2>
<p>Segundo o relatório ${a('https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai', 'Energy and AI, da Agência Internacional de Energia (AIE)')}, os data centers consumiram cerca de 415 TWh em 2024, perto de 1,5% da eletricidade mundial. No cenário base da AIE, o consumo chega a cerca de 945 TWh em 2030, puxado principalmente pela IA.</p>
<p>Um estudo da Universidade das Nações Unidas divulgado em junho de 2026 (${a('https://unu.edu/inweh/news/environmental-cost-of-AIs-Enrgy-use-carbon-water-and-land-footprints', 'UNU-INWEH')}) estimou 448 TWh em 2025 e calculou que a inferência, ou seja, o uso diário dos modelos, responde por 80% a 90% da energia gasta com IA. O estudo também chama atenção para o consumo de água e de terra (${a('https://news.un.org/en/story/2026/06/1167658', 'ONU News')}).</p>
<h2>Os contratos das empresas</h2>
<ul>
<li><strong>Anthropic:</strong> em abril de 2026, a empresa informou receita anualizada acima de US$ 30 bilhões e ampliou um acordo com Google e Broadcom por capacidade de chips TPU a partir de 2027 (${a('https://techcrunch.com/2026/04/07/anthropic-compute-deal-google-broadcom-tpus/', 'TechCrunch')}). Documento da Broadcom fala em cerca de 3,5 GW (${a('https://www.tomshardware.com/tech-industry/broadcom-expands-anthropic-deal-to-3-5gw-of-google-tpu-capacity-from-2027', "Tom's Hardware")}).</li>
<li><strong>Meta:</strong> em janeiro de 2026, anunciou acordos com Vistra, TerraPower e Oklo para até 6,6 GW de energia nuclear, nova e existente, até 2035 (${a('https://about.fb.com/news/2026/01/meta-nuclear-energy-projects-power-american-ai-leadership/', 'Meta')}).</li>
</ul>
<p>Para comparação, 1 GW é a ordem de grandeza da potência de uma grande usina. Contratos desse porte mostram que a energia passou a ser parte central da estratégia das empresas de IA.</p>
<h2>O que isso significa para o Brasil</h2>
<p>A matriz elétrica brasileira, com alta participação de fontes renováveis, é citada como vantagem para atrair data centers. Os pedidos de conexão à rede, porém, ainda passam por análise, e os números divulgados por órgãos do setor variam conforme a data e o critério. Por isso, esta reportagem não cita um total único de demanda prevista.</p>
<h2>Fato e projeção</h2>
<p>Os valores para 2030 são projeções e dependem de eficiência dos chips, da adoção da IA e de investimentos em geração e transmissão. A própria AIE apresenta cenários alternativos com consumo maior ou menor.</p>`,
    fontes: [
      { url: 'https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai', tipo: 'primária', confirma: '415 TWh em 2024; ~945 TWh em 2030.' },
      { url: 'https://unu.edu/inweh/news/environmental-cost-of-AIs-Enrgy-use-carbon-water-and-land-footprints', tipo: 'primária', confirma: '448 TWh em 2025; inferência 80–90%.' },
      { url: 'https://news.un.org/en/story/2026/06/1167658', tipo: 'primária', confirma: 'Resumo do estudo da UNU.' },
      { url: 'https://techcrunch.com/2026/04/07/anthropic-compute-deal-google-broadcom-tpus/', tipo: 'imprensa', confirma: 'Receita anualizada acima de US$ 30 bi; acordo de TPUs.' },
      { url: 'https://www.tomshardware.com/tech-industry/broadcom-expands-anthropic-deal-to-3-5gw-of-google-tpu-capacity-from-2027', tipo: 'imprensa', confirma: '3,5 GW a partir de 2027.' },
      { url: 'https://about.fb.com/news/2026/01/meta-nuclear-energy-projects-power-american-ai-leadership/', tipo: 'primária', confirma: 'Até 6,6 GW nuclear até 2035.' },
    ],
    evidencias: [
      '"Consumo deve passar de 1.000 TWh até o fim de 2026" → mistura de relatórios; a AIE projeta ~945 TWh em 2030.',
      '"Anthropic, maior empresa de IA do mundo em faturamento" → receita anualizada não é faturamento; a comparação com a OpenAI usa estimativas de analistas. Removido.',
      '"Um rack consome energia de 750 casas" → sem fonte; removido.',
      'Brookings 42%, PJM 49 GW, ABDC US$ 20 bi, ANEEL 2029, 60% fóssil, IPO de US$ 380 bi, 8 de 10 empresas da Fortune 10 → não verificados; removidos.',
      'Microsoft/Constellation (Crane): prazo de 20 anos não confirmado; Amazon/Talen 1,92 GW com cobertura fraca; não incluídos.',
      'EPE: números de pedidos de conexão divergem entre publicações; não incluídos.',
      'Compra da Cursor pela SpaceX (US$ 60 bi, TechCrunch 16/06/2026): confirmada, mas sem relação direta com energia; retirada.',
      '9,3 trilhões de litros de água: aparece em uma única fonte; não incluído.',
      'Linha final "Fontes: Tech Startups" removida; fontes passam a ser links no texto.',
      'Título sem "A IA Que Apaga as Luzes" e "crise global".',
    ],
    nota: 'Correção: a versão anterior afirmava que o consumo de energia dos data centers passaria de 1.000 TWh até o fim de 2026. A projeção da Agência Internacional de Energia é de cerca de 945 TWh em 2030. Também retiramos dados sem fonte verificável, como a comparação entre um rack de servidores e 750 casas.',
    imagem: {
      atual: 'Foto de İsmail Enes Ayhan no Unsplash, via Postimages.',
      proposta: 'Manter a foto (corredor de servidores) com crédito correto, servida do original.',
      licenca: 'NÃO VERIFICADA DE CONFIRMAÇÃO na página do Unsplash (ID lVZjvw-u9V8). Licença Unsplash; não é CC0.',
      larguraMinima: 1200,
      alt: 'Corredor de racks de servidores com cabos em um data center',
      legenda: 'A AIE projeta cerca de 945 TWh de consumo de data centers em 2030.',
      credito: 'Foto: İsmail Enes Ayhan/Unsplash',
    },
    linksInternos: [
      { slug: 'doj-defende-turbinas-a-gas', ancora: 'disputa sobre turbinas a gás da xAI' },
      { slug: 'brasil-polo-mundial-data-centers-ia-investimentos-energia', ancora: 'Brasil como polo de data centers' },
      { slug: 'intel-investimento-irlanda-baratear-ia', ancora: 'investimento da Intel na Irlanda' },
    ],
  },
  {
    slug: 'trump-assina-decreto-ia',
    categoria: '🤖Inteligência Artificial',
    original: {
      title: 'Trump Finalmente Assina Decreto Executivo sobre Inteligência Artificial: O Que Muda para o Mundo e para o Brasil',
      excerpt: 'Trump Finalmente Assina Decreto Executivo sobre Inteligência Artificial',
      metaDescription: 'Depois de semanas de indefinição, idas e vindas políticas e uma primeira tentativa arquivada na gaveta, o presidente dos Estados Unidos, Donald Trump, assinou na noite de segunda-feira o decreto executivo sobre Inteligência Artificial que vai redesenhar a política tecnológica americana.',
      imageUrl: 'https://i.postimg.cc/ncCbsxcg/history-in-hd-05Qv-OWAz-N3I-unsplash.jpg',
    },
    title: 'Trump assina decreto que cria revisão voluntária de segurança para modelos de IA',
    seoTitle: 'Decreto 14409 de Trump: revisão voluntária de modelos de IA',
    excerpt: 'A Ordem Executiva 14409, assinada em 2 de junho de 2026, cria um sistema voluntário para que empresas deem ao governo acesso antecipado a modelos de IA avançados, com foco em cibersegurança.',
    metaDescription: 'Ordem Executiva 14409, assinada por Trump em 2 de junho de 2026, cria acesso voluntário do governo a modelos de IA antes do lançamento. Veja o que muda.',
    tags: ['regulação de IA', 'Estados Unidos', 'Donald Trump', 'cibersegurança', 'modelos de fronteira'],
    content: `<p>O presidente dos Estados Unidos, Donald Trump, assinou em 2 de junho de 2026 a Ordem Executiva 14409, intitulada <em>Promoting Advanced Artificial Intelligence Innovation and Security</em> (Promovendo a Inovação e a Segurança da Inteligência Artificial Avançada). O texto está na ${a('https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/', 'página da Casa Branca')} e foi publicado no ${a('https://www.federalregister.gov/documents/2026/06/05/2026-11415/promoting-advanced-artificial-intelligence-innovation-and-security', 'Federal Register')} em 5 de junho.</p>
<h2>Um decreto adiado</h2>
<p>A assinatura estava prevista para 21 de maio, mas foi adiada horas antes da cerimônia. Trump disse que não queria atrapalhar a liderança americana em IA (${a('https://techcrunch.com/2026/05/21/trump-delays-ai-security-executive-order-i-dont-want-to-get-in-the-way-of-that-leading/', 'TechCrunch')}). A versão assinada é mais branda do que o rascunho debatido em maio.</p>
<h2>O que o decreto prevê</h2>
<ul>
<li><strong>Acesso antecipado voluntário:</strong> empresas podem dar ao governo acesso a modelos de fronteira antes do lançamento, para avaliação de riscos à segurança. O acesso pode começar até 30 dias corridos antes da divulgação; o rascunho de maio previa 90 dias (${a('https://rollcall.com/2026/06/02/executive-order-sets-voluntary-cyber-reviews-for-advanced-ai/', 'Roll Call')}, ${a('https://www.nortonrosefulbright.com/en-us/knowledge/publications/900af3cf/executive-order-establishes-voluntary-early-access-framework-to-frontier-ai-models', 'Norton Rose Fulbright')}).</li>
<li><strong>Prazos para o governo:</strong> em até 60 dias (1º de agosto de 2026), as agências deviam criar um processo sigiloso de testes das capacidades cibernéticas dos modelos e definir o critério para classificar um modelo como de fronteira; outras medidas de defesa cibernética tinham prazo de 30 dias (${a('https://skadden.com/insights/publications/2026/06/new-ai-executive-order', 'Skadden')}).</li>
<li><strong>Foco em cibersegurança:</strong> o decreto prioriza a defesa cibernética de sistemas federais e de segurança nacional e prevê cooperação com parceiros responsáveis pela segurança de infraestruturas críticas (${a('https://www.whitehouse.gov/fact-sheets/2026/06/fact-sheet-president-donald-j.-trump-promotes-advanced-artificial-intelligence-innovation-and-security/', 'resumo da Casa Branca')}).</li>
<li><strong>Sem licença obrigatória:</strong> o texto afirma que nada nele autoriza a criação de um regime obrigatório de licenciamento pelo governo.</li>
</ul>
<h2>Diferença em relação a 2023</h2>
<p>Em outubro de 2023, o então presidente Joe Biden assinou a Ordem Executiva 14110, que exigia que desenvolvedores de modelos muito grandes informassem resultados de testes de segurança ao governo. Trump revogou esse decreto em janeiro de 2025. A nova ordem volta a tratar da segurança dos modelos, mas pela via voluntária.</p>
<h2>E o Brasil?</h2>
<p>O decreto não tem efeito direto no Brasil. Aqui, o principal projeto sobre o tema é o ${a('https://www25.senado.leg.br/web/atividade/materias/-/materia/157233', 'PL 2338/2023')}, de autoria do senador Rodrigo Pacheco, que propõe regras de acordo com o risco de cada sistema de IA. Modelos americanos usados por brasileiros podem passar pela revisão voluntária nos EUA, mas isso não substitui as regras locais de proteção de dados e de defesa do consumidor.</p>`,
    fontes: [
      { url: 'https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/', tipo: 'primária', confirma: 'Texto da ordem, data de assinatura.' },
      { url: 'https://www.federalregister.gov/documents/2026/06/05/2026-11415/promoting-advanced-artificial-intelligence-innovation-and-security', tipo: 'primária', confirma: 'Publicação oficial em 05/06/2026, número 14409.' },
      { url: 'https://www.presidency.ucsb.edu/documents/executive-order-14409-promoting-advanced-artificial-intelligence-innovation-and-security', tipo: 'arquivo acadêmico', confirma: 'Número 14409.' },
      { url: 'https://www.whitehouse.gov/fact-sheets/2026/06/fact-sheet-president-donald-j.-trump-promotes-advanced-artificial-intelligence-innovation-and-security/', tipo: 'primária', confirma: 'Prioridades de defesa cibernética.' },
      { url: 'https://skadden.com/insights/publications/2026/06/new-ai-executive-order', tipo: 'análise jurídica', confirma: 'Prazos de 30 e 60 dias.' },
      { url: 'https://www.nortonrosefulbright.com/en-us/knowledge/publications/900af3cf/executive-order-establishes-voluntary-early-access-framework-to-frontier-ai-models', tipo: 'análise jurídica', confirma: 'Janela de 30 dias; caráter voluntário.' },
      { url: 'https://techcrunch.com/2026/05/21/trump-delays-ai-security-executive-order-i-dont-want-to-get-in-the-way-of-that-leading/', tipo: 'imprensa', confirma: 'Adiamento em 21/05/2026.' },
      { url: 'https://rollcall.com/2026/06/02/executive-order-sets-voluntary-cyber-reviews-for-advanced-ai/', tipo: 'imprensa', confirma: 'Caráter voluntário e janela de acesso.' },
      { url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/157233', tipo: 'primária', confirma: 'PL 2338/2023.' },
    ],
    evidencias: [
      'O texto original descrevia o decreto de janeiro de 2025 (revogação da ordem de Biden, Musk como "czar da eficiência"), não a ordem de junho de 2026. Reescrito.',
      '"Assinou na noite de segunda-feira" → 2 de junho de 2026 foi terça-feira; usada a data.',
      '"Especialistas ouvidos pela FuturoAgora.tech" → entrevistas não documentadas; removido.',
      '"Finalmente" retirado do título.',
      'Janela de até 30 dias corridos e prazo de 60 dias (1º/08/2026) para o processo sigiloso de testes e o critério de modelo de fronteira: confirmados por Skadden, Norton Rose Fulbright, Tom\'s Hardware e TechTarget. O prazo de 30 dias (2/07/2026) refere-se a medidas de defesa cibernética, não à revisão dos modelos.',
      'Ausência de licenciamento obrigatório: seção 3(c) da ordem, conforme o Federal Register.',
      'Não foi localizada informação pública sobre o cumprimento do prazo de 1º de agosto; o texto não afirma que foi cumprido.',
    ],
    nota: 'Correção: a versão anterior descrevia medidas de um decreto de janeiro de 2025 como se fossem do decreto assinado em 2 de junho de 2026, informava a assinatura em uma segunda-feira e citava especialistas ouvidos pelo site sem identificação. O texto foi reescrito com base na Ordem Executiva 14409.',
    imagem: {
      atual: 'Foto de "History in HD" no Unsplash, via Postimages; conteúdo histórico, sem relação com o decreto.',
      proposta: 'Foto oficial da Casa Branca da assinatura de uma ordem executiva por Trump em 2026.',
      licenca: 'NÃO VERIFICADA. Fotos feitas por funcionários federais dos EUA em serviço costumam ser de domínio público, mas é preciso confirmar o autor e a nota de direitos da foto escolhida. Não usar foto de agências (AP, Reuters, Getty).',
      larguraMinima: 1200,
      alt: 'Donald Trump assina documento no Salão Oval da Casa Branca',
      legenda: 'Trump assinou a Ordem Executiva 14409 em 2 de junho de 2026.',
      credito: 'Foto: Casa Branca (domínio público, após confirmação)',
      observacao: 'Se a foto não for da assinatura da EO 14409, a legenda deve dizer "imagem de arquivo" e a data real.',
    },
    linksInternos: [
      { slug: 'canada-proibir-empresas-usar-dados', ancora: 'projeto de privacidade do Canadá' },
      { slug: 'brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21', ancora: 'marco legal da IA no Brasil' },
      { slug: 'usa-china-ia', ancora: 'disputa entre EUA e China pela IA' },
    ],
  },
  {
    slug: 'ia-armas-biologicas',
    categoria: '🤖Inteligência Artificial',
    original: {
      title: 'OpenAI e Anthropic assinam carta para impedir que IA seja usada no desenvolvimento de armas biológicas',
      excerpt: '',
      metaDescription: 'Em um movimento que reforça as crescentes preocupações com os riscos existenciais da inteligência artificial, as gigantes do setor OpenAI e Anthropic uniram forças […]',
      imageUrl: 'https://i.postimg.cc/vmH2gLGf/freddie-addery-Yd-LU4OO1R90-unsplash.jpg',
    },
    title: 'Líderes de OpenAI, Anthropic, Google DeepMind e Microsoft pedem triagem obrigatória de DNA sintético',
    seoTitle: 'Líderes de IA pedem triagem obrigatória de DNA sintético nos EUA',
    excerpt: 'Carta aberta de junho de 2026, assinada por Sam Altman, Dario Amodei, Demis Hassabis e Mustafa Suleyman, pede ao Congresso dos EUA que torne obrigatória a triagem de pedidos de DNA e RNA sintéticos.',
    metaDescription: 'Altman, Amodei, Hassabis e Suleyman assinam carta pedindo triagem obrigatória de pedidos de DNA sintético nos EUA para reduzir riscos de armas biológicas.',
    tags: ['biossegurança', 'OpenAI', 'Anthropic', 'regulação de IA', 'DNA sintético'],
    content: `<p>Executivos das principais empresas de inteligência artificial assinaram em junho de 2026 uma ${a('https://www.thefai.org/posts/in-support-of-mandatory-nucleic-acid-synthesis-screening-and-recordkeeping', 'carta aberta')} que pede ao Congresso dos Estados Unidos regras obrigatórias para a venda de DNA e RNA sintéticos. O objetivo é dificultar que alguém use esses materiais, com ou sem ajuda de IA, para produzir armas biológicas.</p>
<h2>Quem assinou</h2>
<p>Entre os signatários estão Sam Altman (OpenAI), Dario Amodei (Anthropic), Demis Hassabis (Google DeepMind) e Mustafa Suleyman (Microsoft AI), além de cientistas e outros executivos, como Alexandr Wang (${a('https://qz.com/ai-ceos-synthetic-dna-screening-bioweapons-congress-060526', 'Quartz')}, ${a('https://fortune.com/2026/06/05/openai-anthropic-microsoft-ceos-congress-bioweapon-safeguards/', 'Fortune')}, ${a('https://www.euronews.com/health/2026/06/05/tech-giants-warn-ai-safety-gaps-could-hand-bioweapons-to-bad-actors', 'Euronews')}). A carta foi organizada pela Foundation for American Innovation e pelo Institute for Progress.</p>
<h2>O que a carta pede</h2>
<ul>
<li><strong>Triagem obrigatória:</strong> empresas que fabricam DNA e RNA sintéticos devem verificar se as sequências encomendadas são perigosas.</li>
<li><strong>Verificação de clientes:</strong> fornecedores devem confirmar quem está comprando.</li>
<li><strong>Registro dos pedidos:</strong> pedidos e sequências devem ser guardados, para permitir rastrear ameaças que escapem da triagem.</li>
</ul>
<h2>Por que a IA entra nessa discussão</h2>
<p>Os signatários argumentam que modelos de IA cada vez mais capazes podem reduzir a barreira de conhecimento para quem tenta criar agentes biológicos. A triagem de pedidos atua em um ponto físico da cadeia: mesmo que alguém obtenha instruções, ainda precisa comprar o material.</p>
<h2>As objeções</h2>
<p>Críticos argumentam que definir quais sequências são perigosas envolve julgamento e que o custo de cumprir as regras pode pesar sobre empresas menores. As fontes consultadas divergem sobre o estágio de tramitação das propostas legislativas citadas na carta.</p>`,
    fontes: [
      { url: 'https://www.thefai.org/posts/in-support-of-mandatory-nucleic-acid-synthesis-screening-and-recordkeeping', tipo: 'primária', confirma: 'Texto da carta, organizadores, pedidos.' },
      { url: 'https://qz.com/ai-ceos-synthetic-dna-screening-bioweapons-congress-060526', tipo: 'imprensa', confirma: 'Signatários, incluindo Hassabis e Wang.' },
      { url: 'https://fortune.com/2026/06/05/openai-anthropic-microsoft-ceos-congress-bioweapon-safeguards/', tipo: 'imprensa', confirma: 'Signatários e contexto.' },
      { url: 'https://www.euronews.com/health/2026/06/05/tech-giants-warn-ai-safety-gaps-could-hand-bioweapons-to-bad-actors', tipo: 'imprensa', confirma: 'Signatários e data.' },
    ],
    evidencias: [
      'Resumo vazio no original → resumo novo.',
      '"Riscos existenciais" na descrição → a carta trata de risco biológico; retirado.',
      'Título original citava só OpenAI e Anthropic; signatários incluem Google DeepMind e Microsoft AI.',
      'Demis Hassabis e Alexandr Wang confirmados como signatários por Quartz e outras reportagens; organizadores FAI e IFP.',
      'Situação do projeto de lei: fontes divergem; o texto não afirma o estágio.',
    ],
    nota: 'Atualização: o texto foi ampliado com os signatários, os organizadores e os três pedidos da carta. Retiramos da descrição a expressão "riscos existenciais", que não corresponde ao tema da carta.',
    imagem: {
      atual: 'Foto de Freddie Addery no Unsplash, via Postimages.',
      proposta: 'Manter a foto com crédito correto, servida do original.',
      licenca: 'NÃO VERIFICADA DE CONFIRMAÇÃO na página do Unsplash (ID YdLU4OO1R90). Licença Unsplash; não é CC0.',
      larguraMinima: 1200,
      alt: 'Amostras em tubos de ensaio em um laboratório',
      legenda: 'A carta pede triagem obrigatória de pedidos de DNA e RNA sintéticos.',
      credito: 'Foto: Freddie Addery/Unsplash',
      observacao: 'Conferir visualmente o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'modelos-ia-openai-anthropic-escapam-testes-seguranca', ancora: 'testes de segurança de modelos de IA' },
      { slug: 'trump-assina-decreto-ia', ancora: 'revisão voluntária de modelos de IA nos EUA' },
    ],
  },
];
