// Fase 5.1 — lote 02, artigos 6 a 10. Proposta para aprovação: nada aqui altera o banco.
const a = (href, text) => `<a href="${href}" rel="noopener noreferrer">${text}</a>`;

const UNSPLASH = 'Licença Unsplash: uso gratuito, inclusive comercial, sem exigência de crédito, mas não é CC0 nem domínio público.';
const PEXELS = 'Licença Pexels: uso gratuito, inclusive comercial; não é CC0 nem domínio público.';
const SINTETICA = 'NÃO VERIFICADA. O nome do arquivo (file-0000…) é típico de imagem gerada por ferramenta de IA. Confirmar a origem; se for sintética, identificar como "Imagem ilustrativa gerada por IA".';

export const artigos2 = [
  {
    slug: 'ia-mais-poderosa-do-mundo',
    title: 'GPT-5.6: governo dos EUA pediu lançamento restrito, e liberação ampla saiu em julho',
    seoTitle: 'GPT-5.6: lançamento restrito a pedido dos EUA e liberação em julho',
    excerpt: 'Em 26 de junho de 2026, a OpenAI limitou o GPT-5.6 a cerca de 20 parceiros a pedido do governo dos EUA. Depois de testes federais, o modelo foi liberado ao público em 9 de julho.',
    metaDescription: 'A OpenAI restringiu o GPT-5.6 a parceiros a pedido do governo dos EUA em junho de 2026. Após testes federais, o modelo chegou ao público em 9 de julho.',
    tags: ['OpenAI', 'GPT-5.6', 'regulação de IA', 'Estados Unidos', 'segurança cibernética'],
    content: `<p>Em 26 de junho de 2026, a OpenAI anunciou a família de modelos GPT-5.6, mas restringiu o acesso a cerca de 20 parceiros, a pedido do governo dos Estados Unidos. Segundo a ${a('https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', 'TechCrunch')} e a ${a('https://www.axios.com/2026/06/26/openai-gpt-sol-terra-luna-trump', 'Axios')}, a empresa aceitou o pedido, mas afirmou que esse tipo de restrição não deveria se tornar a regra.</p>
<h2>Por que o lançamento foi restrito</h2>
<p>O governo dos EUA queria avaliar as capacidades de segurança cibernética do modelo antes da liberação ampla. A OpenAI informou que compartilhou essas capacidades com autoridades federais e que a restrição era um passo de curto prazo.</p>
<h2>O que aconteceu depois</h2>
<ul>
<li><strong>Testes:</strong> o Centro de Padrões e Inovação em IA (CAISI), ligado ao Departamento de Comércio, conduziu a avaliação, segundo o ${a('https://thenextweb.com/news/openai-gpt-5-6-broad-rollout-us-approval', 'The Next Web')}.</li>
<li><strong>Aprovação:</strong> em 7 de julho, a Axios noticiou que o Departamento de Comércio havia aprovado o lançamento amplo (${a('https://axios.com/2026/07/08/openai-gpt-trump-ban-lifted', 'Axios')}).</li>
<li><strong>Liberação:</strong> o GPT-5.6 chegou ao público do ChatGPT em 9 de julho de 2026 (${a('https://engadget.com/2210308/openai-rolls-out-gpt5-6-july-9', 'Engadget')}).</li>
</ul>
<h2>O caso da Anthropic</h2>
<p>Antes do GPT-5.6, em 12 de junho, uma diretiva de controle de exportação do Departamento de Comércio levou a Anthropic a suspender o acesso aos modelos Fable 5 e Mythos 5 (${a('https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security', 'Axios')}). As restrições foram retiradas em 30 de junho (${a('https://techcrunch.com/2026/06/30/trump-drops-restrictions-on-anthropics-mythos-and-fable-models/', 'TechCrunch')}). Os dois casos ocorreram depois da ordem executiva de 2 de junho que criou um sistema voluntário de avaliação prévia de modelos de fronteira.</p>
<h2>Análise: o que muda para outros países</h2>
<p>Os episódios mostram que o governo dos EUA passou a interferir no calendário de lançamento de modelos de IA desenvolvidos no país. Para empresas e desenvolvedores de outros países, inclusive do Brasil, isso acrescenta um fator de incerteza: o acesso a um modelo pode depender de decisões tomadas fora do controle da empresa que o oferece.</p>`,
    fontes: [
      { url: 'https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', tipo: 'imprensa', confirma: 'Lançamento restrito em 26/06/2026; posição da OpenAI.' },
      { url: 'https://www.axios.com/2026/06/26/openai-gpt-sol-terra-luna-trump', tipo: 'imprensa', confirma: 'Cerca de 20 parceiros; pedido do governo.' },
      { url: 'https://thenextweb.com/news/openai-gpt-5-6-broad-rollout-us-approval', tipo: 'imprensa', confirma: 'Testes conduzidos pelo CAISI.' },
      { url: 'https://axios.com/2026/07/08/openai-gpt-trump-ban-lifted', tipo: 'imprensa', confirma: 'Aprovação do lançamento amplo.' },
      { url: 'https://engadget.com/2210308/openai-rolls-out-gpt5-6-july-9', tipo: 'imprensa', confirma: 'Liberação ao público em 9/07/2026.' },
      { url: 'https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security', tipo: 'imprensa', confirma: 'Suspensão de Fable 5 e Mythos 5 em 12/06/2026.' },
      { url: 'https://techcrunch.com/2026/06/30/trump-drops-restrictions-on-anthropics-mythos-and-fable-models/', tipo: 'imprensa', confirma: 'Restrições retiradas em 30/06/2026.' },
      { url: 'https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/', tipo: 'primária', confirma: 'Ordem executiva de 2/06/2026.' },
    ],
    evidencias: [
      'Desatualização: o texto dizia que o público teria de esperar; incluída a liberação ampla (aprovação noticiada em 7/07 e liberação em 9/07/2026).',
      '"Centenas de milhões de usuários perderam o acesso de uma só vez" → sem fonte; removido.',
      'Reunião interna de Altman em 25/06, memorando aos funcionários e pedido de dois órgãos específicos da Casa Branca → não conferidos nesta revisão; removidos. O texto mantém o pedido do governo, conforme a OpenAI.',
      '"Primeira vez que um governo democrático ocidental interveio" → afirmação absoluta sem fonte; removida.',
      'Fontes listadas apenas como nomes de sites (Exame, Tecnoblog etc.) → substituídas por links.',
      'Título: retirado "IA Mais Poderosa do Mundo".',
    ],
    nota: 'Atualização: incluímos a aprovação do governo dos EUA e a liberação do GPT-5.6 ao público em 9 de julho de 2026. Correção: retiramos a afirmação, sem fonte, de que "centenas de milhões de usuários" perderam o acesso a modelos da Anthropic, além de detalhes de bastidores que não puderam ser confirmados.',
    imagem: {
      atual: 'Foto de David Everett Strickler no Unsplash (nome do arquivo), hospedada no Postimages.',
      proposta: 'Manter a foto, servida a partir do original no Unsplash, com crédito correto e legenda que não sugira relação direta com a OpenAI.',
      licenca: `NÃO VERIFICADA. Conferir na página do Unsplash (ID igCBFrMd11I) autor, licença e largura. ${UNSPLASH}`,
      larguraMinima: 1200,
      alt: 'Fachada de prédio governamental',
      legenda: 'Imagem ilustrativa.',
      credito: 'Foto: David Everett Strickler/Unsplash',
      observacao: 'Conferir visualmente o conteúdo e ajustar alt e legenda.',
    },
    linksInternos: [
      { slug: 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', ancora: 'a liberação do GPT-5.6 ao público' },
      { slug: 'sol-terra-luna', ancora: 'as diferenças entre Sol, Terra e Luna' },
      { slug: 'anthropic-restabelece-fable-5-mythos-5', ancora: 'o restabelecimento do Fable 5 e do Mythos 5' },
      { slug: 'trump-assina-decreto-ia', ancora: 'a ordem executiva de junho sobre modelos de fronteira' },
    ],
  },
  {
    slug: 'sol-terra-luna',
    title: 'GPT-5.6 Sol, Terra e Luna: o que muda em cada modelo da OpenAI',
    seoTitle: 'GPT-5.6 Sol, Terra e Luna: diferenças e preços da API',
    excerpt: 'A família GPT-5.6, anunciada em 26 de junho de 2026, tem três modelos com faixas de capacidade e preço diferentes. Depois da liberação ao público em julho, a OpenAI reduziu os preços do Terra e do Luna.',
    metaDescription: 'Conheça os modelos GPT-5.6 Sol, Terra e Luna, da OpenAI: para que serve cada um, preços da API no lançamento e após o corte de julho de 2026.',
    tags: ['OpenAI', 'GPT-5.6', 'modelos de linguagem', 'API', 'preços'],
    content: `<p>A OpenAI anunciou em 26 de junho de 2026 a família GPT-5.6, com três modelos: Sol, Terra e Luna. No lançamento, o acesso ficou restrito a parceiros, a pedido do governo dos EUA (${a('https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', 'TechCrunch')}). A liberação ao público veio em 9 de julho (${a('https://engadget.com/2210308/openai-rolls-out-gpt5-6-july-9', 'Engadget')}).</p>
<h2>Para que serve cada modelo</h2>
<ul>
<li><strong>Sol:</strong> o modelo mais capaz da família, voltado a tarefas técnicas complexas, como programação e segurança cibernética.</li>
<li><strong>Terra:</strong> intermediário, para uso cotidiano com custo menor.</li>
<li><strong>Luna:</strong> o mais rápido e barato, para aplicações de grande volume.</li>
</ul>
<h2>Preços da API</h2>
<p>Valores em dólares por milhão de tokens (entrada / saída):</p>
<ul>
<li><strong>No lançamento:</strong> Sol US$ 5 / US$ 30; Terra US$ 2,50 / US$ 15; Luna US$ 1 / US$ 6.</li>
<li><strong>Após o corte de 30 de julho:</strong> Terra US$ 2 / US$ 12 (cerca de 20% menos) e Luna US$ 0,20 / US$ 1,20 (cerca de 80% menos); o preço padrão do Sol não mudou (${a('https://axios.com/2026/07/30/openai-cuts-prices-gpt-terra-luna5', 'Axios')}, ${a('https://thenewstack.io/gpt-5-6-api-price-cuts/', 'The New Stack')}).</li>
</ul>
<p>Os preços podem mudar e há descontos para cache e processamento em lote. Antes de contratar, confira a ${a('https://developers.openai.com/api/docs/models/GPT-5.6', 'página oficial do modelo')}.</p>
<h2>Por que o acesso foi restrito</h2>
<p>O governo dos EUA pediu tempo para avaliar as capacidades de segurança cibernética do Sol antes da liberação ampla. A OpenAI aceitou, mas declarou que esse tipo de restrição não deveria virar regra. A avaliação foi feita pelo Centro de Padrões e Inovação em IA (CAISI), do Departamento de Comércio (${a('https://thenextweb.com/news/openai-gpt-5-6-broad-rollout-us-approval', 'The Next Web')}).</p>`,
    fontes: [
      { url: 'https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', tipo: 'imprensa', confirma: 'Anúncio de 26/06/2026 e acesso restrito.' },
      { url: 'https://engadget.com/2210308/openai-rolls-out-gpt5-6-july-9', tipo: 'imprensa', confirma: 'Liberação em 9/07/2026.' },
      { url: 'https://axios.com/2026/07/30/openai-cuts-prices-gpt-terra-luna5', tipo: 'imprensa', confirma: 'Corte de preços de 30/07/2026.' },
      { url: 'https://thenewstack.io/gpt-5-6-api-price-cuts/', tipo: 'imprensa', confirma: 'Preços antes e depois do corte; Sol inalterado.' },
      { url: 'https://developers.openai.com/api/docs/models/GPT-5.6', tipo: 'primária', confirma: 'Página oficial do modelo e preços vigentes.' },
      { url: 'https://thenextweb.com/news/openai-gpt-5-6-broad-rollout-us-approval', tipo: 'imprensa', confirma: 'Avaliação pelo CAISI.' },
    ],
    evidencias: [
      'Preços do lançamento (Sol US$ 5/30, Terra metade, Luna US$ 1/6) → confirmados por reportagens; atualizados com o corte de 30/07/2026.',
      'Desatualização: "as próximas semanas, quando os modelos forem liberados" → liberação em 9/07/2026 incluída.',
      'Guardrails "embutidos no comportamento central" e "Terra comparável ao GPT-5.5 pela metade do custo" → não conferidos; removidos.',
      'Promoção do Sol (US$ 4/20) citada na página oficial até 21/11/2026 → não incluída por estar possivelmente expirada; o texto remete à página oficial.',
      'Pendência: conferir os preços na página oficial no dia da aprovação.',
    ],
    nota: 'Atualização: incluímos a liberação dos modelos ao público em 9 de julho de 2026 e os novos preços do Terra e do Luna, reduzidos em 30 de julho. Retiramos afirmações técnicas que não puderam ser confirmadas.',
    imagem: {
      atual: 'Arquivo PNG hospedado no Postimages (file-00000000f150…png).',
      proposta: 'Manter somente com a identificação de imagem gerada por IA, se confirmado, ou substituir por imagem licenciada.',
      licenca: SINTETICA,
      larguraMinima: 1200,
      alt: 'Ilustração com três esferas representando sol, Terra e lua',
      legenda: 'Imagem ilustrativa gerada por IA (confirmar a origem antes de publicar).',
      credito: 'Imagem ilustrativa gerada por IA (confirmar)',
      observacao: 'Conferir visualmente o conteúdo e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'ia-mais-poderosa-do-mundo', ancora: 'o pedido do governo dos EUA para restringir o GPT-5.6' },
      { slug: 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work', ancora: 'a liberação ao público e o ChatGPT Work' },
      { slug: 'openai-lanca-jalapeno', ancora: 'o chip Jalapeño, da OpenAI' },
    ],
  },
  {
    slug: 'usa-china-ia',
    title: 'Zhipu lança o GLM-5.2 aberto enquanto EUA restringem modelos de fronteira',
    seoTitle: 'GLM-5.2: Zhipu lança modelo aberto enquanto EUA restringem IA',
    excerpt: 'Em junho de 2026, a chinesa Zhipu publicou o GLM-5.2 com licença aberta, enquanto o governo dos EUA restringia o lançamento de modelos da OpenAI e da Anthropic. Veja o que aconteceu e o que mudou depois.',
    metaDescription: 'A Zhipu lançou o GLM-5.2, modelo aberto de 753 bilhões de parâmetros, em junho de 2026, quando os EUA restringiam modelos da OpenAI e da Anthropic.',
    tags: ['China', 'Zhipu', 'GLM-5.2', 'código aberto', 'regulação de IA'],
    content: `<p>Em junho de 2026, dois movimentos opostos marcaram a disputa entre Estados Unidos e China na inteligência artificial. Nos EUA, o governo passou a interferir no lançamento de modelos de fronteira. Na China, a Zhipu AI publicou o GLM-5.2, um modelo de pesos abertos que qualquer pessoa pode baixar e usar.</p>
<h2>O GLM-5.2</h2>
<ul>
<li>Cerca de 753 bilhões de parâmetros e janela de contexto de 1 milhão de tokens.</li>
<li>Licença MIT, que permite uso comercial.</li>
<li>As ações da Zhipu, listadas em Hong Kong, fecharam com alta de 32,8% no dia seguinte ao lançamento, segundo o ${a('https://www.scmp.com/tech/tech-trends/article/3357115/zhipu-ais-stock-rockets-after-chinese-firm-makes-glm-52-open-source', 'South China Morning Post')} e a ${a('https://www.caixinglobal.com/2026-06-16/new-model-sends-zhipu-ais-stock-soaring-102454763.html', 'Caixin')}.</li>
</ul>
<h2>As restrições nos EUA</h2>
<ul>
<li><strong>2 de junho:</strong> uma ${a('https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/', 'ordem executiva')} criou um sistema voluntário de avaliação prévia de modelos de fronteira.</li>
<li><strong>12 de junho:</strong> uma diretiva de controle de exportação levou a Anthropic a suspender o Fable 5 e o Mythos 5 (${a('https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security', 'Axios')}); as restrições caíram em 30 de junho.</li>
<li><strong>26 de junho:</strong> a OpenAI limitou o GPT-5.6 a parceiros, a pedido do governo (${a('https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', 'TechCrunch')}); a liberação ampla veio em 9 de julho.</li>
</ul>
<h2>Análise: modelos abertos e dependência tecnológica</h2>
<p>Modelos abertos como o GLM-5.2 podem ser instalados em servidores próprios, sem depender de uma API estrangeira que pode ser suspensa. Por outro lado, empresas que os adotam precisam avaliar questões de segurança, de privacidade e de conformidade com a legislação, incluindo a origem do modelo. Para o Brasil, o episódio reforça o debate sobre capacidade própria em IA, tema do ${a('https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial', 'Plano Brasileiro de Inteligência Artificial')}.</p>`,
    fontes: [
      { url: 'https://www.scmp.com/tech/tech-trends/article/3357115/zhipu-ais-stock-rockets-after-chinese-firm-makes-glm-52-open-source', tipo: 'imprensa', confirma: 'GLM-5.2 aberto; alta das ações.' },
      { url: 'https://www.caixinglobal.com/2026-06-16/new-model-sends-zhipu-ais-stock-soaring-102454763.html', tipo: 'imprensa', confirma: '753 bi de parâmetros, licença MIT, alta de 32,8%.' },
      { url: 'https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/', tipo: 'primária', confirma: 'Ordem executiva de 2/06/2026.' },
      { url: 'https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security', tipo: 'imprensa', confirma: 'Suspensão de Fable 5 e Mythos 5.' },
      { url: 'https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', tipo: 'imprensa', confirma: 'GPT-5.6 restrito em 26/06/2026.' },
      { url: 'https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial', tipo: 'primária', confirma: 'PBIA.' },
    ],
    evidencias: [
      '"Neste domingo, 29 de junho de 2026" → 29/06/2026 foi segunda-feira; a referência a dia da semana foi retirada.',
      'Fable 5 a US$ 50 por milhão de tokens, "pior semana da Oracle desde 2001", "78% das empresas brasileiras", alta de 800% desde a estreia, testes da Semgrep, troca de mensagens entre Tang Jie e Elon Musk, declarações de Saif Khan e Dean Ball, "roda inteiramente em chips chineses" e "um sexto do preço" → sem fonte identificável ou não conferidos nesta revisão; removidos.',
      'Ressalva: a data exata de publicação do GLM-5.2 não foi confirmada; a Caixin noticiou a alta das ações em 16/06/2026. O texto diz apenas "junho de 2026".',
      'Título original com 131 caracteres → encurtado.',
    ],
    nota: 'Correção: a versão anterior chamava 29 de junho de 2026 de domingo; a data caiu em uma segunda-feira. Também retiramos números e declarações sem fonte identificável e incluímos a liberação do GPT-5.6 e o fim das restrições aos modelos da Anthropic.',
    imagem: {
      atual: 'Arquivo PNG hospedado no Postimages (file-000000009c78…png).',
      proposta: 'Manter somente com a identificação de imagem gerada por IA, se confirmado, ou substituir por foto licenciada.',
      licenca: SINTETICA,
      larguraMinima: 1200,
      alt: 'Ilustração com as bandeiras dos Estados Unidos e da China',
      legenda: 'Imagem ilustrativa gerada por IA (confirmar a origem antes de publicar).',
      credito: 'Imagem ilustrativa gerada por IA (confirmar)',
      observacao: 'Conferir visualmente o conteúdo e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'china-cria-waico-brasil-membro-fundador-geopolitica-ia', ancora: 'a criação da WAICO pela China' },
      { slug: 'trump-assina-decreto-ia', ancora: 'a ordem executiva de junho sobre IA' },
      { slug: 'ia-mais-poderosa-do-mundo', ancora: 'o lançamento restrito do GPT-5.6' },
    ],
  },
  {
    slug: 'google-corta-acesso-da-meta-ao-gemini',
    title: 'Google limitou uso do Gemini pela Meta por falta de capacidade, diz Financial Times',
    seoTitle: 'Google limitou uso do Gemini pela Meta, segundo o Financial Times',
    excerpt: 'Segundo o Financial Times, o Google limitou o uso dos modelos Gemini pela Meta por falta de capacidade computacional. As empresas não comentaram oficialmente. O caso mostra a escassez de infraestrutura para IA.',
    metaDescription: 'O Google limitou o uso do Gemini pela Meta por falta de capacidade de computação, segundo o Financial Times. Entenda o caso e a escassez de infraestrutura.',
    tags: ['Google', 'Meta', 'Gemini', 'data centers', 'infraestrutura'],
    content: `<p>O Google limitou o uso de seus modelos Gemini pela Meta por falta de capacidade computacional, segundo reportagem do Financial Times publicada no fim de junho de 2026 e repercutida pela ${a('https://news.bloomberglaw.com/artificial-intelligence/google-caps-metas-use-of-gemini-ai-financial-times-reports', 'Bloomberg Law')} e pela ${a('https://www.datacenterdynamics.com/en/news/google-limits-metas-ai-use-due-to-capacity-constraints-report/', 'DatacenterDynamics')}. Google e Meta não divulgaram comunicado sobre o assunto.</p>
<h2>O que foi relatado</h2>
<p>De acordo com a reportagem, a Meta, que desenvolve seus próprios modelos, também usava o Gemini em aplicações internas. A demanda da empresa teria crescido além do que o Google podia atender, e o uso foi limitado. As informações vêm de fontes ouvidas pelo jornal e não foram confirmadas publicamente pelas empresas.</p>
<h2>A falta de capacidade</h2>
<p>O caso ocorre em um momento de escassez de chips e de data centers para IA. O próprio Google passou a alugar capacidade de computação de terceiros: segundo o ${a('https://thenextweb.com/news/google-caps-meta-gemini-compute-shortage', 'The Next Web')}, a empresa paga US$ 920 milhões por mês à SpaceX por acesso a GPUs.</p>
<h2>Análise: o gargalo é a infraestrutura</h2>
<p>A disputa por IA passou a depender não só da qualidade dos modelos, mas também de chips, energia e data centers. Mesmo grandes empresas podem ter de racionar o acesso a modelos quando a demanda cresce mais rápido do que a infraestrutura. Para o Brasil, que tem matriz elétrica com grande participação de fontes renováveis, o tema se liga ao debate sobre atração de data centers.</p>`,
    fontes: [
      { url: 'https://news.bloomberglaw.com/artificial-intelligence/google-caps-metas-use-of-gemini-ai-financial-times-reports', tipo: 'imprensa', confirma: 'Reportagem do Financial Times repercutida.' },
      { url: 'https://www.datacenterdynamics.com/en/news/google-limits-metas-ai-use-due-to-capacity-constraints-report/', tipo: 'imprensa', confirma: 'Limitação por falta de capacidade.' },
      { url: 'https://thenextweb.com/news/google-caps-meta-gemini-compute-shortage', tipo: 'imprensa', confirma: 'Aluguel de capacidade da SpaceX por US$ 920 milhões por mês.' },
    ],
    evidencias: [
      'O texto deixa claro que a informação é do Financial Times e não foi confirmada pelas empresas.',
      'Resolução Gecex nº 852/2026, projeções do ONS (89 MW para 2.157 MW), estudo da PwC (R$ 500 bi), contrato acima de US$ 29 bi, 110 mil GPUs, contrato da Anthropic com a SpaceX, aporte da Berkshire Hathaway, captação de US$ 80 bi da Alphabet, capex de US$ 180–190 bi, receita do Google Cloud, consumo de energia segundo a AIE, REDATA e citação atribuída ao "portal Gd.Eurisko" → sem link ou não conferidos nesta revisão; removidos.',
      'Uso do Gemini em áreas específicas (programação, atendimento, publicidade, moderação), data da restrição (março de 2026) e migração para o Muse Spark → detalhes da reportagem original que não puderam ser conferidos diretamente; removidos.',
      'Título: retirado "A Crise de Infraestrutura que Está Remodelando a Corrida pela IA".',
      'Ressalva: o texto do Financial Times não pôde ser lido nesta sessão (acesso pago); a descrição segue as reportagens que o repercutiram.',
    ],
    nota: 'Correção: a versão anterior apresentava como certa uma informação do Financial Times que não foi confirmada pelas empresas e trazia números sem fonte identificável sobre investimentos, energia e data centers. O texto agora atribui a informação ao jornal e cita apenas dados com fonte.',
    imagem: {
      atual: 'Arquivo PNG hospedado no Postimages (file-000000001bb0…png).',
      proposta: 'Manter somente com a identificação de imagem gerada por IA, se confirmado, ou substituir por foto licenciada de data center. Não usar logotipos de Google ou Meta sem autorização.',
      licenca: SINTETICA,
      larguraMinima: 1200,
      alt: 'Corredor de data center com racks de servidores',
      legenda: 'Imagem ilustrativa.',
      credito: 'A definir após a verificação da origem',
    },
    linksInternos: [
      { slug: 'google-lanca-gemini-3-7-flash-codigo-agentes', ancora: 'o Gemini 3.7 Flash' },
      { slug: 'brasil-polo-mundial-data-centers-ia-investimentos-energia', ancora: 'investimentos em data centers no Brasil' },
      { slug: 'ia-data-center', ancora: 'o consumo de energia dos data centers de IA' },
    ],
  },
  {
    slug: 'aws-amazon-ia-engenheiros',
    title: 'AWS cria unidade de engenheiros de IA e destina US$ 1 bilhão em recursos próprios',
    seoTitle: 'AWS cria unidade de engenheiros de IA com US$ 1 bilhão',
    excerpt: 'Em 30 de junho de 2026, a AWS criou uma unidade de Forward Deployed Engineering, que envia equipes de engenheiros às empresas clientes para implantar sistemas de IA. O US$ 1 bilhão são recursos internos, não investimento externo.',
    metaDescription: 'AWS criou em 30 de junho de 2026 uma unidade que envia engenheiros às empresas para implantar IA, com US$ 1 bilhão em recursos próprios. Veja como funciona.',
    tags: ['AWS', 'Amazon', 'agentes de IA', 'computação em nuvem', 'mercado de trabalho'],
    content: `<p>A Amazon Web Services (AWS) anunciou em 30 de junho de 2026 a criação de uma unidade de Forward Deployed Engineering (FDE), formada por engenheiros que trabalham dentro das empresas clientes para construir e implantar sistemas de IA. A empresa diz que destinará US$ 1 bilhão à iniciativa, segundo o ${a('https://www.aboutamazon.com/news/aws/aws-1-billion-forward-deployed-ai-engineers', 'anúncio da Amazon')}.</p>
<h2>O que é o US$ 1 bilhão</h2>
<p>O valor corresponde a recursos internos da Amazon, como pessoas e ferramentas, e não a um investimento em outra empresa ou fundo, segundo a ${a('https://techcrunch.com/2026/06/30/amazon-launches-new-1-billion-fde-org-following-openai-and-anthropic', 'TechCrunch')}. A AWS não detalhou como o valor será distribuído (${a('https://thenewstack.io/aws-forward-deployed-engineering/', 'The New Stack')}).</p>
<h2>Como funciona</h2>
<ul>
<li>Equipes de engenheiros da AWS trabalham com as equipes do cliente para colocar sistemas de IA em produção, incluindo agentes.</li>
<li>A empresa usa uma metodologia chamada "AI 45", com projetos de cerca de 45 dias, prazo que pode variar conforme o caso, segundo a ${a('https://www.constellationr.com/insights/news/aws-launches-forward-deployed-engineering-unit-1-billion-investment', 'Constellation Research')}.</li>
<li>A cobrança é baseada em resultados definidos, e não em horas trabalhadas.</li>
<li>A unidade é liderada por Francessca Vasquez, vice-presidente de engenharia e serviços de IA de fronteira da AWS.</li>
</ul>
<p>Entre os clientes que já trabalham com essas equipes, a AWS cita o Allen Institute, a Cox Automotive, a NBA, a Ricoh, a Southwest Airlines e a NFL.</p>
<h2>A concorrência</h2>
<p>O modelo de engenheiros enviados aos clientes foi popularizado pela Palantir e passou a ser adotado por empresas de IA. A Anthropic e a OpenAI criaram operações semelhantes em 2026, em parceria com investidores, segundo a TechCrunch.</p>
<h2>Análise: o que observar</h2>
<p>A AWS afirma que o modelo reduz o prazo de implantação de meses para dias, mas não explicou como chegou a essa estimativa. Para empresas clientes, vale avaliar a dependência de um único fornecedor de nuvem e as regras de acesso de engenheiros externos a dados internos. A AWS não informou planos específicos para o Brasil.</p>`,
    fontes: [
      { url: 'https://www.aboutamazon.com/news/aws/aws-1-billion-forward-deployed-ai-engineers', tipo: 'primária', confirma: 'Anúncio da unidade e do US$ 1 bilhão; clientes.' },
      { url: 'https://techcrunch.com/2026/06/30/amazon-launches-new-1-billion-fde-org-following-openai-and-anthropic', tipo: 'imprensa', confirma: 'Valor em recursos internos; Francessca Vasquez; iniciativas de OpenAI e Anthropic.' },
      { url: 'https://www.constellationr.com/insights/news/aws-launches-forward-deployed-engineering-unit-1-billion-investment', tipo: 'imprensa', confirma: 'Metodologia AI 45; cobrança por resultados.' },
      { url: 'https://thenewstack.io/aws-forward-deployed-engineering/', tipo: 'imprensa', confirma: 'Distribuição do valor não divulgada; estimativa de prazo sem explicação.' },
      { url: 'https://thenextweb.com/news/aws-1bn-forward-deployed-engineers-enterprise-ai/', tipo: 'imprensa', confirma: 'Natureza do compromisso de US$ 1 bilhão.' },
    ],
    evidencias: [
      'Título "Investe US$ 1 Bilhão" → a AWS fala em compromisso de recursos próprios; trocado por "destina".',
      '"Ontem" no intertítulo e no resumo → perde sentido com o tempo; substituído pela data.',
      'Demanda por esse perfil "cresceu 42 vezes" (LinkedIn), "88% das organizações", IDC (US$ 3,4 bi), estudo da Blip (25%), prêmio de parceiro da AWS no Brasil, declaração de Aaron Levie, "milhares de engenheiros" e evento em Washington → sem link ou não conferidos nesta revisão; removidos.',
      'Citação atribuída a Francessca Vasquez → não conferida na redação exata; removida. Mantido o cargo, confirmado pela TechCrunch.',
      'Seção sobre o chip Jalapeño → outro assunto, já tratado em matéria própria; substituída por link interno.',
      'Conversão para reais ("R$ 5,2 bilhões") → depende do câmbio; removida.',
    ],
    nota: 'Correção: o título anterior dizia que a AWS "investe" US$ 1 bilhão. Segundo a empresa, o valor corresponde a recursos próprios destinados à nova unidade, e não a um investimento externo. Também substituímos referências a "ontem" pela data do anúncio e retiramos estatísticas sem fonte identificável.',
    imagem: {
      atual: 'Foto do Pexels (nome do arquivo indica pexels-media-14332417), hospedada no Postimages.',
      proposta: 'Manter a foto, servida a partir do original no Pexels, com crédito do autor.',
      licenca: `NÃO VERIFICADA. Conferir no Pexels (foto 14332417) autor, licença e largura. ${PEXELS} Não usar imagens de divulgação da AWS sem autorização expressa.`,
      larguraMinima: 1200,
      alt: 'Equipe de profissionais trabalhando em computadores',
      legenda: 'Engenheiros da AWS passam a atuar dentro das empresas clientes.',
      credito: 'Foto: Nome do autor/Pexels (confirmar)',
      observacao: 'Conferir visualmente o conteúdo e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'revolucao-agentes-autonomo', ancora: 'o que são agentes autônomos de IA' },
      { slug: 'openai-lanca-jalapeno', ancora: 'o chip Jalapeño, da OpenAI' },
      { slug: 'oracle-demite-funcionarios-por-ia', ancora: 'a redução de quadro na Oracle' },
    ],
  },
];
