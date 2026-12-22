// Fase 5.1 — lote 05, artigos 46 a 50. Proposta para aprovação: nada aqui altera o banco.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos2 = [
  {
    slug: 'big-walk-fenomeno-coop-melhor-jogo-2026-steam',
    recomendacao: 'corrigir',
    justificativa: 'O lançamento e a boa recepção estão confirmados, mas "o jogo mais bem avaliado de 2026" é incorreto: a nota de 94 vale para a versão de PC, variou, e outro jogo tinha a mesma nota.',
    diagnostico: [
      'Título afirma que é "o jogo mais bem avaliado de 2026"; Sektori também tinha 94, e Big Walk aparece em segundo nas listas consultadas.',
      'Nota de 94 não especifica a plataforma (PC); a versão de PS5 tinha 86.',
      'Número máximo de jogadores (12) sem fonte conferida.',
      'Foto genérica de paisagem com crédito "Unsplash / CC0".',
    ],
    title: 'Big Walk, dos criadores de Untitled Goose Game, está entre os jogos mais bem avaliados de 2026',
    seoTitle: 'Big Walk está entre os jogos mais bem avaliados de 2026',
    excerpt: 'Lançado em 4 de agosto de 2026 pelo estúdio australiano House House, Big Walk, jogo cooperativo sobre caminhar e conversar, chegou a 94 no Metacritic na versão de PC e entrou na lista dos títulos mais bem avaliados do ano.',
    metaDescription: 'Big Walk, do House House, lançado em 4/08/2026, chegou a 94 no Metacritic no PC e está entre os jogos mais bem avaliados de 2026. Veja os detalhes.',
    tags: ['Big Walk', 'House House', 'jogos cooperativos', 'Metacritic', 'games'],
    content: `<p>Big Walk, jogo cooperativo do estúdio australiano House House, criador de Untitled Goose Game, foi lançado em 4 de agosto de 2026 para PC, Mac, PlayStation 5 e Nintendo Switch 2. A recepção da crítica colocou o jogo entre os mais bem avaliados do ano, segundo a ${a('https://www.nme.com/news/gaming-news/big-walk-best-reviewed-game-2026-untitled-goose-game-3960657', 'NME')} e o ${a('https://opencritic.com/news/35646/big-walk-has-come-out-of-nowhere-to-compete-with-the-highest-rated-games-of-the-year', 'OpenCritic')}.</p>
<h2>O que é o jogo</h2>
<p>Em Big Walk, os jogadores caminham juntos e resolvem desafios conversando entre si. A comunicação por voz de proximidade, em que só se ouve quem está perto, é parte da mecânica de quebra-cabeças, como descreveu o ${a('https://www.techtimes.com/articles/323135/20260805/big-walk-review-house-house-turned-proximity-chat-puzzle-mechanic.htm', 'Tech Times')}.</p>
<h2>As notas</h2>
<p>A versão de PC chegou a 94 no Metacritic, depois de oscilar entre 92 e 94; a de PlayStation 5 ficou em 86. Com isso, Big Walk passou a disputar o topo das listas do ano com Sektori, que também tinha 94, e apareceu à frente de grandes lançamentos do ano, de acordo com o ${a('https://www.notebookcheck.net/Indie-game-beats-Forza-6-Why-this-new-co-op-ranks-so-high-on-Metacritic.1364511.0.html', 'Notebookcheck')}. Notas agregadas mudam conforme novas críticas são publicadas.</p>
<h2>Por que importa</h2>
<p>O desempenho de um jogo de estúdio pequeno, centrado na conversa, ao lado de produções de grande orçamento, reforça a força dos estúdios independentes e dos jogos cooperativos que valorizam a interação entre amigos.</p>`,
    fontes: [
      { url: 'https://www.nme.com/news/gaming-news/big-walk-best-reviewed-game-2026-untitled-goose-game-3960657', tipo: 'imprensa especializada', confirma: 'Lançamento em 04/08/2026; plataformas; recepção da crítica.' },
      { url: 'https://opencritic.com/news/35646/big-walk-has-come-out-of-nowhere-to-compete-with-the-highest-rated-games-of-the-year', tipo: 'agregador de críticas', confirma: 'Big Walk disputa o topo das notas do ano.' },
      { url: 'https://www.techtimes.com/articles/323135/20260805/big-walk-review-house-house-turned-proximity-chat-puzzle-mechanic.htm', tipo: 'imprensa especializada', confirma: 'Voz de proximidade como mecânica; variação da nota.' },
      { url: 'https://www.notebookcheck.net/Indie-game-beats-Forza-6-Why-this-new-co-op-ranks-so-high-on-Metacritic.1364511.0.html', tipo: 'imprensa especializada', confirma: 'Notas por plataforma; Sektori com 94; comparação com grandes lançamentos.' },
    ],
    evidencias: [
      'Data e plataformas confirmadas (NME).',
      'Nota de 94 restrita à versão de PC; PS5 com 86; Sektori com a mesma nota (Notebookcheck, Tech Times).',
      'Título sem "o mais bem avaliado de 2026".',
      'Retirados o número máximo de jogadores (12) e números de vendas sem fonte conferida.',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: ['Número máximo de jogadores por partida (retirado; conferir na página oficial ou na Steam).'],
    nota: 'Correção: a versão anterior afirmava que Big Walk era o jogo mais bem avaliado de 2026. A nota de 94 vale para a versão de PC, e outro jogo tinha a mesma nota. O título e o texto foram ajustados, com as notas por plataforma e links para as fontes.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1501555088652-021faa106b9b) com w=800, paisagem genérica sem relação direta com o jogo.',
      proposta: 'Usar imagem oficial do kit de imprensa do House House, com crédito "Divulgação/House House", após conferir os termos.',
      licenca: LICENCA.imprensa,
      larguraMinima: 1200,
      alt: 'Cena de Big Walk com personagens caminhando em uma paisagem aberta',
      legenda: 'Big Walk foi lançado em 4 de agosto de 2026.',
      credito: 'Divulgação/House House',
    },
    linksInternos: [
      { slug: 'estigma-ia-games-steam-30-por-cento-rejeicao', ancora: 'o uso de IA nos jogos da Steam' },
      { slug: 'witcher-3-remastered-gratuito-switch-2-battlenet', ancora: 'The Witcher 3 no Switch 2' },
      { slug: 'gta-6-jogo-do-ano-the-game-awards-2026', ancora: 'o The Game Awards 2026' },
    ],
  },
  {
    slug: 'nvidia-parceria-wall-street-500-bilhoes-ia',
    recomendacao: 'corrigir',
    justificativa: 'O anúncio está confirmado, mas os US$ 500 bilhões são uma meta de captação em memorandos não vinculantes, não um acordo fechado; o título e a meta description exageram.',
    diagnostico: [
      'Título fala em "Aliança de US$ 500 bilhões" e a meta description em "acordo histórico"; são memorandos de entendimento com meta de captação.',
      'Data (10/08/2026) e lista completa de parceiros incompletas (faltam Apollo, Blackstone e Brookfield).',
      'Garantia de até US$ 125 bilhões e críticas de "financiamento circular" ausentes.',
      'Imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Nvidia e gestoras de Wall Street querem mobilizar US$ 500 bilhões para financiar infraestrutura de IA',
    seoTitle: 'Nvidia e Wall Street miram US$ 500 bi para infraestrutura de IA',
    excerpt: 'Em 10 de agosto de 2026, a Nvidia assinou memorandos de entendimento com Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs e KKR para criar plataformas de financiamento de infraestrutura de IA, com meta de mobilizar mais de US$ 500 bilhões.',
    metaDescription: 'Nvidia e seis gestoras assinaram em 10/08/2026 memorandos para mobilizar mais de US$ 500 bi em infraestrutura de IA. Veja o que foi acertado e as críticas.',
    tags: ['Nvidia', 'data centers', 'investimentos', 'Wall Street', 'infraestrutura de IA'],
    content: `<p>A Nvidia anunciou em 10 de agosto de 2026 memorandos de entendimento com seis grandes gestoras e bancos (Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs e KKR) para criar plataformas de financiamento de infraestrutura de inteligência artificial. A meta é mobilizar mais de US$ 500 bilhões de capital de terceiros, segundo a ${a('https://fortune.com/2026/08/11/nvidia-500-billion-ai-financing/', 'Fortune')} e o ${a('https://thenextweb.com/news/nvidia-500bn-compute-financing-platforms', 'The Next Web')}.</p>
<h2>Como funcionaria</h2>
<p>A proposta é tratar a capacidade de computação, isto é, data centers e os chips dentro deles, como um ativo financiável de longo prazo, de forma semelhante a imóveis ou obras de infraestrutura. O CEO da Nvidia, Jensen Huang, mencionou uma garantia de até US$ 125 bilhões por parte da empresa.</p>
<h2>O que ainda não está definido</h2>
<p>Os memorandos não são contratos definitivos. Não foram divulgados termos, prazos nem a divisão dos recursos entre os participantes, e os US$ 500 bilhões são uma meta de captação, de acordo com o ${a('https://www.thenationalnews.com/business/markets/2026/08/11/nvidia-turns-to-wall-street-giants-to-raise-500bn-for-ai-infrastructure/', 'The National')}.</p>
<h2>As críticas</h2>
<p>Analistas apontam o risco de "financiamento circular": a fornecedora dos chips ajuda a financiar a compra dos próprios chips, o que pode inflar a demanda. A preocupação se soma às dúvidas sobre o retorno dos investimentos bilionários em IA e sobre a rapidez com que os chips perdem valor com o lançamento de novas gerações.</p>
<h2>Por que importa</h2>
<p>A construção de data centers de IA exige volumes de capital que superam o caixa das próprias empresas de tecnologia. A entrada de gestoras de investimentos amplia as fontes de recursos, mas também espalha o risco pelo sistema financeiro.</p>`,
    fontes: [
      { url: 'https://fortune.com/2026/08/11/nvidia-500-billion-ai-financing/', tipo: 'imprensa', confirma: 'Anúncio de 10/08/2026; parceiros; meta de US$ 500 bi; garantia de até US$ 125 bi.' },
      { url: 'https://thenextweb.com/news/nvidia-500bn-compute-financing-platforms', tipo: 'imprensa especializada', confirma: 'Plataformas de financiamento de computação.' },
      { url: 'https://www.thenationalnews.com/business/markets/2026/08/11/nvidia-turns-to-wall-street-giants-to-raise-500bn-for-ai-infrastructure/', tipo: 'imprensa', confirma: 'Memorandos sem termos nem cronograma; meta de captação.' },
    ],
    evidencias: [
      'Data, parceiros, meta e garantia confirmados (Fortune, The Next Web).',
      'Caráter não vinculante e ausência de termos confirmados (The National).',
      'Título sem "aliança" e meta description sem "acordo histórico".',
      'Críticas de financiamento circular registradas (checagem da Fase 5).',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: [],
    nota: 'Correção: esclarecemos que o anúncio de 10 de agosto de 2026 é composto por memorandos de entendimento, sem termos definitivos, e que os US$ 500 bilhões são uma meta de captação. Incluímos todos os participantes e as críticas ao modelo.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1590283603385-17ffb3a7f29f) com w=800, imagem genérica de mercado financeiro.',
      proposta: 'Manter a foto com 1200 px ou mais e crédito do fotógrafo, ou usar foto oficial da Nvidia.',
      licenca: `${LICENCA.unsplash} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Gráficos do mercado financeiro em uma tela',
      legenda: 'Nvidia e gestoras querem mobilizar mais de US$ 500 bilhões para infraestrutura de IA.',
      credito: 'Foto: [nome do fotógrafo]/Unsplash (conferir na página da foto)',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'brasil-polo-mundial-data-centers-ia-investimentos-energia', ancora: 'os data centers de IA no Brasil' },
      { slug: 'intel-investimento-irlanda-baratear-ia', ancora: 'o investimento da Intel na Irlanda' },
      { slug: 'ia-data-center', ancora: 'a corrida por data centers de IA' },
    ],
  },
  {
    slug: 'anthropic-restabelece-fable-5-mythos-5',
    recomendacao: 'corrigir',
    justificativa: 'O fato está correto, mas o texto foi cadastrado seis semanas depois do restabelecimento e o trata como novidade; atribui a origem da suspensão a um relatório da Amazon sem fonte e credita uma imagem à hospedagem.',
    diagnostico: [
      'Restabelecimento em 01/07/2026 e liberação parcial em 27/06 sem datas; a matéria foi cadastrada em 14/08.',
      'Origem atribuída a um relatório de pesquisadores da Amazon sem fonte; o governo não explicou o motivo.',
      'Seções sobre "framework de jailbreaks" e "novas proteções técnicas" sem fonte conferida.',
      'Imagem no corpo com crédito "Postimages".',
    ],
    title: 'Anthropic restabelece o acesso global ao Claude Fable 5 e ao Mythos 5 após suspensão do governo dos EUA',
    seoTitle: 'Anthropic restabelece Fable 5 e Mythos 5 após suspensão nos EUA',
    excerpt: 'Os modelos Claude Fable 5 e Mythos 5 ficaram cerca de três semanas com acesso restrito a estrangeiros por diretiva do Departamento de Comércio dos EUA, de 12 de junho de 2026. O acesso global foi restabelecido a partir de 1º de julho.',
    metaDescription: 'Suspensos em 12/06/2026 por diretiva do Departamento de Comércio, o Fable 5 e o Mythos 5 da Anthropic voltaram ao acesso global a partir de 1º/07.',
    tags: ['Anthropic', 'Claude', 'controle de exportação', 'regulação de IA', 'Estados Unidos'],
    content: `<p>O Departamento de Comércio dos Estados Unidos determinou em 12 de junho de 2026 a restrição do acesso de estrangeiros aos modelos Claude Fable 5 e Claude Mythos 5, da Anthropic, com base em controles de exportação. A restrição durou cerca de três semanas: o Mythos 5 teve liberação parcial em 27 de junho, e os controles foram suspensos com restabelecimento do acesso global a partir de 1º de julho, segundo o ${a('https://techcrunch.com/2026/06/30/trump-drops-restrictions-on-anthropics-mythos-and-fable-models/', 'TechCrunch')}, o ${a('https://www.axios.com/2026/06/27/commerce-anthropic-mythos-restrictions-lift', 'Axios')} e a ${a('https://www.aljazeera.com/economy/2026/7/1/us-lifts-restrictions-on-powerful-ai-models-fable-mythos-anthropic-says', 'Al Jazeera')}.</p>
<h2>O motivo</h2>
<p>O governo americano não detalhou publicamente o motivo da suspensão. A cobertura consultada menciona preocupação com o acesso de um grupo ligado à China aos modelos, como registrou o ${a('https://wccftech.com/anthropic-restores-claude-mythos-and-fable-access-as-commerce-department-lifts-export-controls-it-never-explained/amp/?type=AI', 'Wccftech')}. A versão anterior deste texto atribuía a origem do caso a um relatório de pesquisadores da Amazon, informação que não foi confirmada.</p>
<h2>Um precedente</h2>
<p>Foi um caso raro de suspensão de um produto comercial de IA por ordem do governo dos EUA, como ressaltou a ${a('https://www.cio.com/article/4191550/us-reverses-export-restrictions-on-anthropics-fable-5-mythos-5-ai-models.html', 'CIO')}. No mesmo período, a OpenAI teve o lançamento do GPT-5.6 restrito a parceiros até a aprovação do governo.</p>
<h2>Por que importa</h2>
<p>O episódio mostra que modelos de IA de ponta passaram a ser tratados como tecnologia sensível, sujeita a controles semelhantes aos aplicados a chips avançados. Para empresas e usuários fora dos EUA, isso cria o risco de interrupções de acesso por decisões governamentais.</p>`,
    fontes: [
      { url: 'https://techcrunch.com/2026/06/30/trump-drops-restrictions-on-anthropics-mythos-and-fable-models/', tipo: 'imprensa especializada', confirma: 'Suspensão das restrições aos modelos.' },
      { url: 'https://www.axios.com/2026/06/27/commerce-anthropic-mythos-restrictions-lift', tipo: 'imprensa', confirma: 'Liberação parcial do Mythos 5 em 27/06/2026.' },
      { url: 'https://www.aljazeera.com/economy/2026/7/1/us-lifts-restrictions-on-powerful-ai-models-fable-mythos-anthropic-says', tipo: 'imprensa', confirma: 'Restabelecimento a partir de 01/07/2026.' },
      { url: 'https://wccftech.com/anthropic-restores-claude-mythos-and-fable-access-as-commerce-department-lifts-export-controls-it-never-explained/amp/?type=AI', tipo: 'imprensa especializada', confirma: 'Governo não explicou o motivo; preocupação com grupo ligado à China.' },
      { url: 'https://www.cio.com/article/4191550/us-reverses-export-restrictions-on-anthropics-fable-5-mythos-5-ai-models.html', tipo: 'imprensa especializada', confirma: 'Reversão dos controles de exportação.' },
    ],
    evidencias: [
      'Datas da diretiva (12/06), liberação parcial (27/06) e restabelecimento (01/07/2026) confirmadas.',
      'Retirado o relatório da Amazon como origem, sem fonte localizada.',
      'Retiradas seções técnicas sobre proteções e classificação de jailbreaks sem fonte conferida.',
      'O comunicado da própria Anthropic não foi localizado nesta revisão; a matéria se apoia em imprensa.',
      'Crédito "Postimages" retirado.',
    ],
    naoVerificadas: ['Relatório de pesquisadores da Amazon como origem da suspensão (retirado).', 'Detalhes das novas proteções técnicas adotadas pela Anthropic (retirados; conferir no comunicado da empresa).'],
    nota: 'Correção: incluímos as datas da suspensão (12 de junho), da liberação parcial (27 de junho) e do restabelecimento (1º de julho de 2026). Retiramos a atribuição da origem do caso a um relatório da Amazon, que não foi confirmada, e corrigimos o crédito de uma imagem.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1618005182384-a83a8bd57fbe) com w=800, imagem abstrata.',
      proposta: 'Manter a imagem abstrata com 1200 px ou mais e crédito do fotógrafo.',
      licenca: LICENCA.unsplash,
      larguraMinima: 1200,
      alt: 'Imagem abstrata com formas coloridas',
      legenda: 'O acesso global aos modelos foi restabelecido a partir de 1º de julho de 2026.',
      credito: 'Foto: [nome do fotógrafo]/Unsplash (conferir na página da foto)',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', ancora: 'a liberação do GPT-5.6 após aprovação do governo' },
      { slug: 'modelos-ia-openai-anthropic-escapam-testes-seguranca', ancora: 'o relatório do AISI sobre o Mythos 5' },
      { slug: 'trump-assina-decreto-ia', ancora: 'o decreto de Trump sobre IA' },
    ],
  },
  {
    slug: 'google-lanca-pixel-11-tensor-g6-gemini',
    recomendacao: 'corrigir',
    justificativa: 'O lançamento está confirmado, mas há erro de preço (US$ 899 é o Pixel 11 básico, não o Pro) e um dado de design sem fonte.',
    diagnostico: [
      'Preço errado: "a partir de US$ 899 para o Pixel 11 Pro"; o Pro custa US$ 1.099.',
      'Barra de câmera "40% mais fina" não localizada no comunicado.',
      'Data do evento (12/08/2026) e chegada às lojas (20/08) incompletas.',
      'Imagem com crédito "divulgação/Google" e duas com "Unsplash / CC0".',
    ],
    title: 'Google lança Pixel 11 com chip Tensor G6 e mais recursos do Gemini no aparelho',
    seoTitle: 'Pixel 11: Google lança linha com chip Tensor G6 e Gemini',
    excerpt: 'No Made by Google 2026, em 12 de agosto, em Nova York, o Google apresentou o Pixel 11, o 11 Pro, o 11 Pro XL e o 11 Pro Fold, com chip Tensor G6, além do Pixel Watch 5 e do Pixel Tag. Os preços começam em US$ 899.',
    metaDescription: 'O Google lançou em 12/08/2026 o Pixel 11, 11 Pro, Pro XL e Pro Fold com Tensor G6. Preços de US$ 899 (Pixel 11) a US$ 1.299 (Pro XL) nos EUA.',
    tags: ['Google', 'Pixel 11', 'Tensor G6', 'Gemini', 'smartphones'],
    content: `<p>O Google apresentou em 12 de agosto de 2026, no evento Made by Google, em Nova York, a linha Pixel 11: Pixel 11, Pixel 11 Pro, Pixel 11 Pro XL e Pixel 11 Pro Fold. Todos usam o novo chip Tensor G6. No mesmo evento foram lançados o Pixel Watch 5 e o Pixel Tag, segundo o ${a('https://blog.google/products-and-platforms/devices/pixel/google-pixel-11-pro-xl/', 'blog oficial do Google')} e o ${a('https://9to5google.com/2026/08/12/made-by-google-2026-announcements/', '9to5Google')}. Os aparelhos chegam às lojas em 20 de agosto.</p>
<h2>Preços</h2>
<p>Nos Estados Unidos, o Pixel 11 custa a partir de US$ 899, o Pixel 11 Pro a partir de US$ 1.099 e o Pixel 11 Pro XL a partir de US$ 1.299, de acordo com o ${a('https://www.ghacks.net/2026/08/13/google-announces-pixel-11-lineup-pixel-watch-5-and-pixel-tag-at-made-by-google-2026/', 'gHacks')} e o ${a('https://gcn.com/pixel-11-google-launches-3nm-tensor/20945/', 'GCN')}.</p>
<h2>O Tensor G6</h2>
<p>O Tensor G6 é fabricado em processo de 3 nanômetros. A aposta do Google não é superar concorrentes em desempenho bruto, mas executar no próprio aparelho, sem depender da nuvem, mais tarefas de inteligência artificial com o Gemini Nano, como resumos, edição de fotos e recursos de assistente.</p>
<h2>O que ainda é promessa</h2>
<p>Parte dos recursos de IA anunciados chega de forma gradual e pode depender do idioma e do país. A autonomia de bateria e o desempenho do chip no uso diário só poderão ser avaliados em testes independentes.</p>`,
    fontes: [
      { url: 'https://blog.google/products-and-platforms/devices/pixel/google-pixel-11-pro-xl/', tipo: 'primária (Google)', confirma: 'Linha Pixel 11 com Tensor G6.' },
      { url: 'https://9to5google.com/2026/08/12/made-by-google-2026-announcements/', tipo: 'imprensa especializada', confirma: 'Evento em 12/08/2026; Pixel Watch 5 e Pixel Tag; chegada em 20/08.' },
      { url: 'https://www.ghacks.net/2026/08/13/google-announces-pixel-11-lineup-pixel-watch-5-and-pixel-tag-at-made-by-google-2026/', tipo: 'imprensa especializada', confirma: 'Preços: US$ 899, 1.099 e 1.299.' },
      { url: 'https://gcn.com/pixel-11-google-launches-3nm-tensor/20945/', tipo: 'imprensa especializada', confirma: 'Preços e chip de 3 nm.' },
    ],
    evidencias: [
      'Evento, modelos, data e chegada confirmados (Google, 9to5Google).',
      'Preço corrigido: US$ 899 é o Pixel 11 básico; Pro US$ 1.099; Pro XL US$ 1.299.',
      'Retirada a barra de câmera "40% mais fina", não localizada no comunicado.',
      'Retirados detalhes do LED "HiLight" e de carregamento sem fonte conferida nesta revisão.',
      'Preço do Pixel 11 Pro Fold não incluído por não constar das fontes consultadas.',
    ],
    naoVerificadas: ['Preço do Pixel 11 Pro Fold.', 'Disponibilidade e preços no Brasil.'],
    nota: 'Correção: a versão anterior informava que o Pixel 11 Pro custava a partir de US$ 899. Esse é o preço do Pixel 11; o Pro custa a partir de US$ 1.099. Também retiramos um dado de design que não consta do anúncio oficial e incluímos links para as fontes.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1598327105666-5b89351aff97) com w=800, celular genérico que não é o Pixel 11.',
      proposta: 'Usar imagem oficial do kit de imprensa do Google, com crédito "Divulgação/Google", após conferir os termos.',
      licenca: `${LICENCA.imprensa} Alternativa: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Celulares Pixel 11 e Pixel 11 Pro lado a lado',
      legenda: 'A linha Pixel 11 foi apresentada em 12 de agosto de 2026.',
      credito: 'Divulgação/Google',
    },
    linksInternos: [
      { slug: 'google-lanca-gemini-3-7-flash-codigo-agentes', ancora: 'o Gemini 3.7 Flash' },
      { slug: 'android-12-novas-armas-golpes-roubo-celular-pix', ancora: 'as proteções do Android 17 contra golpes' },
      { slug: 'apple-corrige-falha-imageio-iphone-spyware', ancora: 'a correção de segurança da Apple' },
    ],
  },
  {
    slug: 'nasa-voyager-2-big-bang-energia',
    recomendacao: 'corrigir',
    justificativa: 'O conteúdo está confirmado pelo JPL; falta o link do comunicado, um link interno ficou desatualizado (resgate do Swift) e o crédito da imagem cita a hospedagem.',
    diagnostico: [
      'Comunicado do JPL (04/08/2026) sem link.',
      'Link interno diz que o robô LINK "foi lançado para tentar salvar o Swift", sem informar que o resgate foi cancelado em 19/08/2026.',
      'Crédito "NASA/JPL-Caltech / Postimages" em imagem do corpo.',
      'Capa do Unsplash igual à de outro artigo (detector LZ).',
    ],
    title: 'Manobra "Big Bang" da NASA prolonga a missão científica da Voyager 2',
    seoTitle: 'Manobra "Big Bang" prolonga a missão da Voyager 2',
    excerpt: 'Engenheiros do JPL, da NASA, executaram uma manobra apelidada de "Big Bang" que liberou energia na Voyager 2 e evitou o desligamento de mais um instrumento em 2026. Os três instrumentos restantes devem funcionar por pelo menos mais um ano.',
    metaDescription: 'Com a manobra "Big Bang", a NASA liberou energia na Voyager 2 e manteve seus três instrumentos científicos por pelo menos mais um ano. Entenda.',
    tags: ['Voyager 2', 'NASA', 'JPL', 'espaço interestelar', 'exploração espacial'],
    content: `<p>Engenheiros do Laboratório de Propulsão a Jato (JPL), da NASA, executaram na Voyager 2 uma manobra apelidada de "Big Bang", que liberou energia elétrica e evitou o desligamento de mais um instrumento científico antes do fim de 2026. O resultado foi anunciado em 4 de agosto de 2026 pelo ${a('https://www.jpl.nasa.gov/news/nasa-engineers-help-prolong-voyager-2s-science-mission/', 'JPL')} e no ${a('https://science.nasa.gov/blogs/voyager/2026/08/04/nasa-engineers-help-prolong-voyager-2s-science-mission/', 'blog da missão')}.</p>
<h2>Por que falta energia</h2>
<p>A Voyager 2, lançada em 1977, é alimentada por geradores que convertem em eletricidade o calor do decaimento do plutônio. A produção cai cerca de 4 watts por ano, o que obriga a equipe a desligar sistemas e instrumentos para manter a sonda funcionando.</p>
<h2>O que foi a manobra</h2>
<p>A manobra reorganizou o uso de energia a bordo para liberar a margem necessária; os detalhes técnicos estão no comunicado do JPL. Segundo a NASA, os três instrumentos científicos restantes devem continuar operando por pelo menos mais um ano. A ${a('https://www.scientificamerican.com/article/nasas-voyager-2-survives-daring-big-bang-maneuver/', 'Scientific American')} detalhou os riscos da operação, feita com comandos que levam horas para chegar à sonda.</p>
<h2>Por que importa</h2>
<p>A Voyager 2 é, com a Voyager 1, uma das duas únicas sondas a enviar dados diretamente do espaço interestelar. Cada ano extra de operação amplia o registro das condições fora da bolha de influência do Sol.</p>`,
    fontes: [
      { url: 'https://www.jpl.nasa.gov/news/nasa-engineers-help-prolong-voyager-2s-science-mission/', tipo: 'primária (NASA/JPL)', confirma: 'Manobra "Big Bang"; instrumento preservado; mais um ano de operação.' },
      { url: 'https://science.nasa.gov/blogs/voyager/2026/08/04/nasa-engineers-help-prolong-voyager-2s-science-mission/', tipo: 'primária (NASA)', confirma: 'Data do anúncio (04/08/2026); perda de cerca de 4 W por ano.' },
      { url: 'https://www.scientificamerican.com/article/nasas-voyager-2-survives-daring-big-bang-maneuver/', tipo: 'divulgação científica', confirma: 'Riscos e descrição da manobra.' },
    ],
    evidencias: [
      'Manobra, data e prazos confirmados pelo JPL e pela NASA.',
      'Link interno do Swift atualizado com o cancelamento do resgate em 19/08/2026 (lote 03).',
      'Retirados detalhes técnicos da manobra e planos para a Voyager 1 não conferidos nesta revisão.',
      'Crédito corrigido para NASA/JPL-Caltech, sem a hospedagem.',
    ],
    naoVerificadas: ['Plano de repetir a manobra na Voyager 1 (retirado; conferir no comunicado).'],
    nota: 'Atualização: incluímos o link para o comunicado da NASA de 4 de agosto de 2026, atualizamos a referência à missão de resgate do telescópio Swift, cancelada em agosto, e corrigimos o crédito de uma imagem, que citava o serviço de hospedagem.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1462331940025-496dfbfc7564) com w=800, a mesma usada no artigo sobre o detector LZ.',
      proposta: 'Usar ilustração oficial da Voyager da NASA/JPL-Caltech, servida da origem e com crédito.',
      licenca: LICENCA.nasa,
      larguraMinima: 1200,
      alt: 'Ilustração da sonda Voyager com sua antena voltada para a Terra',
      legenda: 'Representação artística da sonda Voyager.',
      credito: 'NASA/JPL-Caltech',
    },
    linksInternos: [
      { slug: 'nasa-missao-resgate-telescopio-swift-robo-link', ancora: 'a missão de resgate do Swift, cancelada em agosto de 2026' },
      { slug: 'cometa-interestelar-3i-atlas-descoberta-nasa', ancora: 'o cometa interestelar 3I/ATLAS' },
      { slug: 'nasa-fotografa-cratera-falcon-9-lua', ancora: 'a cratera do Falcon 9 na Lua' },
    ],
  },
];
