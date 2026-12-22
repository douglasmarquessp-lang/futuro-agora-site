// Fase 5.1 — lote 02, artigos 1 a 5. Proposta para aprovação: nada aqui altera o banco.
// Título, resumo, descrição e imagem originais ficam em originais.json (lidos do Neon de produção com SELECT).
const a = (href, text) => `<a href="${href}" rel="noopener noreferrer">${text}</a>`;

const UNSPLASH = 'Licença Unsplash: uso gratuito, inclusive comercial, sem exigência de crédito, mas não é CC0 nem domínio público.';
const PEXELS = 'Licença Pexels: uso gratuito, inclusive comercial; não é CC0 nem domínio público.';

export const artigos1 = [
  {
    slug: 'revolucao-agentes-autonomo',
    title: 'IA agêntica: o que são agentes autônomos, como funcionam e quais cuidados exigem',
    seoTitle: 'IA agêntica: o que são agentes autônomos e como funcionam',
    excerpt: 'Agentes de IA recebem um objetivo, dividem o trabalho em etapas e usam outros sistemas para executá-lo. Veja a diferença para chatbots e copilotos, onde a tecnologia é usada e quais limites e riscos ela tem.',
    metaDescription: 'Entenda o que são agentes autônomos de IA, a diferença para chatbots e copilotos, onde já são usados e por que ainda exigem supervisão humana.',
    tags: ['agentes de IA', 'IA agêntica', 'automação', 'empresas', 'segurança da informação'],
    content: `<p>Nos últimos anos, o termo "inteligência artificial" passou a designar ferramentas diferentes. Primeiro vieram os chatbots, que respondem perguntas. Depois, os copilotos, que sugerem o próximo passo enquanto a pessoa trabalha. A etapa mais recente são os agentes autônomos: sistemas que recebem um objetivo e executam várias etapas para alcançá-lo. É o que o setor chama de IA agêntica.</p>
<h2>Chatbot, copiloto e agente</h2>
<ul>
<li><strong>Chatbot:</strong> responde ao que foi perguntado e para.</li>
<li><strong>Copiloto:</strong> acompanha o trabalho do usuário e sugere ações, mas quem executa é a pessoa.</li>
<li><strong>Agente:</strong> recebe uma meta, como "organize as reuniões da próxima semana", consulta sistemas, toma decisões intermediárias e só volta ao usuário quando precisa de aprovação ou terminou.</li>
</ul>
<h2>Como um agente funciona</h2>
<p>Um agente costuma combinar três partes: um modelo de linguagem, que interpreta a instrução e planeja as etapas; acesso a ferramentas, como e-mail, planilhas, bancos de dados e sistemas internos; e um ciclo de execução, em que o sistema faz uma etapa, avalia o resultado, corrige o rumo e segue para a próxima.</p>
<h2>Onde a tecnologia é usada</h2>
<p>Os usos mais comuns estão em tarefas repetitivas e com regras claras: atendimento ao cliente em casos simples, preparação de relatórios, triagem de documentos, organização de agendas e apoio à programação. Quanto mais bem documentado o processo, maior a chance de o agente funcionar bem.</p>
<h2>O uso de IA nas empresas brasileiras</h2>
<p>Não há, até agora, uma estatística oficial específica sobre agentes de IA no Brasil. O dado oficial mais próximo é do IBGE: entre empresas industriais com 100 ou mais empregados, a parcela que usava alguma forma de inteligência artificial passou de 16,9% em 2022 para 41,9% em 2024, segundo a ${a('https://agenciagov.ebc.com.br/noticias/202509/de-2022-a-2024-percentual-de-empresas-industriais-utilizando-inteligencia-artificial-subiu-de-16-9-para-41-9', 'Pintec Semestral divulgada em setembro de 2025')}. A pesquisa mede o uso de IA em geral, e não de agentes.</p>
<h2>Limites</h2>
<p>Agentes erram quando a instrução é ambígua, quando o contexto muda no meio da tarefa ou quando a decisão depende de experiência humana. Quanto mais etapas a tarefa tem, maior a chance de um erro em algum ponto. O resultado também depende da qualidade dos dados e dos sistemas a que o agente tem acesso.</p>
<h2>Supervisão e segurança</h2>
<p>"Autônomo" não significa "sem supervisão". Em tarefas com impacto financeiro, jurídico ou na relação com clientes, a prática recomendada é exigir aprovação de uma pessoa antes das etapas críticas. Como o agente acessa sistemas da empresa, também é importante limitar as permissões ao necessário, registrar as ações executadas e revisar periodicamente os fluxos automatizados. No Brasil, o uso de dados pessoais por esses sistemas está sujeito à ${a('https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm', 'Lei Geral de Proteção de Dados')}.</p>`,
    fontes: [
      { url: 'https://agenciagov.ebc.com.br/noticias/202509/de-2022-a-2024-percentual-de-empresas-industriais-utilizando-inteligencia-artificial-subiu-de-16-9-para-41-9', tipo: 'primária (governo federal, dados do IBGE)', confirma: 'Uso de IA na indústria: 16,9% (2022) e 41,9% (2024).' },
      { url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm', tipo: 'primária', confirma: 'LGPD.' },
    ],
    evidencias: [
      'Texto reclassificado como explicativo: o original não citava empresas, números nem eventos.',
      'Título original ("Transformando as Empresas Brasileiras Agora") não tinha fonte; incluído o único dado oficial localizado (IBGE, Pintec Semestral), com a ressalva de que mede o uso de IA em geral.',
      'Removida do corpo do texto a imagem com crédito "Unsplash / CC0" (a licença Unsplash não é CC0).',
      'Uma pesquisa privada sobre agentes no Brasil (citada em reportagem de agosto de 2026) não foi usada porque o autor da pesquisa não pôde ser confirmado.',
      'Removida a frase final de chamada ao site.',
    ],
    nota: 'Atualização: o texto foi revisado como artigo explicativo e passou a citar dados oficiais do IBGE sobre o uso de inteligência artificial pela indústria. Também corrigimos o crédito de uma imagem, que indicava licença CC0 para uma foto do Unsplash.',
    imagem: {
      atual: 'Foto de Mohamed Nohassi no Unsplash (nome do arquivo), hospedada no Postimages. O corpo do texto tinha uma segunda imagem do Unsplash com crédito "CC0", removida na proposta.',
      proposta: 'Manter a foto de capa, servida a partir do original no Unsplash, com crédito correto.',
      licenca: `NÃO VERIFICADA. Conferir na página da foto no Unsplash (ID 2iUrK025cec) autor, licença e largura. ${UNSPLASH}`,
      larguraMinima: 1200,
      alt: 'Pessoa usando um notebook',
      legenda: 'Agentes de IA executam tarefas em várias etapas usando outros sistemas.',
      credito: 'Foto: Mohamed Nohassi/Unsplash',
      observacao: 'Conferir visualmente o conteúdo da foto e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'aws-amazon-ia-engenheiros', ancora: 'a unidade da AWS que implanta agentes nas empresas' },
      { slug: 'google-lanca-gemini-3-7-flash-codigo-agentes', ancora: 'o Gemini 3.7 Flash, voltado a código e agentes' },
      { slug: 'agente-ia-openai-invade-hugging-face', ancora: 'o incidente com um agente de IA da OpenAI' },
    ],
  },
  {
    slug: 'ia-elimina-empregos',
    title: 'Demissões em tecnologia e a compra da Cursor pela SpaceX: o que os números de 2026 mostram',
    seoTitle: 'Demissões em tecnologia em 2026 e a compra da Cursor pela SpaceX',
    excerpt: 'O setor de tecnologia somava cerca de 207 mil demissões em 2026 em meados de novembro, segundo o TrueUp. No mesmo ano, a SpaceX anunciou a compra da Cursor por US$ 60 bilhões em ações.',
    metaDescription: 'Demissões em tecnologia passaram de 200 mil em 2026, segundo o TrueUp. Veja os números, a compra da Cursor pela SpaceX e o que dizem as projeções.',
    tags: ['mercado de trabalho', 'demissões', 'SpaceX', 'Cursor', 'inteligência artificial'],
    content: `<p>O ano de 2026 combinou cortes de pessoal em empresas de tecnologia com aquisições bilionárias ligadas à inteligência artificial. Os números abaixo têm data e fonte, porque os rastreadores de demissões são atualizados continuamente.</p>
<h2>Quantas demissões</h2>
<p>O rastreador ${a('https://www.trueup.io/layoffs?year=2026', 'TrueUp')} registrava cerca de 207 mil demissões em empresas de tecnologia em 2026 em meados de novembro. A contagem reúne anúncios públicos e não informa quantos cortes se devem diretamente à IA. Um dos maiores casos foi o da Oracle, que reduziu o quadro em cerca de 21 mil pessoas no ano fiscal encerrado em maio e citou a adoção de IA entre os fatores, em relatório à SEC.</p>
<h2>A compra da Cursor</h2>
<p>Em 16 de junho de 2026, a SpaceX anunciou a compra da Cursor, editor de código com IA desenvolvido pela Anysphere, por US$ 60 bilhões em ações, poucos dias depois de abrir capital, segundo a ${a('https://techcrunch.com/2026/06/16/spacex-to-acquire-cursor-for-60b-in-stock-days-after-blockbuster-ipo/', 'TechCrunch')}. A SpaceX, que se uniu à xAI de Elon Musk, busca reforçar sua atuação em ferramentas de programação com IA.</p>
<h2>O caso do Fable 5</h2>
<p>A versão anterior deste texto afirmava que o modelo Claude Fable 5, da Anthropic, havia deixado uma "janela gratuita" em 23 de junho. A informação não se sustenta: em 12 de junho, uma diretiva de controle de exportação do Departamento de Comércio dos EUA levou a Anthropic a suspender o acesso ao Fable 5 e ao Mythos 5 (${a('https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security', 'Axios')}). As restrições foram retiradas em 30 de junho, e o acesso começou a ser restabelecido em 1º de julho (${a('https://techcrunch.com/2026/06/30/trump-drops-restrictions-on-anthropics-mythos-and-fable-models/', 'TechCrunch')}).</p>
<h2>As projeções para o mercado de IA</h2>
<p>A Conferência das Nações Unidas sobre Comércio e Desenvolvimento (UNCTAD) projeta que o mercado global de IA chegue a US$ 4,8 trilhões até 2033, no ${a('https://unctad.org/news/ai-market-projected-hit-48-trillion-2033-emerging-dominant-frontier-technology', 'Technology and Innovation Report 2025')}.</p>
<h2>E no Brasil</h2>
<p>O ${a('https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial', 'Plano Brasileiro de Inteligência Artificial')} prevê R$ 23 bilhões entre 2024 e 2028, com ações de formação e requalificação profissional. Ainda não há estatística oficial sobre demissões causadas por IA no país.</p>`,
    fontes: [
      { url: 'https://www.trueup.io/layoffs?year=2026', tipo: 'rastreador', confirma: 'Cerca de 207 mil demissões em tecnologia em 2026 (meados de novembro).' },
      { url: 'https://techcrunch.com/2026/06/16/spacex-to-acquire-cursor-for-60b-in-stock-days-after-blockbuster-ipo/', tipo: 'imprensa', confirma: 'Compra da Cursor por US$ 60 bi em ações, 16/06/2026.' },
      { url: 'https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security', tipo: 'imprensa', confirma: 'Suspensão do Fable 5 e do Mythos 5 em 12/06/2026.' },
      { url: 'https://techcrunch.com/2026/06/30/trump-drops-restrictions-on-anthropics-mythos-and-fable-models/', tipo: 'imprensa', confirma: 'Restrições retiradas em 30/06/2026.' },
      { url: 'https://unctad.org/news/ai-market-projected-hit-48-trillion-2033-emerging-dominant-frontier-technology', tipo: 'primária', confirma: 'Projeção de US$ 4,8 trilhões até 2033.' },
      { url: 'https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial', tipo: 'primária', confirma: 'PBIA: R$ 23 bi, 2024–2028.' },
    ],
    evidencias: [
      '"Fable 5 saiu da janela gratuita na segunda-feira, 23 de junho" → incorreta: 23/06/2026 foi terça-feira e o modelo estava suspenso desde 12/06; substituída pelos fatos documentados.',
      '"Mais de 152 mil demissões" e "podem ultrapassar 320 mil até dezembro" → desatualizadas; substituídas pelo número do TrueUp de meados de novembro, com data.',
      '"IA aparece como justificativa em mais de 60% dos anúncios", Challenger "três meses consecutivos", Workmonitor (60%), Goldman Sachs, "7,1 milhões de vagas", "67% das empresas", "US$ 650 bi", "US$ 300 bi", Morgan Stanley (US$ 570 bi) e Gemini 3.5 Pro com 2 milhões de tokens → sem fonte identificável no texto; removidos.',
      'Cortes na Amazon (16 mil) e na Meta (8 mil), valor de mercado e alta das ações da SpaceX, receita, participação de mercado e margens da Cursor → não conferidos nesta revisão; removidos.',
      'Pendência: conferir o número do TrueUp na data de aprovação (a página é atualizada continuamente) e ajustar a data no texto, se necessário.',
      'Retirados trechos opinativos sem fonte ("certeza brutal", "tsunami", "velocidade da luz").',
      'União de SpaceX e xAI: as reportagens sobre o caso xAI (lote 01) já se referem à empresa como SpaceXAI.',
    ],
    nota: 'Correção: a versão anterior afirmava que o Claude Fable 5 havia saído de uma "janela gratuita" em 23 de junho de 2026. Na verdade, o modelo estava suspenso desde 12 de junho por uma diretiva do governo dos EUA, e o acesso foi restabelecido em 1º de julho. Atualizamos os números de demissões com data e fonte e retiramos estatísticas sem fonte identificável.',
    imagem: {
      atual: 'Arquivo PNG hospedado no Postimages (1782226548279.png), sem origem identificada.',
      proposta: 'Substituir por foto licenciada de escritório ou de ambiente de trabalho, ou manter somente após identificar a origem da imagem atual.',
      licenca: `NÃO VERIFICADA. Origem desconhecida. Se for imagem gerada por IA, identificar como "Imagem ilustrativa gerada por IA". Se for foto de banco, conferir autor e licença. ${UNSPLASH}`,
      larguraMinima: 1200,
      alt: 'Escritório com estações de trabalho vazias',
      legenda: 'Rastreadores registraram mais de 200 mil demissões em tecnologia em 2026.',
      credito: 'A definir após a verificação da origem',
    },
    linksInternos: [
      { slug: 'oracle-demite-funcionarios-por-ia', ancora: 'a redução de 21 mil postos na Oracle' },
      { slug: 'anthropic-restabelece-fable-5-mythos-5', ancora: 'o restabelecimento do Fable 5 e do Mythos 5' },
      { slug: 'xbox-demissoes-3200-cortes-ocultos-estudios-vendidos', ancora: 'os cortes no Xbox' },
    ],
  },
  {
    slug: 'oracle-demite-funcionarios-por-ia',
    title: 'Oracle reduz quadro em 21 mil e cita adoção de IA entre os fatores',
    seoTitle: 'Oracle reduz quadro em 21 mil e cita IA entre os motivos',
    excerpt: 'A Oracle terminou o ano fiscal de 2026 com cerca de 141 mil funcionários, 21 mil a menos que um ano antes. No relatório anual à SEC, a empresa cita a adoção de IA entre os fatores, sem dizer quantos cortes se devem a ela.',
    metaDescription: 'Oracle encerrou o ano fiscal de 2026 com 141 mil funcionários, 21 mil a menos, e citou a adoção de IA entre os fatores no relatório anual à SEC.',
    tags: ['Oracle', 'mercado de trabalho', 'demissões', 'computação em nuvem', 'inteligência artificial'],
    content: `<p>A Oracle encerrou o ano fiscal de 2026, em 31 de maio, com cerca de 141 mil funcionários, contra 162 mil um ano antes. A redução de 21 mil pessoas, cerca de 13% do quadro, aparece no relatório anual (formulário 10-K) que a empresa entregou à Securities and Exchange Commission (SEC), a comissão de valores mobiliários dos Estados Unidos, segundo a ${a('https://news.bloomberglaw.com/artificial-intelligence/oracle-cut-21-000-jobs-in-12-months-says-ai-replaced-some-roles', 'Bloomberg Law')}.</p>
<h2>O que o documento diz sobre IA</h2>
<p>No relatório, a Oracle afirma que a adoção e a implantação de tecnologias de IA em suas operações resultaram, e podem continuar resultando, em reduções da força de trabalho. O documento, porém, lista a IA ao lado de outros fatores, como mudanças de gestão e de produtos, desempenho, estratégia e aquisições, e não informa quantos dos 21 mil cortes se devem à tecnologia (${a('https://www.tomshardware.com/tech-industry/artificial-intelligence/oracle-lays-off-21-000-employees-in-just-12-months-due-to-ai-adoption-and-costly-ai-infrastructure-ambitions-says-layoffs-will-continue-as-internal-ai-deployment-grows', 'Tom\'s Hardware')}). O relatório pode ser consultado na ${a('https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001341439&type=10-K', 'base de documentos da SEC')}.</p>
<p>Os custos de reestruturação, que incluem indenizações, somaram cerca de US$ 1,84 bilhão no ano fiscal, contra US$ 374 milhões no ano anterior.</p>
<h2>Cortes e crescimento ao mesmo tempo</h2>
<p>A redução de pessoal ocorreu em um ano de forte expansão da área de nuvem. Segundo o ${a('https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Record-Q4-and-FY-2026-Results-Driven-by-Cloud-Infrastructure--Cloud-Applications/default.aspx', 'comunicado de resultados de 10 de junho de 2026')}:</p>
<ul>
<li>a receita de nuvem chegou a US$ 34 bilhões no ano fiscal, alta de 39%;</li>
<li>a receita de infraestrutura em nuvem (IaaS) cresceu 93% no quarto trimestre;</li>
<li>a carteira de contratos a cumprir somava US$ 638 bilhões;</li>
<li>o fluxo de caixa livre do ano foi negativo em US$ 23,7 bilhões, por causa dos investimentos em data centers.</li>
</ul>
<h2>Análise: o que o caso indica</h2>
<p>O caso da Oracle é um dos poucos em que uma grande empresa de tecnologia menciona a IA, em documento oficial, como um dos motivos de redução de pessoal. Ao mesmo tempo, a empresa direciona recursos para infraestrutura de IA, o que pressiona custos em outras áreas. Para trabalhadores, a principal lição é a mesma de outros casos do setor: funções com tarefas repetitivas tendem a ser as primeiras afetadas pela automação.</p>`,
    fontes: [
      { url: 'https://news.bloomberglaw.com/artificial-intelligence/oracle-cut-21-000-jobs-in-12-months-says-ai-replaced-some-roles', tipo: 'imprensa', confirma: '141 mil e 162 mil funcionários; trecho do 10-K sobre IA.' },
      { url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001341439&type=10-K', tipo: 'primária', confirma: 'Relatórios 10-K da Oracle na SEC.' },
      { url: 'https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Record-Q4-and-FY-2026-Results-Driven-by-Cloud-Infrastructure--Cloud-Applications/default.aspx', tipo: 'primária', confirma: 'Nuvem US$ 34 bi (+39%), IaaS +93% no trimestre, carteira de US$ 638 bi, fluxo de caixa livre de −US$ 23,7 bi.' },
      { url: 'https://www.tomshardware.com/tech-industry/artificial-intelligence/oracle-lays-off-21-000-employees-in-just-12-months-due-to-ai-adoption-and-costly-ai-infrastructure-ambitions-says-layoffs-will-continue-as-internal-ai-deployment-grows', tipo: 'imprensa', confirma: 'Outros fatores listados no 10-K; custos de reestruturação.' },
      { url: 'https://thenextweb.com/news/oracle-workforce-shrinks-13-percent-ai-buildout', tipo: 'imprensa', confirma: 'Redução de cerca de 13%.' },
    ],
    evidencias: [
      'Título "demite 21 mil por IA" e descrição "admite que a IA substituiu milhares" → o 10-K lista a IA entre vários fatores e não quantifica; título e descrição reescritos.',
      'Citação do 10-K: as reportagens trazem pequenas diferenças de redação ("adoption and deployment"); o texto parafraseia em vez de citar entre aspas.',
      'Layoffs.fyi (119.800 em 196 empresas) e "97 mil cortes em maio" → contagens parciais de junho, sem data; removidas.',
      'Contrato de US$ 300 bilhões com a OpenAI e "mais da metade da carteira" → não conferidos nesta revisão; removidos.',
      'Fórum Econômico Mundial (92 milhões de empregos), lista de "profissões em risco" e recomendações de carreira genéricas → removidas ou resumidas como análise.',
      'Receita de IaaS de US$ 5,8 bi no trimestre: não conferida; o texto mantém só o crescimento de 93%.',
    ],
    nota: 'Correção: o título e a descrição anteriores afirmavam que a Oracle demitiu 21 mil pessoas "por IA" e que a empresa "admitiu" a substituição por IA. O relatório anual cita a adoção de IA entre vários fatores e não informa quantos cortes se devem a ela. Também retiramos números sem fonte e passamos a citar o relatório à SEC e o comunicado de resultados.',
    imagem: {
      atual: 'Foto do Pexels (nome do arquivo indica pexels-media-21954329), hospedada no Postimages.',
      proposta: 'Manter a foto, servida a partir do original no Pexels, com crédito do autor, ou usar foto oficial da Oracle com autorização expressa.',
      licenca: `NÃO VERIFICADA. Conferir no Pexels (foto 21954329) autor, licença e largura. ${PEXELS} Não presumir autorização de uso para imagens de sites oficiais da Oracle.`,
      larguraMinima: 1200,
      alt: 'Fachada de edifício corporativo',
      legenda: 'A Oracle informou a redução de quadro em seu relatório anual à SEC.',
      credito: 'Foto: Nome do autor/Pexels (confirmar)',
      observacao: 'Conferir visualmente a foto; se mostrar a sede da Oracle, ajustar o alt.',
    },
    linksInternos: [
      { slug: 'ia-elimina-empregos', ancora: 'os números de demissões em tecnologia em 2026' },
      { slug: 'aws-amazon-ia-engenheiros', ancora: 'a nova unidade de engenheiros de IA da AWS' },
      { slug: 'ia-data-center', ancora: 'o consumo de energia dos data centers de IA' },
    ],
  },
  {
    slug: 'meta-lanca-oculos-inteligentes',
    title: 'Meta lança óculos inteligentes com marca própria a partir de US$ 299',
    seoTitle: 'Meta lança óculos inteligentes com marca própria por US$ 299',
    excerpt: 'Os Meta Glasses, anunciados em 23 de junho de 2026, são os primeiros óculos da empresa sem as marcas Ray-Ban ou Oakley. Não têm tela, trazem câmera de 12 MP e custam a partir de US$ 299.',
    metaDescription: 'Meta lançou em 23 de junho de 2026 os Meta Glasses, óculos com IA sem tela, câmera de 12 MP e preço a partir de US$ 299. Veja o que mudou.',
    tags: ['Meta', 'óculos inteligentes', 'wearables', 'realidade aumentada', 'privacidade'],
    content: `<p>A Meta anunciou em 23 de junho de 2026 os Meta Glasses, primeira linha de óculos inteligentes vendida com a marca da própria empresa, sem os nomes Ray-Ban ou Oakley. Os óculos custam a partir de US$ 299 nos Estados Unidos, segundo a ${a('https://techcrunch.com/2026/06/23/meta-debuts-new-cheaper-smart-glasses-under-its-own-brand/', 'TechCrunch')}.</p>
<h2>O que os óculos fazem</h2>
<ul>
<li><strong>Sem tela:</strong> as lentes não exibem informações; a interação é por voz e áudio.</li>
<li><strong>Câmera de 12 MP:</strong> tira fotos e grava vídeos, com o mesmo sensor da segunda geração dos Ray-Ban Meta, segundo o ${a('https://www.notebookcheck.net/Meta-Glasses-launch-for-299-with-12-MP-camera-3K-video-and-live-translation.1327349.0.html', 'Notebookcheck')}.</li>
<li><strong>Assistente de IA:</strong> responde perguntas sobre o que o usuário vê e faz tradução em tempo real.</li>
<li><strong>Fabricação:</strong> a EssilorLuxottica, dona da Ray-Ban e da Oakley, fabrica os óculos; o design é da Meta (${a('https://thenextweb.com/news/meta-glasses-299-own-brand-smart-glasses-essilorluxottica', 'The Next Web')}).</li>
</ul>
<p>Segundo as reportagens, o preço inicial é US$ 80 menor que o do modelo mais barato da segunda geração dos Ray-Ban Meta. Há também uma edição especial de US$ 399.</p>
<h2>A concorrência</h2>
<p>Uma semana antes, em 16 de junho, a Snap lançou os Specs, óculos de realidade aumentada com tela, por US$ 2.195, com entregas previstas para o segundo semestre nos EUA, no Reino Unido e na França (${a('https://techcrunch.com/2026/06/16/snap-finally-debuts-its-long-awaited-ar-glasses-specs-and-oof-they-arent-cheap/', 'TechCrunch')}). Os dois lançamentos mostram estratégias diferentes: a Meta aposta em um produto simples e mais barato; a Snap, em um aparelho com tela e preço alto.</p>
<h2>E no Brasil</h2>
<p>As reportagens sobre o lançamento não mencionam venda no Brasil. Óculos com câmera também levantam questões de privacidade para quem é filmado: no país, o uso de imagens de pessoas identificáveis está sujeito à ${a('https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm', 'Lei Geral de Proteção de Dados')}.</p>`,
    fontes: [
      { url: 'https://techcrunch.com/2026/06/23/meta-debuts-new-cheaper-smart-glasses-under-its-own-brand/', tipo: 'imprensa', confirma: 'Lançamento em 23/06/2026, marca própria, US$ 299.' },
      { url: 'https://thenextweb.com/news/meta-glasses-299-own-brand-smart-glasses-essilorluxottica', tipo: 'imprensa', confirma: 'Fabricação pela EssilorLuxottica.' },
      { url: 'https://www.notebookcheck.net/Meta-Glasses-launch-for-299-with-12-MP-camera-3K-video-and-live-translation.1327349.0.html', tipo: 'imprensa', confirma: 'Câmera de 12 MP, vídeo 3K, tradução.' },
      { url: 'https://techcrunch.com/2026/06/16/snap-finally-debuts-its-long-awaited-ar-glasses-specs-and-oof-they-arent-cheap/', tipo: 'imprensa', confirma: 'Snap Specs por US$ 2.195.' },
      { url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm', tipo: 'primária', confirma: 'LGPD.' },
    ],
    evidencias: [
      'Parágrafos sobre a Oracle (141 mil funcionários, US$ 1,84 bi em rescisões, US$ 70 bi em data centers) → eram de outra notícia e induziam o leitor a atribuí-los à Meta; removidos.',
      'Dados da IDC (+167% e 69,2% de participação) → sem link para o estudo; removidos.',
      'Investigação da Wired sobre "NameTag", reportagem da CNN, analista da Omdia, nomes internos de produtos (Luna, RBM2 Refresh, Mojito VIP), pingente de IA, desempenho do modelo Muse Spark e metas de vendas → não conferidos nesta revisão; removidos.',
      'Conversão para reais ("cerca de R$ 1.650") → depende do câmbio do dia; removida.',
      'Snap Specs: data de 16/06/2026 conferida (algumas reportagens citam 15/06, dia da apresentação no evento AWE).',
      'Título: retirado "— mas a que custo?".',
      'Não foi localizado o comunicado oficial da Meta (about.fb.com) nos resultados de busca; o texto se apoia em reportagens.',
    ],
    nota: 'Correção: a versão anterior trazia parágrafos com números da Oracle (quadro de funcionários, rescisões e investimentos), que podiam ser atribuídos à Meta. Esses trechos foram retirados, assim como dados de mercado sem fonte identificável.',
    imagem: {
      atual: 'Arquivo PNG hospedado no Postimages (1782381905271.png), sem origem identificada.',
      proposta: 'Usar foto oficial de produto da Meta somente com autorização expressa ou licença verificada; caso contrário, foto licenciada de óculos inteligentes.',
      licenca: 'NÃO VERIFICADA. Origem desconhecida. Não presumir autorização de uso de fotos de produto só por estarem em sites oficiais. Se a imagem atual for gerada por IA, identificar como "Imagem ilustrativa gerada por IA".',
      larguraMinima: 1200,
      alt: 'Óculos inteligentes com armação escura',
      legenda: 'A Meta lançou óculos com marca própria em 23 de junho de 2026.',
      credito: 'A definir após a verificação da origem',
    },
    linksInternos: [
      { slug: 'instagram-suspende-recurso-ia-rosto-usuarios', ancora: 'a suspensão de um recurso de IA no Instagram' },
      { slug: 'google-corta-acesso-da-meta-ao-gemini', ancora: 'a limitação do uso do Gemini pela Meta' },
    ],
  },
  {
    slug: 'openai-lanca-jalapeno',
    title: 'OpenAI e Broadcom apresentam o Jalapeño, primeiro chip próprio da OpenAI',
    seoTitle: 'Jalapeño: OpenAI e Broadcom apresentam chip próprio de IA',
    excerpt: 'Anunciado em 24 de junho de 2026, o Jalapeño é um chip para inferência, a etapa em que os modelos geram respostas. Foi desenvolvido em nove meses com a Broadcom e deve começar a ser instalado até o fim de 2026.',
    metaDescription: 'OpenAI e Broadcom apresentaram em 24 de junho de 2026 o Jalapeño, chip próprio para inferência de modelos de IA, com implantação prevista até o fim do ano.',
    tags: ['OpenAI', 'Broadcom', 'chips', 'semicondutores', 'data centers'],
    content: `<p>A OpenAI e a Broadcom anunciaram em 24 de junho de 2026 o Jalapeño, primeiro chip desenvolvido sob medida para a OpenAI. Segundo o ${a('https://openai.com/index/openai-broadcom-jalapeno-inference-chip/', 'anúncio da OpenAI')} e o ${a('https://www.nasdaq.com/press-release/openai-and-broadcom-unveil-llm-optimized-intelligence-processor-2026-06-24', 'comunicado da Broadcom')}, o processador foi desenvolvido em nove meses e é voltado à inferência de grandes modelos de linguagem.</p>
<h2>O que é inferência</h2>
<p>Inferência é a etapa em que um modelo já treinado gera respostas, como quando alguém faz uma pergunta ao ChatGPT. É diferente do treinamento, em que o modelo aprende a partir de grandes volumes de dados. Como acontece a cada uso, a inferência pesa muito nos custos de operação dos serviços de IA.</p>
<h2>O que as empresas informaram</h2>
<ul>
<li>O Jalapeño é um chip de aplicação específica (ASIC), projetado para os padrões de uso dos produtos da OpenAI.</li>
<li>As empresas falam em desempenho por watt "significativamente melhor", sem divulgar um percentual.</li>
<li>A implantação inicial em data centers está prevista até o fim de 2026.</li>
</ul>
<h2>Por que isso importa</h2>
<p>A OpenAI depende de GPUs de terceiros, principalmente da Nvidia, para rodar seus modelos. Com um chip próprio, segue o caminho de Google, Amazon e Microsoft, que já desenvolvem processadores próprios para IA. O Jalapeño não substitui as GPUs no treinamento de modelos, que continua exigindo hardware de uso mais geral.</p>
<h2>Análise: efeito para quem usa a API</h2>
<p>Chips mais eficientes podem reduzir o custo de operação dos modelos, mas a OpenAI não anunciou mudança de preços ligada ao Jalapeño. Qualquer efeito para empresas e desenvolvedores, no Brasil ou fora dele, dependerá de quando e em que escala o chip entrar em operação.</p>`,
    fontes: [
      { url: 'https://openai.com/index/openai-broadcom-jalapeno-inference-chip/', tipo: 'primária', confirma: 'Anúncio de 24/06/2026, chip para inferência, nove meses, implantação até o fim de 2026.' },
      { url: 'https://www.nasdaq.com/press-release/openai-and-broadcom-unveil-llm-optimized-intelligence-processor-2026-06-24', tipo: 'primária (comunicado da Broadcom)', confirma: 'Comunicado conjunto e características do processador.' },
    ],
    evidencias: [
      'Título "pode reduzir custos do ChatGPT em até 50%" → os comunicados não trazem percentual; a declaração atribuída ao CEO da Broadcom não tem link; removida do título e do texto.',
      '"Broadcom teria exigido que a Microsoft comprasse 40% da primeira produção" → boato sem fonte ("segundo informações do mercado"); removido.',
      'Microsoft como principal parceira de implantação, testes com o GPT-5.3-Codex-Spark, entrega do chip a Altman e Brockman, uso de IA no projeto do chip, "ciclo de ASIC mais rápido já registrado", previsão de IPO da OpenAI e comparação com o lucro da Anthropic → não conferidos nesta revisão; removidos.',
      'Resumo original vazio; novo resumo com ponto final.',
      'Pendência: verificar se houve anúncio posterior sobre o início efetivo da implantação.',
    ],
    nota: 'Correção: o título anterior afirmava que o chip poderia reduzir os custos do ChatGPT em até 50%, número que não consta dos comunicados oficiais. Também retiramos uma informação de mercado sem fonte sobre a Microsoft e passamos a citar os anúncios da OpenAI e da Broadcom.',
    imagem: {
      atual: 'Arquivo PNG com nome típico de imagem gerada por ferramenta de IA (file-0000…), hospedado no Postimages.',
      proposta: 'Se for imagem sintética, manter com a identificação "Imagem ilustrativa gerada por IA" ou substituir por foto licenciada de chip ou servidor.',
      licenca: 'NÃO VERIFICADA. Confirmar a origem. Não usar imagens do anúncio da OpenAI ou da Broadcom sem autorização expressa.',
      larguraMinima: 1200,
      alt: 'Ilustração de um chip de computador',
      legenda: 'Imagem ilustrativa gerada por IA (confirmar a origem antes de publicar).',
      credito: 'Imagem ilustrativa gerada por IA (confirmar)',
    },
    linksInternos: [
      { slug: 'sol-terra-luna', ancora: 'os modelos GPT-5.6 Sol, Terra e Luna' },
      { slug: 'nvidia-parceria-wall-street-500-bilhoes-ia', ancora: 'a parceria da Nvidia com Wall Street' },
      { slug: 'intel-investimento-irlanda-baratear-ia', ancora: 'o investimento da Intel na Irlanda' },
    ],
  },
];
