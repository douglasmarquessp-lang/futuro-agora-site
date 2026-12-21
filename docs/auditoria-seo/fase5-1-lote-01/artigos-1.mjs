// Fase 5.1 — lote 01, artigos 1 a 5. Proposta para aprovação: nada aqui altera o banco.
// Cada texto usa apenas fatos com fonte listada em `fontes`. Datas de publicação não são tocadas.
const a = (href, text) => `<a href="${href}" rel="noopener noreferrer">${text}</a>`;

export const artigos1 = [
  {
    slug: 'bmw-m4-alto-desempenho',
    categoria: '💻Tecnologia',
    original: {
      title: 'BMW M4, ID. Polo GTI e a Nova Era do Carro de Alto Desempenho no Brasil: Entre Combustão e Eletrificação',
      excerpt: 'BMW M4 ultrapassa R$ 1 milhão enquanto o ID. Polo GTI elétrico simboliza a disputa entre tradição, emoção e o futuro dos esportivos.',
      metaDescription: null,
      imageUrl: 'https://i.postimg.cc/QCHLVXY2/file-00000000fbcc71f588e96cbbb870c990.png',
    },
    title: 'BMW M4 Competition chega ao Brasil e Volkswagen mostra o ID. Polo GTI elétrico',
    seoTitle: 'BMW M4 Competition no Brasil e o elétrico ID. Polo GTI: preços e ficha',
    excerpt: 'A BMW abriu a pré-venda do M4 Competition no Brasil com preços de R$ 908.950 a R$ 1.015.950, enquanto a Volkswagen apresentou a versão final do ID. Polo GTI, primeiro GTI 100% elétrico.',
    metaDescription: 'M4 Competition de 510 cv chega ao Brasil por R$ 908.950 a R$ 1.015.950; VW mostra o ID. Polo GTI elétrico de 226 cv. Veja dados oficiais e o que muda.',
    tags: ['BMW M4', 'Volkswagen ID. Polo GTI', 'carros esportivos', 'carros elétricos', 'mercado automotivo'],
    content: `<p>Dois anúncios de maio de 2026 mostram caminhos diferentes para o carro de alto desempenho. No Brasil, a BMW abriu a pré-venda do M4 Competition, cupê de seis cilindros a combustão. Na Europa, a Volkswagen apresentou a versão de produção do ID. Polo GTI, o primeiro carro com a sigla GTI movido apenas a bateria.</p>
<h2>BMW M4 Competition: preços e ficha técnica no Brasil</h2>
<p>Segundo o ${a('https://www.press.bmwgroup.com/brazil/article/detail/T0457470PT/bmw-m4-competition-tem-chegada-confirmada-ao-brasil-e-desembarca-no-primeiro-semestre', 'comunicado da BMW do Brasil')}, o M4 Competition tem chegada confirmada ao país no primeiro semestre. A imprensa especializada informou dois preços de pré-venda: ${a('https://www.vrum.com.br/mercado/2026/05/7419819-novo-bmw-m4-competition-esta-em-pre-venda-no-brasil-veja-precos.html', 'R$ 908.950 para o M4 Competition e R$ 1.015.950 para o M4 Competition Track')}. Apenas a versão Track passa de R$ 1 milhão.</p>
<p>O motor é um seis cilindros em linha de 3,0 litros com dois turbos, de 510 cv e 650 Nm, ligado a um câmbio automático de oito marchas, de acordo com o ${a('https://autoentusiastas.com.br/2026/05/bmw-m4-competition-chega-ao-brasil-com-510-cv-e-tracao-traseira/', 'Autoentusiastas')}.</p>
<h2>ID. Polo GTI: o GTI elétrico</h2>
<p>A Volkswagen mostrou o ID. Polo GTI como conceito no IAA Mobility de 2025 e apresentou a versão final em maio de 2026, durante as 24 Horas de Nürburgring. Pelos ${a('https://www.volkswagen-newsroom.com/en/the-all-new-electric-id-polo-gti-19785', 'dados oficiais da Volkswagen')}, o hatch tem 166 kW (226 cv), 290 Nm, acelera de 0 a 100 km/h em 6,8 segundos e usa bateria de 52 kWh líquidos, com recarga rápida em corrente contínua de até 105 kW.</p>
<p>Nas fontes consultadas não há anúncio de venda do ID. Polo GTI no Brasil. O modelo deve ser lido, por enquanto, como referência do que a marca prepara para a Europa.</p>
<h2>O que os dois lançamentos dizem sobre o segmento</h2>
<p>A sigla GTI nasceu com o Golf de 1976, e a Volkswagen ${a('https://www.volkswagen-newsroom.com/en/the-new-id-polo-gti-clubsport-concept-world-premiere-20871', 'comemora os 50 anos do GTI em 2026')}. Levar o nome a um carro elétrico é uma aposta de que desempenho e eletrificação podem caber no mesmo produto de entrada.</p>
<p>O M4 segue a linha oposta: motor a combustão de alta potência e preço de carro de luxo importado. Para o consumidor brasileiro, a diferença prática está no acesso. Um é um importado acima de R$ 900 mil já disponível em pré-venda; o outro ainda não tem confirmação de chegada ao país.</p>
<p>A comparação não indica qual caminho vai prevalecer. Mostra que, em 2026, os fabricantes oferecem ao mesmo tempo esportivos a combustão e elétricos com apelo esportivo, e que preço e disponibilidade continuam decidindo o que chega ao mercado nacional.</p>`,
    fontes: [
      { url: 'https://www.press.bmwgroup.com/brazil/article/detail/T0457470PT/bmw-m4-competition-tem-chegada-confirmada-ao-brasil-e-desembarca-no-primeiro-semestre', tipo: 'primária', confirma: 'Chegada do M4 Competition ao Brasil no primeiro semestre.' },
      { url: 'https://www.vrum.com.br/mercado/2026/05/7419819-novo-bmw-m4-competition-esta-em-pre-venda-no-brasil-veja-precos.html', tipo: 'imprensa', confirma: 'Preços de pré-venda R$ 908.950 e R$ 1.015.950.' },
      { url: 'https://autoentusiastas.com.br/2026/05/bmw-m4-competition-chega-ao-brasil-com-510-cv-e-tracao-traseira/', tipo: 'imprensa', confirma: '510 cv, 650 Nm, seis cilindros biturbo, câmbio automático de 8 marchas.' },
      { url: 'https://www.volkswagen-newsroom.com/en/the-all-new-electric-id-polo-gti-19785', tipo: 'primária', confirma: 'ID. Polo GTI: 166 kW, 290 Nm, 0–100 km/h em 6,8 s, 52 kWh, DC até 105 kW; estreia em Nürburgring.' },
      { url: 'https://www.volkswagen-newsroom.com/en/at-a-glance-id-polo-gti-20376', tipo: 'primária', confirma: 'Resumo oficial do ID. Polo GTI.' },
      { url: 'https://www.volkswagen-newsroom.com/en/the-new-id-polo-gti-clubsport-concept-world-premiere-20871', tipo: 'primária', confirma: '50 anos do GTI (Golf GTI de 1976).' },
    ],
    evidencias: [
      '"BMW M4 volta ao Brasil com preço acima de um milhão" → incorreto: só a versão Track (R$ 1.015.950) passa de R$ 1 milhão; o Competition custa R$ 908.950.',
      '"530 cavalos" → corrigido para 510 cv (comunicado BMW e Autoentusiastas).',
      '"Câmbio de dupla embreagem" → removido: o modelo usa câmbio automático de 8 marchas.',
      '"Agora, em 2024 e 2025" → removido; os fatos são de 2025 e 2026.',
      'Texto original termina no meio de uma frase ("carregador portátil na mochila"); a proposta é um texto completo.',
      'Tração não é informada: as fontes divergem (traseira em Autoentusiastas, xDrive em outras). Confirmar no material oficial antes de citar.',
      'Preço europeu do ID. Polo GTI omitido: depende de incentivo informado só por fontes secundárias.',
    ],
    nota: 'Correção: a versão anterior informava que o BMW M4 custava mais de R$ 1 milhão e tinha 530 cv. O M4 Competition tem 510 cv e preço de pré-venda de R$ 908.950; apenas a versão Track, de R$ 1.015.950, ultrapassa R$ 1 milhão. Também retiramos a menção a câmbio de dupla embreagem e completamos o texto, que estava interrompido.',
    imagem: {
      atual: 'Postimages (file-0000…fbcc…png). Nome de arquivo típico de imagem gerada por IA; origem e licença não comprovadas.',
      proposta: 'Foto oficial do M4 Competition no BMW Group PressClub Brasil (página do comunicado T0457470PT).',
      licenca: 'PENDENTE. O PressClub exige aceitar os termos de uso; confirmar se permitem uso editorial em site com anúncios e qual crédito exigem. Não presumir autorização por ser site oficial.',
      alternativa: 'Se os termos não permitirem, manter a imagem atual somente com a legenda "Imagem ilustrativa gerada por IA" e sem representar um modelo real como fotografia.',
      larguraMinima: 1200,
      alt: 'BMW M4 Competition cupê em foto de divulgação da fabricante',
      legenda: 'BMW M4 Competition, cuja pré-venda no Brasil começou em maio de 2026.',
      credito: 'Divulgação/BMW Group (após confirmação dos termos)',
    },
    linksInternos: [
      { slug: 'o-esportivo-alemao', ancora: 'Bovensiepen 05 GT, perua de 800 cv baseada no BMW M5 Touring' },
      { slug: 'nevada-aprova-robotaxis-tesla-waymo-uber-las-vegas', ancora: 'Nevada aprova robotáxis em Las Vegas' },
    ],
  },
  {
    slug: '5-funcoes-samsung',
    categoria: '💻Tecnologia',
    recomendacao: 'Reescrever com base apenas em documentação oficial da Samsung (proposta abaixo) ou despublicar. A despublicação só ocorre com autorização expressa do responsável editorial.',
    original: {
      title: '5 funções escondidas do seu Samsung que você provavelmente não conhece',
      excerpt: 'A seguir, vamos detalhar cada uma dessas funções e explicar como você pode acessá-las no seu aparelho Samsung.',
      metaDescription: 'Se você usa um celular Samsung há anos e acha que conhece bem o sistema One UI, prepare-se para se surpreender. […] Recentemente, o site Android Authority revelou cinco funcionalidades ocultas […]',
      imageUrl: 'https://i.postimg.cc/wBqThxgR/amanz-mz-NVf-DZMUPA-unsplash.jpg',
    },
    title: 'Três recursos pouco conhecidos dos celulares Galaxy e como usá-los',
    seoTitle: 'Recursos pouco conhecidos do Samsung Galaxy: medir, traduzir e mais',
    excerpt: 'Medição Rápida, tradução pela câmera com o Bixby Vision e o painel lateral Edge Panel estão em muitos celulares Galaxy. Veja onde ficam e quais limitações a Samsung indica.',
    metaDescription: 'Veja como usar a Medição Rápida, a tradução do Bixby Vision e o Edge Panel em celulares Samsung Galaxy, com base na documentação oficial da Samsung.',
    tags: ['Samsung Galaxy', 'One UI', 'dicas de celular', 'Bixby Vision', 'Android'],
    content: `<p>Os celulares Samsung Galaxy trazem recursos que muita gente não usa por não saber onde ficam. Esta lista reúne apenas funções descritas pela própria Samsung em suas páginas de suporte. A disponibilidade muda conforme o modelo, a versão da One UI e a região, então vale conferir no seu aparelho.</p>
<h2>1. Medição Rápida (Quick Measure)</h2>
<p>A Samsung lista o Quick Measure entre os recursos de realidade aumentada da AR Zone, para estimar medidas de objetos e distâncias com a câmera, sem trena (${a('https://www.samsung.com/us/support/answer/ANS00091463/', 'página de apps da Samsung')}). O resultado é uma estimativa: para medidas que exigem precisão, use uma trena.</p>
<h2>2. Tradução pela câmera com o Bixby Vision</h2>
<p>Segundo o ${a('https://www.samsung.com/us/support/answer/ANS10002530/', 'suporte da Samsung')}, basta abrir a Câmera, tocar em Mais, depois em Bixby Vision e escolher Traduzir. Ao apontar a câmera para um texto, a tradução aparece sobre a imagem e pode ser copiada. Os idiomas disponíveis variam por versão; a ${a('https://www.samsung.com/sg/support/apps-services/the-languages-bixby-vision-translation-feature-supports/', 'Samsung mantém uma lista de idiomas suportados')}.</p>
<h2>3. Bixby Vision para acessibilidade</h2>
<p>O Bixby Vision também tem modos de acessibilidade, que descrevem cenas e leem textos em voz alta para pessoas com baixa visão. A Samsung explica como ativá-los em ${a('https://www.samsung.com/latin_en/support/apps-services/how-to-activate-bixby-vision-for-accessibility/', 'sua página de suporte')}.</p>
<h2>Antes de procurar no seu aparelho</h2>
<ul>
<li>Atualize o sistema em Configurações &gt; Atualização de software.</li>
<li>Se um item não aparecer, o recurso pode não existir no seu modelo ou na sua região.</li>
<li>Prefira as páginas de suporte da Samsung a aplicativos de terceiros que prometem as mesmas funções.</li>
</ul>`,
    fontes: [
      { url: 'https://www.samsung.com/us/support/answer/ANS00091463/', tipo: 'primária', confirma: 'Quick Measure na AR Zone.' },
      { url: 'https://www.samsung.com/us/support/answer/ANS10002530/', tipo: 'primária', confirma: 'Passos da tradução no Bixby Vision.' },
      { url: 'https://www.samsung.com/sg/support/apps-services/the-languages-bixby-vision-translation-feature-supports/', tipo: 'primária', confirma: 'Lista de idiomas do Bixby Vision.' },
      { url: 'https://www.samsung.com/latin_en/support/apps-services/how-to-activate-bixby-vision-for-accessibility/', tipo: 'primária', confirma: 'Modos de acessibilidade do Bixby Vision.' },
    ],
    evidencias: [
      'App "Ferramentas Samsung" com bússola, régua e nível → não encontrado em documentação oficial; removido. A bússola e a régua do Edge Panel aparecem só em reportagens (Android Authority e reproduções), sem página da Samsung: não incluídas.',
      'Analisador de Wi-Fi → aparece só em reportagens sobre o menu Connectivity Labs, sem documentação oficial em português; removido.',
      'Atribuição das funções a uma reportagem do Android Authority → removida; o texto passa a citar a Samsung.',
      'Título "5 funções" reduzido a 3, pois só três têm documentação oficial.',
      'Ressalva: as páginas oficiais localizadas são dos EUA, de Singapura e da América Latina (inglês). Antes de aprovar, conferir se há equivalentes no suporte da Samsung Brasil e trocar os links.',
      'Meta description original era um parágrafo inteiro; substituída por texto de até 160 caracteres.',
    ],
    nota: 'Atualização: este artigo foi reescrito para incluir apenas recursos descritos na documentação oficial da Samsung. Retiramos a menção a um aplicativo "Ferramentas Samsung", cuja existência não foi confirmada.',
    imagem: {
      atual: 'Foto de amanz no Unsplash (nome do arquivo indica a origem), hospedada no Postimages.',
      proposta: 'Manter a foto atual, servida a partir do original no Unsplash, com o crédito correto.',
      licenca: 'PENDENTE DE CONFIRMAÇÃO na página da foto (unsplash.com/photos/… com o ID mz-NVf-DZMUPA). Licença Unsplash: uso gratuito, inclusive comercial; não é CC0; crédito não obrigatório, mas adotado. O domínio unsplash.com não está acessível nesta sessão.',
      larguraMinima: 1200,
      alt: 'Mão segurando um smartphone Samsung Galaxy com a tela acesa',
      legenda: 'Recursos da One UI variam conforme o modelo e a versão do sistema.',
      credito: 'Foto: amanz/Unsplash',
    },
    linksInternos: [
      { slug: 'android-12-novas-armas-golpes-roubo-celular-pix', ancora: 'recursos do Android contra golpes e roubo de celular' },
      { slug: 'google-lanca-pixel-11-tensor-g6-gemini', ancora: 'lançamento do Pixel 11' },
    ],
  },
  {
    slug: 'o-esportivo-alemao',
    categoria: '💻Tecnologia',
    original: {
      title: 'Bovensiepen 05 GT: O Esportivo Alemão Discreto que Esconde um Desempenho Impressionante',
      excerpt: 'Bovensiepen 05 GT: O Esportivo Alemão Discreto que Esconde um Desempenho Impressionante',
      metaDescription: 'O mercado automotivo de alto desempenho está acostumado a ver máquinas exuberantes […] há um verdadeiro monstro mecânico pronto para impressionar.',
      imageUrl: 'https://i.postimg.cc/7Y0yL5jm/file-000000007abc720e8975a7ef0f2d819c.png',
    },
    title: 'Bovensiepen 05 GT: a perua de 800 cv baseada no BMW M5 Touring',
    seoTitle: 'Bovensiepen 05 GT: perua híbrida de 800 cv baseada no BMW M5 Touring',
    excerpt: 'A Bovensiepen, marca criada pela família fundadora da Alpina, apresentou o 05 GT: perua derivada do BMW M5 Touring, com V8 híbrido plug-in de 800 cv e preço de 198.900 euros na Alemanha.',
    metaDescription: 'Bovensiepen 05 GT usa o V8 híbrido do BMW M5 Touring com 800 cv e 1.100 Nm, custa 198.900 euros e tem entregas previstas para o fim de 2026.',
    tags: ['Bovensiepen', 'BMW M5 Touring', 'carros esportivos', 'híbridos plug-in', 'Alemanha'],
    content: `<p>A Bovensiepen, de Buchloe, na Alemanha, apresentou em junho de 2026 o 05 GT, uma perua de alto desempenho construída sobre o BMW M5 Touring. É o segundo modelo da marca, depois do Bovensiepen Zagato, derivado do BMW M4.</p>
<h2>Quem é a Bovensiepen</h2>
<p>A marca pertence à família Bovensiepen, que fundou a Alpina. Desde que a BMW assumiu os direitos sobre o nome Alpina, a família passou a usar o próprio sobrenome em seus carros. A empresa é dirigida pelos irmãos Andreas e Florian Bovensiepen, filhos do fundador da Alpina, Burkard Bovensiepen, e o design do 05 GT é assinado por Frank Stephenson (${a('https://www.bmwblog.com/2026/06/14/bovensiepen-05-gt-800-hp-m5-price-specs/', 'BMWBlog')}).</p>
<h2>Motor e desempenho</h2>
<p>O conjunto mecânico parte do V8 4,4 litros biturbo híbrido plug-in do M5. Na Bovensiepen, a potência combinada chega a 800 cv e o torque a 1.100 Nm. A marca informa aceleração de 0 a 100 km/h em menos de 3,6 segundos e velocidade máxima de 306 km/h, segundo a ${a('https://www.auto-motor-und-sport.de/neuheiten/bovensiepen-05-gt-bmw-m5-touring-alternative-aus-buchloe/', 'auto motor und sport')}.</p>
<h2>Preço e produção</h2>
<p>O preço base na Alemanha é de 198.900 euros, com primeiras entregas previstas para o quarto trimestre de 2026 e produção estimada em cerca de 100 unidades por ano. Não há anúncio de venda oficial no Brasil.</p>
<h2>Discreto por escolha</h2>
<p>Como nos antigos Alpina, a proposta é um carro de grande desempenho com visual contido: sem aerofólios grandes, com rodas e acabamento exclusivos e foco em conforto para viagens longas. O 05 GT disputa o mesmo nicho do próprio M5 Touring, com produção menor e mais personalização.</p>`,
    fontes: [
      { url: 'https://www.bmwblog.com/2026/06/14/bovensiepen-05-gt-800-hp-m5-price-specs/', tipo: 'imprensa', confirma: 'Base M5 Touring, 800 cv, preço, entregas no 4º tri, direção da empresa e design de Frank Stephenson.' },
      { url: 'https://www.auto-motor-und-sport.de/neuheiten/bovensiepen-05-gt-bmw-m5-touring-alternative-aus-buchloe/', tipo: 'imprensa', confirma: 'Ficha técnica (1.100 Nm, 0–100 abaixo de 3,6 s, 306 km/h) e Buchloe.' },
    ],
    evidencias: [
      '"Fundada por Burkard Bovensiepen" → incorreto: Burkard fundou a Alpina e já faleceu; a Bovensiepen é dirigida pelos filhos Andreas e Florian.',
      'Texto original sem potência, preço, base técnica ou datas → acrescentados com fontes.',
      'Expressões "monstro mecânico" e "Esconde um Desempenho Impressionante" retiradas do título e da descrição.',
      'Ressalva: 1.100 Nm, 306 km/h, 100 unidades/ano e o Zagato vêm de imprensa especializada (BMWBlog, auto motor und sport, Auto Bild, Carscoops); não foi localizado comunicado oficial da Bovensiepen acessível nesta sessão.',
    ],
    nota: 'Correção: a versão anterior afirmava que a Bovensiepen foi fundada por Burkard Bovensiepen. Ele fundou a Alpina; a Bovensiepen é dirigida por seus filhos, Andreas e Florian Bovensiepen. O texto também foi ampliado com dados técnicos e de preço.',
    imagem: {
      atual: 'Postimages (file-0000…7abc…png). Nome típico de imagem gerada por IA; não mostra o carro real; origem e licença não comprovadas.',
      proposta: 'Foto oficial do 05 GT disponibilizada pela Bovensiepen à imprensa.',
      licenca: 'PENDENTE. Solicitar à Bovensiepen autorização por escrito ou confirmar os termos da área de imprensa. Até lá, não usar fotos de reportagens de terceiros.',
      alternativa: 'Manter a imagem atual apenas com a legenda "Imagem ilustrativa gerada por IA; não representa o modelo real".',
      larguraMinima: 1200,
      alt: 'Perua Bovensiepen 05 GT em foto de divulgação',
      legenda: 'Bovensiepen 05 GT, perua de 800 cv derivada do BMW M5 Touring.',
      credito: 'Divulgação/Bovensiepen (após autorização)',
    },
    linksInternos: [
      { slug: 'bmw-m4-alto-desempenho', ancora: 'BMW M4 Competition chega ao Brasil' },
    ],
  },
  {
    slug: 'doj-defende-turbinas-a-gas',
    categoria: '💻Tecnologia',
    original: {
      title: "DOJ defende turbinas a gás não autorizadas da xAI de Elon Musk como questão de 'segurança nacional e energética'",
      excerpt: "DOJ defende turbinas a gás não autorizadas da xAI de Elon Musk como questão de 'segurança nacional e energética'",
      metaDescription: 'A batalha em torno das turbinas a gás instaladas sem permissão pela xAI […] trata-se, segundo o governo americano, de uma questão diretamente ligada à segurança nacional, econômica e energética do país.',
      imageUrl: 'https://i.postimg.cc/CLwShybQ/eduardo-buscariolli-zn-KUv5-vadk-unsplash.jpg',
    },
    title: 'Departamento de Justiça dos EUA pede arquivamento de ação contra turbinas da xAI no Mississippi',
    seoTitle: 'DOJ pede arquivamento de ação contra turbinas da xAI no Mississippi',
    excerpt: 'O governo dos EUA entrou na ação da NAACP contra as turbinas a gás que abastecem o data center Colossus 2, da xAI, em Southaven, e alegou razões de segurança nacional e energética.',
    metaDescription: 'Governo dos EUA pediu em 16 de junho de 2026 o arquivamento da ação da NAACP contra turbinas a gás da xAI em Southaven, citando segurança nacional e energética.',
    tags: ['xAI', 'data centers', 'energia', 'meio ambiente', 'Estados Unidos'],
    content: `<p>O Departamento de Justiça dos Estados Unidos (DOJ) pediu, em 16 de junho de 2026, para intervir na ação movida contra a xAI, empresa de inteligência artificial de Elon Musk, e solicitou o arquivamento do processo. A ação questiona turbinas a gás usadas para abastecer o data center Colossus 2, em Southaven, no Mississippi, perto da divisa com Memphis.</p>
<h2>O que diz a ação</h2>
<p>A ação foi movida pela NAACP na Justiça Federal do Mississippi. A entidade afirma que as turbinas operam sem as licenças de emissão exigidas pela Lei do Ar Limpo (Clean Air Act). A ação cita 27 turbinas; reportagens posteriores falam em até 57 unidades no local (${a('https://www.utilitydive.com/news/doj-intervenes-xai-data-center-gas-turbine-lawsuit/823267/', 'Utility Dive')}, ${a('https://mississippitoday.org/2026/05/25/elon-musk-xai-dater-center-mississippi/', 'Mississippi Today')}).</p>
<h2>O argumento do governo</h2>
<p>Segundo a ${a('https://news.bloomberglaw.com/ip-law/trump-doj-argues-xai-gas-turbines-are-key-for-national-security', 'Bloomberg Law')} e a ${a('https://www.aljazeera.com/economy/2026/6/17/trump-administration-seeks-to-halt-air-pollution-lawsuit-against-xai-data', 'Al Jazeera')}, o DOJ afirma que o caso afeta a segurança nacional, econômica e energética do país. Para o governo, a disputa não deveria ser decidida em uma ação movida por particulares.</p>
<h2>A reação</h2>
<p>A organização ambiental ${a('https://earthjustice.org/press/2026/trump-administration-attempts-massive-power-grab-in-defense-of-musks-xai', 'Earthjustice')}, que atua no caso, classificou a intervenção como uma tentativa de esvaziar o direito de comunidades afetadas de recorrer à Justiça. Moradores da região relatam preocupação com a qualidade do ar.</p>
<h2>Por que o caso importa</h2>
<p>Data centers de IA precisam de muita energia, e algumas empresas recorrem a geração própria a gás enquanto aguardam conexão à rede elétrica. A decisão do juiz pode indicar se essas instalações temporárias precisam passar pelo mesmo licenciamento ambiental de outras fontes de emissão. Nas fontes consultadas, de junho de 2026, o pedido de arquivamento ainda não havia sido julgado.</p>`,
    fontes: [
      { url: 'https://news.bloomberglaw.com/ip-law/trump-doj-argues-xai-gas-turbines-are-key-for-national-security', tipo: 'imprensa', confirma: 'Argumento de segurança nacional do DOJ.' },
      { url: 'https://www.aljazeera.com/economy/2026/6/17/trump-administration-seeks-to-halt-air-pollution-lawsuit-against-xai-data', tipo: 'imprensa', confirma: 'Pedido de arquivamento.' },
      { url: 'https://www.utilitydive.com/news/doj-intervenes-xai-data-center-gas-turbine-lawsuit/823267/', tipo: 'imprensa', confirma: 'Intervenção, Southaven, Colossus 2, 27 turbinas.' },
      { url: 'https://mississippitoday.org/2026/05/25/elon-musk-xai-dater-center-mississippi/', tipo: 'imprensa', confirma: 'Contexto local e número de turbinas.' },
      { url: 'https://earthjustice.org/press/2026/trump-administration-attempts-massive-power-grab-in-defense-of-musks-xai', tipo: 'parte do processo', confirma: 'Posição dos autores.' },
    ],
    evidencias: [
      '"Memphis, no Tennessee" → a ação de 2026 trata de Southaven (Mississippi), sede do Colossus 2.',
      '"Mais de 30 turbinas" → a ação cita 27; reportagens posteriores falam em até 57.',
      'Afirmações sobre posicionamentos da EPA e postagens de Musk no X → sem fonte localizada; removidas.',
      'Removidos do texto por falta de link primário nesta sessão: data de abertura da ação (abril de 2026), detalhes do argumento jurídico sobre a Lei do Ar Limpo e os pedidos do governador Tate Reeves e do Pentágono, relatados por Route Fifty, Mississippi Free Press, ABC News e UPI.',
      'Pendência: obter a petição do DOJ no PACER/CourtListener para citar a fonte primária; não acessível nesta sessão.',
      'Pendência: verificar se houve decisão sobre o pedido depois de junho de 2026 antes de republicar.',
    ],
    nota: 'Correção: a versão anterior situava o caso em Memphis (Tennessee) e mencionava "mais de 30 turbinas". A ação trata do data center Colossus 2, em Southaven (Mississippi), e cita 27 turbinas. Também retiramos afirmações sem fonte sobre a EPA e publicações de Elon Musk.',
    imagem: {
      atual: 'Foto de Eduardo Buscariolli no Unsplash, via Postimages; não mostra o local do caso.',
      proposta: 'Manter a foto (imagem genérica de infraestrutura) com crédito correto e legenda que não sugira ser o local do caso.',
      licenca: 'PENDENTE DE CONFIRMAÇÃO na página do Unsplash (ID znKUv5-vadk). Licença Unsplash; não é CC0.',
      larguraMinima: 1200,
      alt: 'Instalação industrial com tubulações e chaminés',
      legenda: 'Imagem ilustrativa de instalação industrial; não retrata o data center da xAI.',
      credito: 'Foto: Eduardo Buscariolli/Unsplash',
    },
    linksInternos: [
      { slug: 'ia-data-center', ancora: 'o consumo de energia dos data centers de IA' },
      { slug: 'brasil-polo-mundial-data-centers-ia-investimentos-energia', ancora: 'investimentos em data centers no Brasil' },
    ],
  },
  {
    slug: 'strictlyvc-los-angeles',
    categoria: '💡Inovação',
    original: {
      title: 'StrictlyVC Los Angeles 2025: Defesa, Inteligência Artificial e Captação de Recursos Dominam o Maior Evento de Tech da Costa Oeste',
      excerpt: 'StrictlyVC Los Angeles 2025: Defesa, Inteligência Artificial e Captação de Recursos Dominam o Maior Evento de Tech da Costa Oeste',
      metaDescription: 'O cenário de tecnologia e inovação global está de olho em Los Angeles. No próximo dia 18 de junho de 2025, a cidade californiana sedia mais uma edição do StrictlyVC Los Angeles […]',
      imageUrl: 'https://i.postimg.cc/9QxhBVL1/file-000000001744720eb5de685b8ebed606.png',
    },
    title: 'StrictlyVC Los Angeles 2026 reuniu investidores com foco em defesa, IA física e captação',
    seoTitle: 'StrictlyVC Los Angeles 2026: defense tech, IA e captação de recursos',
    excerpt: 'O evento da TechCrunch aconteceu em 18 de junho de 2026, em El Segundo, na Califórnia, com programação voltada a tecnologia de defesa, IA aplicada ao mundo físico e captação de recursos.',
    metaDescription: 'StrictlyVC Los Angeles 2026 foi em 18 de junho, em El Segundo, com foco em defense tech, IA física e captação. Veja o que se sabe e por que importa a startups.',
    tags: ['StrictlyVC', 'venture capital', 'startups', 'defense tech', 'TechCrunch'],
    content: `<p>A TechCrunch realizou o StrictlyVC Los Angeles em 18 de junho de 2026, no campus da Aerospace Corporation, em El Segundo, na Califórnia. A ${a('https://techcrunch.com/events/strictlyvc-los-angeles-2026/', 'página oficial do evento')} apresentou a noite como um encontro de investidores e fundadores com foco em tecnologia de defesa, IA aplicada ao mundo físico e captação de recursos.</p>
<h2>O formato</h2>
<p>O StrictlyVC é uma série de encontros curtos, com entrevistas no palco e espaço para contatos entre fundadores e investidores. Diferentemente de grandes feiras, reúne um público pequeno e voltado a quem investe ou busca investimento.</p>
<h2>Os temas da edição</h2>
<p>A escolha de El Segundo não é casual: a região concentra empresas aeroespaciais e de defesa. Entre os participantes anunciados pela organização estava Ethan Thornton, fundador da Mach Industries, empresa de sistemas de defesa. A programação completa não foi localizada nas fontes consultadas, por isso esta reportagem não lista outros palestrantes.</p>
<h2>O que isso diz para quem empreende no Brasil</h2>
<p>O interesse de fundos americanos por defesa e por IA que opera máquinas e sensores mostra onde parte do capital de risco está concentrada em 2026. Para startups brasileiras, o sinal é de que investidores pedem aplicações concretas, com clientes e receita, e não apenas modelos de IA genéricos. Quem pretende captar fora do país pode acompanhar esses eventos pela cobertura da TechCrunch, que publica entrevistas gravadas após cada edição.</p>`,
    fontes: [
      { url: 'https://techcrunch.com/events/strictlyvc-los-angeles-2026/', tipo: 'primária (organizador)', confirma: 'Data, local, temas e convite a investidores e fundadores.' },
    ],
    evidencias: [
      '"StrictlyVC Los Angeles 2025" e "18 de junho de 2025" → o evento foi em 18/06/2026.',
      'Texto em tempo futuro → reescrito no passado, pois o evento já ocorreu.',
      '"Maior Evento de Tech da Costa Oeste" → exagero sem fonte; retirado.',
      'Pipefy e Nuvemshop descritas como startups de IA → classificação incorreta e sem relação com o evento; retiradas.',
      'Erro de digitação "Discussions" no texto → texto reescrito.',
      'Ethan Thornton (Mach Industries) consta em reportagens que reproduzem o anúncio da TechCrunch; confirmar na página oficial antes de aprovar.',
    ],
    nota: 'Correção: a versão anterior informava que o StrictlyVC Los Angeles ocorreria em 18 de junho de 2025. O evento foi realizado em 18 de junho de 2026, em El Segundo (Califórnia). Também retiramos a descrição de "maior evento de tecnologia da Costa Oeste", que não tem fonte.',
    imagem: {
      atual: 'Postimages (file-0000…1744…png). Nome típico de imagem gerada por IA; origem e licença não comprovadas.',
      proposta: 'Ilustração própria (gráfico com data, local e temas do evento) produzida pelo responsável editorial, ou foto oficial do evento com autorização escrita da TechCrunch.',
      licenca: 'PENDENTE. Ilustração própria: direitos do FuturoAgora.tech. Foto da TechCrunch: só com autorização.',
      alternativa: 'Manter a atual com a legenda "Imagem ilustrativa gerada por IA".',
      larguraMinima: 1200,
      alt: 'Ilustração com o nome do evento StrictlyVC Los Angeles 2026 e os temas defense tech, IA e captação',
      legenda: 'StrictlyVC Los Angeles 2026, realizado em El Segundo, na Califórnia.',
      credito: 'Arte: FuturoAgora.tech',
    },
    linksInternos: [
      { slug: 'nvidia-parceria-wall-street-500-bilhoes-ia', ancora: 'parceria da Nvidia com Wall Street para financiar IA' },
      { slug: 'ia-elimina-empregos', ancora: 'efeitos da IA sobre o emprego' },
    ],
  },
];
