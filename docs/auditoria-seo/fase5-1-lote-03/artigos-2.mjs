// Fase 5.1 — lote 03, artigos 26 a 30. Proposta para aprovação: nada aqui altera o banco.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos2 = [
  {
    slug: 'gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work',
    recomendacao: 'corrigir',
    justificativa: 'Os fatos centrais estão corretos, mas faltam datas e links, o título tem "Finalmente" e a capa tem origem desconhecida.',
    diagnostico: [
      'Título com "Finalmente" (tom opinativo) e sem datas.',
      'Datas da restrição (26/06), da aprovação (08/07) e do lançamento público (09/07/2026) ausentes.',
      'Rodapé com fontes sem links; duas imagens no corpo com crédito "Unsplash / CC0".',
      'Capa re-hospedada no Postimages com nome genérico "image.jpg".',
    ],
    title: 'OpenAI libera o GPT-5.6 ao público após aprovação do governo dos EUA e lança o ChatGPT Work',
    seoTitle: 'GPT-5.6 é liberado ao público após aprovação do governo dos EUA',
    excerpt: 'Depois de cerca de duas semanas com acesso restrito a parceiros, a OpenAI liberou o GPT-5.6 ao público em 9 de julho de 2026, com aval do Departamento de Comércio dos EUA, e lançou o ChatGPT Work, um agente para tarefas de trabalho.',
    metaDescription: 'A OpenAI liberou o GPT-5.6 em 9/07/2026, após restrição desde 26/06 e aval do Departamento de Comércio dos EUA, e lançou o agente ChatGPT Work.',
    tags: ['OpenAI', 'GPT-5.6', 'ChatGPT', 'regulação de IA', 'Estados Unidos'],
    content: `<p>A OpenAI liberou o GPT-5.6 ao público em 9 de julho de 2026, depois de um período de acesso restrito pedido pelo governo dos Estados Unidos. No mesmo dia, lançou o ChatGPT Work, um agente que executa tarefas de trabalho a partir de arquivos e ferramentas do usuário.</p>
<h2>A restrição</h2>
<p>Em 26 de junho, a OpenAI limitou o acesso ao GPT-5.6 a cerca de 20 parceiros, atendendo a um pedido do governo americano, e afirmou que esse tipo de restrição não deveria virar regra, segundo o ${a('https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', 'TechCrunch')}. Durante o período, o Centro para Padrões e Inovação em IA (CAISI), do Departamento de Comércio, avaliou o modelo.</p>
<h2>A liberação</h2>
<p>Em 8 de julho, o ${a('https://axios.com/2026/07/08/openai-gpt-trump-ban-lifted', 'Axios')} informou que o governo havia aprovado a liberação ampla. O lançamento público ocorreu no dia seguinte, de acordo com o ${a('https://axios.com/2026/07/09/ai-openai-gpt-release', 'Axios')} e o ${a('https://engadget.com/2210308/openai-rolls-out-gpt5-6-july-9', 'Engadget')}.</p>
<p>O GPT-5.6 é oferecido em três versões, Sol, Terra e Luna, com capacidades e preços diferentes. Os detalhes de cada uma e a redução de preços feita depois estão na matéria específica sobre os modelos, indicada abaixo.</p>
<h2>O ChatGPT Work</h2>
<p>O ChatGPT Work é um agente: recebe um objetivo, como montar uma apresentação ou organizar uma planilha, e executa várias etapas usando os arquivos e aplicativos aos quais o usuário dá acesso. Como em outros agentes, a OpenAI recomenda revisar o resultado antes de usá-lo em decisões importantes.</p>
<h2>Por que importa</h2>
<p>O episódio mostrou um novo tipo de controle sobre modelos de IA de ponta nos Estados Unidos: a avaliação governamental antes da liberação ampla. A Anthropic passou por situação semelhante no mesmo período com os modelos Fable 5 e Mythos 5.</p>`,
    fontes: [
      { url: 'https://techcrunch.com/2026/06/26/openai-limits-gpt-5-6-rollout-after-government-request-says-restrictions-shouldnt-be-the-norm/', tipo: 'imprensa especializada', confirma: 'Restrição a cerca de 20 parceiros a partir de 26/06/2026.' },
      { url: 'https://axios.com/2026/07/08/openai-gpt-trump-ban-lifted', tipo: 'imprensa', confirma: 'Aprovação da liberação ampla em 08/07/2026.' },
      { url: 'https://axios.com/2026/07/09/ai-openai-gpt-release', tipo: 'imprensa', confirma: 'Lançamento público em 09/07/2026 com o ChatGPT Work.' },
      { url: 'https://engadget.com/2210308/openai-rolls-out-gpt5-6-july-9', tipo: 'imprensa especializada', confirma: 'Lançamento em 09/07/2026.' },
    ],
    evidencias: [
      'Restrição, aprovação e lançamento datados e confirmados (TechCrunch, Axios, Engadget; checagem da Fase 5).',
      'Título sem "Finalmente".',
      'Preços remetidos à matéria sol-terra-luna (lote 02), já revisada com fontes.',
      'Imagens do corpo com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: [],
    nota: 'Atualização: incluímos as datas da restrição (26 de junho), da aprovação (8 de julho) e do lançamento público do GPT-5.6 (9 de julho de 2026), com links para as fontes, e ajustamos o título.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Imagem re-hospedada no Postimages com nome "image.jpg", sem origem identificável.',
      proposta: 'Usar imagem oficial de divulgação da OpenAI, servida da origem, ou foto com licença livre identificada.',
      licenca: LICENCA.postimg,
      larguraMinima: 1200,
      alt: 'Tela do ChatGPT com o seletor de modelos GPT-5.6',
      legenda: 'O GPT-5.6 foi liberado ao público em 9 de julho de 2026.',
      credito: 'Divulgação/OpenAI (após conferir os termos)',
    },
    linksInternos: [
      { slug: 'sol-terra-luna', ancora: 'as versões Sol, Terra e Luna do GPT-5.6 e seus preços' },
      { slug: 'ia-mais-poderosa-do-mundo', ancora: 'a avaliação do GPT-5.6 pelo governo americano' },
      { slug: 'anthropic-restabelece-fable-5-mythos-5', ancora: 'a suspensão dos modelos Fable 5 e Mythos 5 da Anthropic' },
    ],
  },
  {
    slug: 'instagram-suspende-recurso-ia-rosto-usuarios',
    recomendacao: 'corrigir',
    justificativa: 'O recuo da Meta está confirmado, mas faltam a data e a informação de que o recurso continua em outros aplicativos; há afirmações sem fonte e créditos errados.',
    diagnostico: [
      'Título com "Recuo da Meta" e "polêmico", aceitáveis mas sem data.',
      'Não informa que o Muse Image continua no WhatsApp e no app Meta AI.',
      'Afirmações sem fonte: exclusão de contas privadas e de menores, reação "de Hollywood".',
      'Termo "deepfakes" na meta description sem atribuição.',
      'Imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Instagram retira recurso de IA que criava imagens com o rosto de usuários',
    seoTitle: 'Instagram retira o Muse Image, recurso de IA com rostos de usuários',
    excerpt: 'Cerca de três dias após o lançamento, a Meta retirou do Instagram, em 10 de julho de 2026, o Muse Image, que gerava imagens com o rosto de usuários de contas públicas incluídas por padrão. O recurso continua no WhatsApp e no app Meta AI.',
    metaDescription: 'A Meta retirou do Instagram em 10/07/2026 o Muse Image, que usava rostos de contas públicas incluídas por padrão. O recurso segue no WhatsApp e no Meta AI.',
    tags: ['Meta', 'Instagram', 'privacidade', 'inteligência artificial', 'imagem'],
    content: `<p>A Meta retirou do Instagram, em 10 de julho de 2026, o Muse Image, recurso de inteligência artificial que criava imagens a partir do rosto de usuários. A decisão veio cerca de três dias após o lançamento, depois de críticas sobre privacidade, segundo o ${a('https://techcrunch.com/2026/07/10/meta-removes-controversial-ai-feature-on-instagram-after-backlash/', 'TechCrunch')}.</p>
<h2>Como funcionava</h2>
<p>O Muse Image permitia gerar imagens realistas usando fotos de perfis. Contas públicas estavam incluídas por padrão, o que significava que outras pessoas podiam criar imagens com o rosto de um usuário sem que ele tivesse ativado a função.</p>
<h2>A reação</h2>
<p>Usuários e especialistas em privacidade criticaram o uso de rostos sem consentimento prévio e o risco de imagens falsas envolvendo pessoas reais. A Meta respondeu retirando o recurso do Instagram, mas o manteve no WhatsApp e no aplicativo Meta AI, de acordo com o ${a('https://www.androidcentral.com/apps-software/meta/meta-removes-muse-image-ai-from-instagram-after-users-voiced-major-concerns', 'Android Central')}.</p>
<h2>O que fazer</h2>
<p>Quem quer reduzir a exposição pode revisar as configurações de privacidade do perfil, avaliar se a conta precisa ser pública e acompanhar, nos aplicativos da Meta, as opções relacionadas à IA. No Brasil, o uso de dados pessoais, inclusive imagens, está sujeito à Lei Geral de Proteção de Dados.</p>
<h2>Por que importa</h2>
<p>O caso repete um padrão do setor: recursos de IA lançados com participação automática dos usuários e ajustados depois da reação pública. A discussão sobre consentimento para o uso de imagem em sistemas de IA tende a continuar nos órgãos reguladores.</p>`,
    fontes: [
      { url: 'https://techcrunch.com/2026/07/10/meta-removes-controversial-ai-feature-on-instagram-after-backlash/', tipo: 'imprensa especializada', confirma: 'Retirada do Muse Image do Instagram em 10/07/2026, cerca de três dias após o lançamento.' },
      { url: 'https://www.androidcentral.com/apps-software/meta/meta-removes-muse-image-ai-from-instagram-after-users-voiced-major-concerns', tipo: 'imprensa especializada', confirma: 'Contas públicas incluídas por padrão; recurso mantido no WhatsApp e no Meta AI.' },
    ],
    evidencias: [
      'Data da retirada e manutenção em outros apps confirmadas (TechCrunch, Android Central).',
      'Retiradas por falta de fonte: exclusão de contas privadas e de menores, reação de Hollywood e citações de veículos sem link.',
      '"Deepfakes" retirado da meta description; o texto descreve o risco sem rotular.',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: ['Se contas privadas e de menores estavam excluídas do recurso (retirado; conferir no comunicado da Meta).'],
    nota: 'Correção: incluímos a data em que o recurso foi retirado do Instagram (10 de julho de 2026) e a informação de que ele continua no WhatsApp e no Meta AI. Retiramos afirmações sem fonte e corrigimos créditos de imagens.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1611162617213-7d7a39e9b1d7) com w=800, sem crédito na capa.',
      proposta: 'Manter a foto se o tema for adequado, servida do original com 1200 px ou mais e crédito do fotógrafo.',
      licenca: LICENCA.unsplash,
      larguraMinima: 1200,
      alt: 'Tela de celular com o aplicativo Instagram aberto',
      legenda: 'A Meta retirou o Muse Image do Instagram em julho de 2026.',
      credito: 'Foto: [nome do fotógrafo]/Unsplash (conferir na página da foto)',
      observacao: 'Conferir o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'meta-lanca-oculos-inteligentes', ancora: 'os óculos inteligentes da Meta' },
      { slug: 'google-corta-acesso-da-meta-ao-gemini', ancora: 'o corte de acesso da Meta ao Gemini' },
      { slug: 'canada-proibir-empresas-usar-dados', ancora: 'a proposta canadense sobre uso de dados por empresas' },
    ],
  },
  {
    slug: 'cientistas-criam-material-muda-cor-toque-tato-robos',
    recomendacao: 'corrigir',
    justificativa: 'A pesquisa está confirmada, mas o texto traz números não conferidos e linguagem de "revolução"; faltam links e as imagens têm crédito errado.',
    diagnostico: [
      'Meta description com "revolucionando" (exagero).',
      'Resolução de "cerca de 100 micrômetros" e leitura de impressão digital sem fonte conferida.',
      'Rodapé de fontes sem links.',
      'Imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Sensor que muda de cor ao ser tocado pode dar sensibilidade tátil a robôs',
    seoTitle: 'Sensor que muda de cor ao toque pode dar tato a robôs',
    excerpt: 'Pesquisadores da Queen Mary University of London e da Universidade de Florença criaram um sensor tátil que muda de cor com a pressão e pode ser lido por uma câmera comum. O estudo saiu na Science Advances.',
    metaDescription: 'Equipe da Queen Mary University of London criou sensor tátil que muda de cor com a pressão e é lido por câmera comum. Veja como funciona e os limites.',
    tags: ['robótica', 'sensores', 'materiais', 'ciência', 'próteses'],
    content: `<p>Robôs conseguem enxergar com precisão, mas ainda têm dificuldade para sentir o toque. Pesquisadores da Queen Mary University of London, em parceria com a Universidade de Florença, apresentaram um sensor tátil que muda de cor quando pressionado. O trabalho foi publicado na Science Advances e divulgado pela ${a('https://www.qmul.ac.uk/news/latest-news/2026/science-and-engineering/se/robots-can-now-see-touch-thanks-to-a-new-colour-changing-tactile-sensor.html', 'universidade')} em julho de 2026.</p>
<h2>Como funciona</h2>
<p>O material é mecanocrômico: sua cor muda conforme a força aplicada. Uma câmera USB comum filma a superfície, e o padrão de cores indica onde e com que intensidade houve contato. Como a informação de pressão aparece diretamente na imagem, o sistema dispensa redes complexas de sensores elétricos, segundo o resumo da pesquisa publicado no ${a('https://www.eurekalert.org/news-releases/1134405', 'EurekAlert!')}.</p>
<h2>Possíveis usos</h2>
<p>Os pesquisadores apontam aplicações em garras robóticas que manipulam objetos frágeis, em robôs que trabalham perto de pessoas e, no futuro, em próteses. Um tato mais preciso permite ajustar a força ao segurar algo e detectar escorregamentos.</p>
<h2>Limites</h2>
<p>O sensor ainda é um protótipo de laboratório. Durabilidade, custo de produção em escala e desempenho fora do laboratório precisam ser avaliados. Números de resolução citados em outras reportagens não foram confirmados nesta revisão e, por isso, não constam deste texto.</p>`,
    fontes: [
      { url: 'https://www.qmul.ac.uk/news/latest-news/2026/science-and-engineering/se/robots-can-now-see-touch-thanks-to-a-new-colour-changing-tactile-sensor.html', tipo: 'primária (universidade)', confirma: 'Sensor mecanocrômico, parceria com Florença, publicação na Science Advances.' },
      { url: 'https://www.eurekalert.org/news-releases/1134405', tipo: 'primária (comunicado)', confirma: 'Leitura por câmera USB comum.' },
    ],
    evidencias: [
      'Instituições, revista e funcionamento confirmados (QMUL, EurekAlert!).',
      'Retirados por falta de confirmação: resolução de cerca de 100 micrômetros e leitura de impressão digital.',
      'Linguagem de "revolução" retirada.',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
      'DOI do artigo na Science Advances não localizado nesta revisão.',
    ],
    naoVerificadas: ['Resolução espacial do sensor (retirada; conferir no artigo científico).'],
    nota: 'Correção: retiramos números de resolução que não puderam ser confirmados, incluímos links para o comunicado da universidade e corrigimos créditos de imagens que indicavam licença CC0 para fotos do Unsplash.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1485827404703-89b55fcc595e) com w=800, imagem genérica de robô.',
      proposta: 'Preferir imagem do sensor divulgada pela Queen Mary University of London, se os termos permitirem, ou manter a foto do Unsplash com crédito do fotógrafo.',
      licenca: `${LICENCA.unsplash} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Sensor tátil flexível que muda de cor sob pressão',
      legenda: 'O sensor muda de cor conforme a força aplicada e pode ser lido por uma câmera comum.',
      credito: 'A definir conforme a origem aprovada',
    },
    linksInternos: [
      { slug: 'implante-duplo-bypass-neural-tetraplegia-northwell', ancora: 'o implante que devolveu movimento e tato a um paciente' },
      { slug: 'fda-autoriza-robo-coleta-sangue-aletta-vitestro', ancora: 'o robô de coleta de sangue autorizado pela FDA' },
      { slug: 'mit-ia-eletrolito-bateria-sodio-metal', ancora: 'a pesquisa do MIT sobre baterias de sódio' },
    ],
  },
  {
    slug: 'intel-investimento-irlanda-baratear-ia',
    recomendacao: 'corrigir',
    justificativa: 'O investimento está confirmado em comunicado oficial (inclusive em português), mas o título interpreta o objetivo e o texto traz um "apelido interno" sem fonte.',
    diagnostico: [
      'Título "quer baratear a IA para as empresas" é interpretação, não está no comunicado.',
      'Apelido "Xeon IA" atribuído ao Diamond Rapids sem fonte.',
      'Seções opinativas ("Isso mata a Nvidia? Não. Mas incomoda.") sem dados.',
      'Três imagens com crédito "Unsplash / CC0"; o rodapé de fontes foi substituído por uma imagem.',
    ],
    title: 'Intel investe € 5 bilhões para ampliar fábrica na Irlanda e produzir chips Intel 3',
    seoTitle: 'Intel investe € 5 bilhões na fábrica de Leixlip, na Irlanda',
    excerpt: 'A Intel anunciou em 13 de julho de 2026 um investimento de € 5 bilhões para ampliar a produção no processo Intel 3 em Leixlip, na Irlanda, base dos processadores Xeon 6. Veja o que foi anunciado e o que ainda é projeção.',
    metaDescription: 'A Intel anunciou em 13/07/2026 € 5 bilhões para ampliar a produção Intel 3 em Leixlip, na Irlanda, base dos Xeon 6. Veja o que foi confirmado.',
    tags: ['Intel', 'semicondutores', 'Irlanda', 'Xeon', 'data centers'],
    content: `<p>A Intel anunciou em 13 de julho de 2026 um investimento de € 5 bilhões para ampliar sua capacidade de fabricação em Leixlip, na Irlanda. Segundo o ${a('https://newsroom.intel.com/intel-foundry/intel-invests-5-billion-euro-to-expand-manufacturing-in-europe', 'comunicado da empresa')}, que tem ${a('https://newsroom.intel.com/pt/intel-foundry/intel-investe-5-bilhoes-euros-para-expandir-producao-na-europa', 'versão em português')}, o dinheiro amplia a produção no processo Intel 3, usado nos processadores Xeon 6 e na geração seguinte.</p>
<h2>O que foi anunciado</h2>
<p>Leixlip é o principal polo de fabricação da Intel na Europa. A expansão do Intel 3 atende à demanda por processadores para servidores, inclusive cargas de inteligência artificial e computação de alto desempenho, de acordo com a empresa. O anúncio é feito sob o comando de Lip-Bu Tan, CEO da Intel desde março de 2025.</p>
<h2>O papel dos processadores em IA</h2>
<p>O treinamento dos maiores modelos de IA é feito principalmente em aceleradores gráficos (GPUs), mercado liderado pela Nvidia. Processadores de servidor como o Xeon, porém, também executam tarefas de IA, especialmente inferência de modelos menores e trabalhos que combinam IA com outras aplicações. É nesse espaço que a Intel busca competir, ao lado da AMD e de chips próprios das grandes empresas de nuvem.</p>
<h2>O que ainda é projeção</h2>
<p>O comunicado não informa quanto o investimento reduzirá o custo de IA para as empresas. Esse efeito depende de preço, desempenho e adoção dos chips, que só poderão ser avaliados depois que a nova capacidade entrar em operação.</p>`,
    fontes: [
      { url: 'https://newsroom.intel.com/intel-foundry/intel-invests-5-billion-euro-to-expand-manufacturing-in-europe', tipo: 'primária (Intel)', confirma: 'Investimento de € 5 bi em Leixlip para o Intel 3, base do Xeon 6; Lip-Bu Tan como CEO.' },
      { url: 'https://newsroom.intel.com/pt/intel-foundry/intel-investe-5-bilhoes-euros-para-expandir-producao-na-europa', tipo: 'primária (Intel, em português)', confirma: 'Mesmo comunicado em português.' },
    ],
    evidencias: [
      'Investimento, local, processo e data confirmados no comunicado da Intel (13/07/2026).',
      'Lip-Bu Tan CEO desde março de 2025 (comunicado).',
      'Retirados: apelido "Xeon IA" sem fonte, comparações de desempenho e o "exemplo prático" sem fonte, além da seção opinativa sobre a Nvidia.',
      'Título deixa de atribuir à Intel a intenção de "baratear a IA".',
      'Imagens com crédito "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: [],
    nota: 'Correção: o título e o texto foram ajustados ao comunicado oficial da Intel, de 13 de julho de 2026. Retiramos um apelido de produto sem fonte e comparações não comprovadas e corrigimos créditos de imagens.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Foto do Unsplash (photo-1518770660439-4636190af475) com w=800, imagem genérica de placa eletrônica.',
      proposta: 'Usar foto da fábrica de Leixlip da sala de imprensa da Intel, se os termos permitirem, ou manter a foto do Unsplash com crédito do fotógrafo e 1200 px ou mais.',
      licenca: `${LICENCA.imprensa} Alternativa: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Fábrica da Intel em Leixlip, na Irlanda',
      legenda: 'A Intel vai ampliar a produção no processo Intel 3 em Leixlip.',
      credito: 'Divulgação/Intel (após conferir os termos)',
    },
    linksInternos: [
      { slug: 'nvidia-parceria-wall-street-500-bilhoes-ia', ancora: 'a proposta da Nvidia para financiar infraestrutura de IA' },
      { slug: 'brasil-polo-mundial-data-centers-ia-investimentos-energia', ancora: 'os data centers de IA no Brasil' },
      { slug: 'google-lanca-pixel-11-tensor-g6-gemini', ancora: 'o chip Tensor G6 do Pixel 11' },
    ],
  },
  {
    slug: 'assassins-creed-black-flag-remake',
    recomendacao: 'corrigir',
    justificativa: 'Vendas e notas estão confirmadas, mas o valor das microtransações varia entre as fontes e não tem fonte primária; a capa tem origem desconhecida.',
    diagnostico: [
      'Título chama o jogo de "Remake"; o nome oficial é Assassin\'s Creed Black Flag Resynced.',
      'Valor "mais de US$ 80 em compras extras" sem fonte primária (fontes divergem).',
      'Datas de lançamento (09/07) e do comunicado (10/07/2026) ausentes.',
      'Capa do Postimages (navio pirata) e três imagens com crédito "Unsplash / CC0".',
    ],
    title: 'Assassin\'s Creed Black Flag Resynced vende 2 milhões de cópias no primeiro dia',
    seoTitle: 'AC Black Flag Resynced vende 2 milhões no 1º dia; loja gera críticas',
    excerpt: 'A nova versão de Assassin\'s Creed IV: Black Flag, lançada em 9 de julho de 2026, vendeu 2 milhões de cópias no primeiro dia, segundo a Ubisoft. A crítica aprovou o jogo, mas a loja de itens pagos recebeu reclamações de jogadores.',
    metaDescription: 'Lançado em 9/07/2026, AC Black Flag Resynced vendeu 2 milhões de cópias no 1º dia, segundo a Ubisoft. Veja notas da crítica e as queixas sobre itens pagos.',
    tags: ['Assassin\'s Creed', 'Ubisoft', 'remake', 'microtransações', 'games'],
    content: `<p>Assassin's Creed Black Flag Resynced, nova versão do jogo de 2013 sobre piratas no Caribe, foi lançado em 9 de julho de 2026. No dia seguinte, a Ubisoft informou que o jogo havia vendido 2 milhões de cópias nas primeiras 24 horas, em ${a('https://news.ubisoft.com/en-us/article/49sRbVwK5ZaLki1KgqwBiG/assassins-creed-black-flag-resynced-launches-with-2-million-copies-sold', 'comunicado oficial')}. O desenvolvimento ficou a cargo da Vantage Studios, subsidiária da Ubisoft.</p>
<h2>Recepção</h2>
<p>A crítica avaliou bem o lançamento: o jogo registrou 85% no OpenCritic e notas entre 84 e 86 no Metacritic, conforme a plataforma, segundo a ${a('https://www.pcgamer.com/games/assassins-creed/assassins-creed-black-flag-resynced-sells-2-million-copies-in-1-day-and-achieves-the-highest-concurrent-player-count-ever-recorded-for-an-assassins-creed-title-on-steam/', 'PC Gamer')}, que também relatou o maior número de jogadores simultâneos já registrado por um Assassin's Creed na Steam.</p>
<h2>As queixas sobre itens pagos</h2>
<p>Parte dos jogadores criticou a quantidade de itens cosméticos vendidos à parte já no lançamento. O valor total desses pacotes varia entre as reportagens; o ${a('https://tech4gamers.com/ac-black-flag-resynced-microtransactions-2/', 'Tech4Gamers')} listou oito pacotes de cerca de US$ 10 cada. A Ubisoft não divulgou um total oficial, e o valor não foi confirmado em fonte primária.</p>
<h2>Por que importa</h2>
<p>O caso mostra a força comercial das novas versões de jogos clássicos e, ao mesmo tempo, a resistência do público à venda de itens extras em jogos de preço cheio.</p>`,
    fontes: [
      { url: 'https://news.ubisoft.com/en-us/article/49sRbVwK5ZaLki1KgqwBiG/assassins-creed-black-flag-resynced-launches-with-2-million-copies-sold', tipo: 'primária (Ubisoft)', confirma: '2 milhões de cópias no primeiro dia; lançamento em 09/07/2026.' },
      { url: 'https://www.pcgamer.com/games/assassins-creed/assassins-creed-black-flag-resynced-sells-2-million-copies-in-1-day-and-achieves-the-highest-concurrent-player-count-ever-recorded-for-an-assassins-creed-title-on-steam/', tipo: 'imprensa especializada', confirma: 'Notas no OpenCritic e Metacritic; recorde de jogadores simultâneos na Steam.' },
      { url: 'https://tech4gamers.com/ac-black-flag-resynced-microtransactions-2/', tipo: 'imprensa especializada (secundária)', confirma: 'Lista de pacotes de itens pagos (valor não oficial).' },
    ],
    evidencias: [
      'Vendas e datas confirmadas no comunicado da Ubisoft (10/07/2026).',
      'Notas da crítica confirmadas (PC Gamer).',
      'Valor das microtransações atribuído à fonte e marcado como não oficial.',
      'Nome oficial "Resynced" no título.',
      'Imagens com crédito "Unsplash / CC0" e capa do Postimages retiradas da proposta.',
    ],
    naoVerificadas: ['Valor total dos itens pagos no lançamento (atribuído ao Tech4Gamers; sem número oficial).'],
    nota: 'Correção: incluímos o nome oficial do jogo, as datas de lançamento e do anúncio de vendas e o link para o comunicado da Ubisoft. O valor dos itens pagos passou a ser atribuído à reportagem que o calculou, porque não há número oficial.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto de navio pirata re-hospedada no Postimages ("Pirate-Ship-in-harbor.jpg"), sem origem identificada.',
      proposta: 'Usar arte oficial do jogo da sala de imprensa da Ubisoft, com crédito "Divulgação/Ubisoft", após conferir os termos.',
      licenca: `${LICENCA.postimg} Alternativa: ${LICENCA.imprensa}`,
      larguraMinima: 1200,
      alt: 'Arte oficial de Assassin\'s Creed Black Flag Resynced com o navio Jackdaw',
      legenda: 'Black Flag Resynced vendeu 2 milhões de cópias no primeiro dia, segundo a Ubisoft.',
      credito: 'Divulgação/Ubisoft',
    },
    linksInternos: [
      { slug: 'witcher-3-remastered-gratuito-switch-2-battlenet', ancora: 'o remaster gratuito de The Witcher 3' },
      { slug: 'gta-6-data-lancamento-preco-tudo-que-se-sabe', ancora: 'o preço e as edições de GTA 6' },
      { slug: 'estigma-ia-games-steam-30-por-cento-rejeicao', ancora: 'o uso de IA generativa em jogos da Steam' },
    ],
  },
];
