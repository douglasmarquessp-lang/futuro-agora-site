// Fase 5.1 — lote 07, artigos 66 a 69. Proposta para aprovação: nada aqui altera o banco.
// Os artigos 67, 68 e 69 têm data de publicação registrada em produção; ela é preservada.
import { a, LICENCA } from '../fase5-1-comum.mjs';

export const artigos2 = [
  {
    slug: 'detector-lz-evento-raro-materia-escura',
    recomendacao: 'corrigir',
    justificativa: 'O resultado foi anunciado pelo Berkeley Lab, mas a meta description fala em "primeiro indício direto de matéria escura" sem dizer que a significância (cerca de 2,6 sigma) está bem abaixo do limiar de descoberta; faltam links e a capa repete a de outro artigo.',
    diagnostico: [
      'Meta description "pode ser o primeiro indício direto de matéria escura" sem a significância estatística.',
      'Comunicado do Berkeley Lab (01/09/2026) e apresentação na conferência TeVPA sem link nem data.',
      'Número do preprint no arXiv não localizado.',
      'Capa do Unsplash igual à do artigo da Voyager 2; três imagens com "Unsplash / CC0".',
    ],
    title: 'Detector LZ registra evento incomum na busca por matéria escura, ainda sem confirmação',
    seoTitle: 'Detector LZ registra evento incomum na busca por matéria escura',
    excerpt: 'A colaboração LUX-ZEPLIN apresentou em 1º de setembro de 2026 um evento que os processos de fundo conhecidos não explicam bem. A significância, de cerca de 2,6 sigma, está abaixo do limiar de 5 sigma exigido para uma descoberta.',
    metaDescription: 'O detector LZ registrou um evento incomum na busca por matéria escura, apresentado em 1º/09/2026. Com cerca de 2,6 sigma, ainda não é uma descoberta.',
    tags: ['matéria escura', 'LUX-ZEPLIN', 'física de partículas', 'Berkeley Lab', 'ciência'],
    content: `<p>A colaboração LUX-ZEPLIN (LZ), que opera um dos detectores de matéria escura mais sensíveis do mundo, no fundo de uma antiga mina de ouro em Dakota do Sul, nos Estados Unidos, apresentou em 1º de setembro de 2026 um resultado inesperado. O anúncio foi feito na conferência TeVPA, em Tendo, no Japão, e divulgado pelo ${a('https://newscenter.lbl.gov/2026/09/01/lz-sees-surprising-result-in-search-for-dark-matter/', 'Berkeley Lab')} e pela ${a('https://www.physics.ox.ac.uk/news/intriguing-result-dark-matter-search', 'Universidade de Oxford')}.</p>
<h2>O que foi observado</h2>
<p>Em 220 dias de dados, o detector registrou um evento de recuo nuclear que os processos de fundo conhecidos não explicam bem. A significância estatística é de cerca de 2,6 sigma, bem abaixo do limiar de 5 sigma usado na física de partículas para anunciar uma descoberta.</p>
<h2>Por que um evento não é uma descoberta</h2>
<p>Resultados com essa significância podem ser flutuações estatísticas ou efeitos de fundo ainda não modelados. A própria colaboração trata o resultado como intrigante, e não como detecção de matéria escura. Mais dados e análises independentes serão necessários.</p>
<h2>O que está em jogo</h2>
<p>A matéria escura corresponde a cerca de 85% da massa do Universo, segundo a ${a('https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-dark-matter/', 'NASA')}, mas nunca foi detectada diretamente. O LZ usa xenônio líquido para registrar a colisão rara de uma partícula de matéria escura com um núcleo atômico.</p>`,
    fontes: [
      { url: 'https://newscenter.lbl.gov/2026/09/01/lz-sees-surprising-result-in-search-for-dark-matter/', tipo: 'primária (Berkeley Lab)', confirma: 'Anúncio em 01/09/2026 na TeVPA; cerca de 2,6 sigma; 220 dias de dados.' },
      { url: 'https://www.physics.ox.ac.uk/news/intriguing-result-dark-matter-search', tipo: 'primária (Universidade de Oxford)', confirma: 'Resultado intrigante, não confirmação.' },
      { url: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-dark-matter/', tipo: 'primária (NASA)', confirma: 'Matéria escura como cerca de 85% da massa do Universo.' },
    ],
    evidencias: [
      'Data, local, significância e volume de dados confirmados (Berkeley Lab, Oxford).',
      'Meta description sem "primeiro indício direto"; significância explicitada.',
      'Energia de 248 keV citada na versão anterior retirada até conferência no comunicado.',
      'Imagens com "Unsplash / CC0" retiradas.',
    ],
    naoVerificadas: ['Número do preprint no arXiv (publicado em 2 de setembro, segundo a versão anterior; não localizado).', 'Energia do evento (248 keV; retirada até conferência).'],
    nota: 'Correção: incluímos a data e o link do anúncio do Berkeley Lab (1º de setembro de 2026) e a significância estatística do resultado, de cerca de 2,6 sigma, abaixo do limiar de descoberta. A versão anterior sugeria que o evento poderia ser o primeiro indício direto de matéria escura sem essa ressalva.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Foto do Unsplash (photo-1462331940025-496dfbfc7564) com w=800, a mesma usada no artigo da Voyager 2.',
      proposta: 'Usar foto oficial do detector LZ divulgada pelo Berkeley Lab ou pelo Sanford Underground Research Facility, com crédito, após conferir os termos.',
      licenca: `${LICENCA.imprensa} Atual: ${LICENCA.unsplash}`,
      larguraMinima: 1200,
      alt: 'Detector LZ no laboratório subterrâneo em Dakota do Sul',
      legenda: 'O LZ apresentou o resultado em 1º de setembro de 2026.',
      credito: 'A definir conforme a origem (ex.: Berkeley Lab)',
    },
    linksInternos: [
      { slug: 'fisicos-medem-tempo-negativo-fotons-nuvem-atomica', ancora: 'o experimento do "tempo negativo"' },
      { slug: 'hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo', ancora: 'a supernova que ajuda a medir a expansão do Universo' },
      { slug: 'estrela-s301-rotacao-buraco-negro-sagitario-a', ancora: 'a estrela S301 e o buraco negro da Via Láctea' },
    ],
  },
  {
    slug: 'gta-6-jogo-do-ano-the-game-awards-2026',
    recomendacao: 'corrigir',
    justificativa: 'Artigo recente, bem estruturado e com fontes; os ajustes são pontuais: o faturamento atribuído à Reuters e alguns detalhes da premiação não foram conferidos nesta revisão, e a capa é arte da Rockstar re-hospedada no Postimages.',
    diagnostico: [
      'Faturamento de US$ 3,79 bilhões em 24 horas, atribuído à Reuters, não conferido nesta revisão.',
      'Vencedor de Melhor Direção de Arte citado sem conferência.',
      'Declaração de Rob Nelson citada sem link.',
      'Capa com arte da Rockstar re-hospedada no Postimages, sem crédito.',
    ],
    title: 'GTA 6 é eleito jogo do ano e conquista oito prêmios no The Game Awards 2026',
    seoTitle: 'GTA 6 é eleito jogo do ano no The Game Awards 2026',
    excerpt: 'Menos de um mês após o lançamento, Grand Theft Auto VI foi eleito o jogo do ano no The Game Awards 2026, em 10 de dezembro, em Los Angeles, com oito prêmios em nove indicações.',
    metaDescription: 'GTA 6 venceu o The Game Awards 2026, em 10/12, com oito prêmios em nove indicações, incluindo jogo do ano. Veja os prêmios e o que falta confirmar.',
    tags: ['GTA 6', 'The Game Awards', 'Rockstar Games', 'jogo do ano', 'games'],
    content: `<p>Menos de um mês após chegar ao mercado, Grand Theft Auto VI (GTA 6) foi eleito o melhor jogo do ano no The Game Awards 2026, realizado na quinta-feira, 10 de dezembro, em Los Angeles. O jogo da Rockstar Games venceu em oito das nove categorias em que foi indicado, segundo a ${a('https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners/', 'lista completa de vencedores publicada pela VGC')} e a ${a('https://www.kuow.org/npr-news/2026-12-10/the-game-awards-all-2026-winners-and-nominees', 'NPR')}.</p>
<h2>Os prêmios</h2>
<p>Entre os troféus estão os de jogo do ano, melhor direção, melhor narrativa, melhor trilha sonora, melhor design de áudio e melhor atuação, com Manni L. Perez, intérprete de Lucia. A única indicação em que GTA 6 não venceu foi a de melhor direção de arte.</p>
<p>Segundo levantamento da ${a('https://store.epicgames.com/news/the-game-awards-2026-winners-nominees-list', 'Epic Games Store')}, foi a segunda maior quantidade de troféus de um único título em uma edição da premiação, atrás de Clair Obscur: Expedition 33, que recebeu nove em 2025.</p>
<h2>O desempenho comercial</h2>
<p>GTA 6 foi lançado em 19 de novembro de 2026 para PlayStation 5 e Xbox Series X|S. A ${a('https://www.reuters.com/business/media-telecom/grand-theft-auto-vi-caps-record-breaking-run-with-top-game-awards-win-2026-12-11/', 'Reuters')} informou que o jogo movimentou US$ 3,79 bilhões em vendas nas primeiras 24 horas. Faturamento, porém, não é lucro: custos de desenvolvimento, marketing e distribuição precisam ser considerados. Os números oficiais estarão nos resultados financeiros da Take-Two.</p>
<h2>PC e modo online</h2>
<p>A Rockstar não anunciou data para a versão de PC nem para o novo modo online. A ${a('https://www.bbc.co.uk/news/articles/cwz0k2rrz3g3o', 'BBC')} registrou que os fãs esperavam novidades sobre esses temas na cerimônia, mas nenhum anúncio foi feito. A imprensa especializada aponta a possibilidade de uma versão para PC em 2027, como o ${a('https://www.xboxygen.com/en/news-en/377152-gta-6-pc-release-date', 'Xboxygen')}, mas sem confirmação oficial. Informações sobre o jogo estão no ${a('https://www.rockstargames.com/VI', 'site oficial')}.</p>
<h2>O que sabemos e o que falta confirmar</h2>
<ul>
<li><strong>Confirmado:</strong> lançamento em 19 de novembro de 2026; prêmio de jogo do ano; oito troféus no The Game Awards 2026; prêmio de atuação para Manni L. Perez.</li>
<li><strong>Sem confirmação oficial:</strong> data e requisitos da versão para PC; cronograma do modo online; expansões da campanha.</li>
</ul>`,
    fontes: [
      { url: 'https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners/', tipo: 'imprensa especializada', confirma: 'Lista de vencedores; GTA 6 jogo do ano com 8 prêmios em 9 indicações; só perdeu Direção de Arte.' },
      { url: 'https://www.kuow.org/npr-news/2026-12-10/the-game-awards-all-2026-winners-and-nominees', tipo: 'imprensa (NPR)', confirma: 'Cerimônia em 10/12/2026 em Los Angeles; vencedores.' },
      { url: 'https://store.epicgames.com/news/the-game-awards-2026-winners-nominees-list', tipo: 'citada no texto original; não conferida nesta revisão', confirma: 'Comparação com Clair Obscur: Expedition 33.' },
      { url: 'https://www.reuters.com/business/media-telecom/grand-theft-auto-vi-caps-record-breaking-run-with-top-game-awards-win-2026-12-11/', tipo: 'citada no texto original; não conferida nesta revisão', confirma: 'Faturamento de US$ 3,79 bilhões em 24 horas (atribuído).' },
      { url: 'https://www.bbc.co.uk/news/articles/cwz0k2rrz3g3o', tipo: 'citada no texto original; não conferida nesta revisão', confirma: 'Ausência de anúncios sobre PC e modo online na cerimônia.' },
      { url: 'https://www.xboxygen.com/en/news-en/377152-gta-6-pc-release-date', tipo: 'citada no texto original; não conferida nesta revisão', confirma: 'Possibilidade de versão para PC em 2027 (especulação).' },
      { url: 'https://www.rockstargames.com/VI', tipo: 'primária (Rockstar Games)', confirma: 'Site oficial do jogo.' },
    ],
    evidencias: [
      'Data, local e prêmios confirmados (VGC, NPR; checagem da Fase 5).',
      'As fontes que o próprio artigo já citava foram mantidas, com a indicação de que não foram conferidas nesta revisão.',
      'Vencedor de Melhor Direção de Arte retirado até conferência na lista oficial.',
      'Declaração de Rob Nelson retirada por falta de link para a fonte.',
      'O texto original trazia "Publicado em 13 de dezembro de 2026" no corpo; a data já está registrada no campo de publicação e é preservada.',
    ],
    naoVerificadas: ['Faturamento de US$ 3,79 bilhões em 24 horas (atribuído à Reuters; conferir nos resultados da Take-Two).', 'Vencedor da categoria de melhor direção de arte.'],
    nota: 'Atualização: incluímos links para a lista oficial de vencedores e deixamos claro que o faturamento de lançamento é informado pela Reuters e ainda depende de confirmação nos resultados da Take-Two.',
    imagem: {
      classificacao: 'Substituição recomendada',
      atual: 'Arte oficial de GTA 6 ("Jason and Lucia Robbery With Logo") re-hospedada no Postimages, sem crédito.',
      proposta: 'Obter a mesma arte no site de imprensa da Rockstar, conferir os termos e publicá-la com crédito "Divulgação/Rockstar Games", sem a hospedagem intermediária.',
      licenca: `${LICENCA.imprensa} Atual: ${LICENCA.postimg}`,
      larguraMinima: 1200,
      alt: 'Arte oficial de GTA 6 com os protagonistas Jason e Lucia e o logotipo do jogo',
      legenda: 'GTA 6 venceu oito prêmios no The Game Awards 2026.',
      credito: 'Divulgação/Rockstar Games',
    },
    linksInternos: [
      { slug: 'gta-6-data-lancamento-preco-tudo-que-se-sabe', ancora: 'o lançamento de GTA 6' },
      { slug: 'gta-6-vazamentos-gameplay-take-two-justica', ancora: 'os vazamentos de GTA 6 e a ação da Take-Two' },
      { slug: 'big-walk-fenomeno-coop-melhor-jogo-2026-steam', ancora: 'Big Walk, entre os mais bem avaliados de 2026' },
    ],
  },
  {
    slug: 'hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo',
    recomendacao: 'corrigir',
    justificativa: 'Artigo recente, correto e didático. Os ajustes são pontuais: a grafia oficial do nome da supernova (SN 2023ono), o crédito completo da imagem e os links para as fontes.',
    diagnostico: [
      'Nome grafado "2023ONO"; a designação oficial é "SN 2023ono".',
      'Crédito completo da imagem (NASA, ESA, STScI, R. Foley) ausente.',
      'Fontes citadas sem link no rodapé.',
    ],
    title: 'Hubble registra supernova que ajuda a medir a expansão do Universo',
    seoTitle: 'Hubble registra supernova que ajuda a medir a expansão do Universo',
    excerpt: 'Um ponto azul em uma galáxia espiral marca a supernova SN 2023ono. O Hubble voltou ao local depois que a explosão perdeu brilho para ajudar os cientistas a medir sua luminosidade com mais precisão.',
    metaDescription: 'O Hubble registrou a supernova SN 2023ono. Entenda como explosões desse tipo ajudam astrônomos a medir distâncias e a expansão do Universo.',
    tags: ['Hubble', 'supernova', 'expansão do Universo', 'NASA', 'astronomia'],
    content: `<p>A NASA divulgou em 16 de dezembro de 2026 uma ${a('https://science.nasa.gov/missions/hubble/nasas-hubble-catches-an-exploding-star/', 'imagem do telescópio espacial Hubble')} em que uma estrela em explosão aparece como um pequeno ponto azul. O ponto fica abaixo do centro luminoso da galáxia espiral ESO 480-G11, vista de perfil. É a supernova SN 2023ono, uma explosão que os astrônomos estudam para melhorar as medições da expansão do Universo.</p>
<p>O detalhe mais importante desse trabalho está em uma segunda observação. Depois que a supernova perdeu brilho, o Hubble voltou a fotografar a mesma região. Comparar as duas imagens ajuda a separar a luz da explosão daquela emitida pela própria galáxia.</p>
<h2>Como uma explosão ajuda a medir distâncias</h2>
<p>A SN 2023ono é uma supernova do tipo Ia. Explosões dessa classe servem como referência porque os astrônomos conseguem estimar seu brilho intrínseco, ou seja, a quantidade de luz que elas emitem. Ao comparar essa luminosidade com o brilho que chega ao telescópio, é possível estimar a distância até a explosão.</p>
<p>Imagine duas lâmpadas iguais colocadas a distâncias diferentes. A mais distante parece mais fraca porque, à medida que se espalha, sua luz chega em menor quantidade até você. Nas observações astronômicas, esse princípio funciona quando os cientistas conseguem estimar a luminosidade da fonte e identificar o que pode ter alterado a luz no caminho.</p>
<p>Os astrônomos chamam esse tipo de referência de vela padrão. No caso das supernovas do tipo Ia, o brilho pode variar de uma explosão para outra. Por isso, os pesquisadores usam características da luz observada para ajustar a comparação.</p>
<h2>Como a poeira pode distorcer a medição</h2>
<p>Uma supernova pode parecer mais fraca porque está distante ou porque parte de sua luz foi absorvida pela poeira da galáxia onde ocorreu. Se esse segundo efeito passar despercebido, o cálculo pode colocar a explosão mais longe do que ela realmente está.</p>
<p>A poeira também pode alterar a cor observada. Em geral, ela atenua mais a luz azul do que a vermelha. Uma explosão que parece mais avermelhada, portanto, pode estar sendo vista através de poeira. Para estimar quanto da cor vem da supernova e quanto foi alterado no caminho, a equipe compara observações em ultravioleta, luz visível e infravermelho.</p>
<p>O programa do Hubble reúne observações de 100 supernovas. Estudar esse conjunto ajuda os astrônomos a identificar padrões que uma imagem isolada dificilmente revelaria.</p>
<h2>Por que fotografar de novo depois que a supernova perde brilho?</h2>
<p>Na primeira imagem da SN 2023ono, a luz da explosão aparece sobre o fundo luminoso da galáxia. Para medir o ponto azul com precisão, a equipe precisa estimar quanta luz daquela região já estaria ali sem a contribuição da supernova.</p>
<p>A imagem posterior fornece essa referência. Comparando as duas observações, os pesquisadores conseguem subtrair a contribuição da galáxia e isolar melhor a luz da explosão. A técnica ajuda a medir sua cor com mais precisão, uma etapa importante para estimar o efeito da poeira.</p>
<h2>O que isso tem a ver com a expansão do Universo?</h2>
<p>Para medir a expansão cósmica, os astrônomos relacionam duas informações: a distância até as galáxias e a velocidade com que elas parecem se afastar devido à expansão do espaço. A constante de Hubble descreve essa relação no Universo atual.</p>
<p>Se as distâncias estiverem sistematicamente acima ou abaixo do valor real, a estimativa da taxa de expansão também pode ser afetada. Melhorar a forma como a luz das supernovas é medida ajuda a reduzir uma fonte de incerteza nesse cálculo.</p>
<p>A imagem da SN 2023ono mostra como essa precisão é construída: antes que uma supernova possa servir de referência para medir o Universo, é preciso distinguir a luz da explosão, a luz da galáxia e os efeitos da poeira. A divulgação também foi repercutida pelo ${a('https://petapixel.com/2026/12/18/hubble-captures-supernova-lighting-up-distant-spiral-galaxy/', 'PetaPixel')}.</p>`,
    fontes: [
      { url: 'https://science.nasa.gov/missions/hubble/nasas-hubble-catches-an-exploding-star/', tipo: 'primária (NASA)', confirma: 'Imagem divulgada em 16/12/2026; SN 2023ono em ESO 480-G11; nova visita após o apagamento; crédito NASA, ESA, STScI, R. Foley (UCSC); processamento A. Pagan (STScI).' },
      { url: 'https://petapixel.com/2026/12/18/hubble-captures-supernova-lighting-up-distant-spiral-galaxy/', tipo: 'imprensa especializada', confirma: 'Repercussão da imagem.' },
    ],
    evidencias: [
      'Fatos confirmados na página da NASA (checagem da Fase 5).',
      'Grafia corrigida para "SN 2023ono".',
      'Texto do responsável editorial preservado, com ajustes mínimos e links.',
      'O rodapé citava o "Programa de observação 17410 do Hubble" sem link; o número não foi conferido e não aparece no texto proposto.',
    ],
    naoVerificadas: ['Número do programa de observação do Hubble (17410) citado no rodapé original.'],
    nota: 'Correção: ajustamos a grafia do nome da supernova para a designação oficial, SN 2023ono, incluímos o link para a página da NASA e o crédito completo da imagem.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Imagem enviada pelo painel (/media/a08e85…), aparentemente a imagem do Hubble divulgada pela NASA, sem crédito registrado.',
      proposta: 'Confirmar que é a imagem da NASA e registrar o crédito completo: NASA, ESA, STScI, R. Foley (UCSC); processamento: A. Pagan (STScI). Imagens do Hubble produzidas com a ESA podem ter termos de crédito específicos.',
      licenca: `${LICENCA.nasa} ${LICENCA.propria}`,
      larguraMinima: 1200,
      alt: 'Galáxia espiral ESO 480-G11 vista de perfil, com a supernova SN 2023ono como um ponto azul abaixo do centro',
      legenda: 'A supernova SN 2023ono na galáxia ESO 480-G11, registrada pelo Hubble.',
      credito: 'NASA, ESA, STScI, R. Foley (UCSC); processamento: A. Pagan (STScI)',
    },
    linksInternos: [
      { slug: 'estrela-s301-rotacao-buraco-negro-sagitario-a', ancora: 'a estrela S301 no centro da Via Láctea' },
      { slug: 'detector-lz-evento-raro-materia-escura', ancora: 'a busca por matéria escura no detector LZ' },
      { slug: 'telescopio-swift-nasa-captura-buraco-negro-errante', ancora: 'o buraco negro errante registrado com ajuda do Swift' },
    ],
  },
  {
    slug: 'brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21',
    recomendacao: 'corrigir',
    justificativa: 'Artigo recente, correto na data em que foi publicado (19/12/2026). Como a sessão de 21/12 já passou, o texto precisa de atualização datada. O resultado não foi confirmado na página oficial: uma fonte informa adiamento para 2027. A atualização só deve ser publicada depois de conferir a tramitação na Câmara. O slug é preservado.',
    diagnostico: [
      'Título e resumo com "nesta segunda-feira (21)", marca de tempo que ficou para trás.',
      'Desfecho da sessão de 21/12 não confirmado em fonte oficial; a Convergência Digital informa adiamento para 2027.',
      'Faltam dados da tramitação: urgência aprovada em 16/12 (298 a 154) e relator Aguinaldo Ribeiro.',
      'Imagem enviada pelo painel sem registro de autor e licença.',
    ],
    title: 'Marco legal da IA: Câmara aprova urgência e pauta votação do PL 2.338/2023',
    seoTitle: 'Marco legal da IA: urgência aprovada e votação na Câmara',
    excerpt: 'A Câmara aprovou em 16 de dezembro de 2026 a urgência do PL 2.338/2023, que regulamenta a inteligência artificial, e pautou a votação para 21 de dezembro. Veja o que está em discussão e a situação da votação.',
    metaDescription: 'A Câmara aprovou a urgência do marco legal da IA (PL 2.338/2023) em 16/12/2026 e pautou a votação para 21/12. Entenda o projeto e a situação atual.',
    tags: ['marco legal da IA', 'PL 2.338/2023', 'Câmara dos Deputados', 'regulação de IA', 'Brasil'],
    content: `<p><strong>Atualização:</strong> até a revisão deste texto, em 22 de dezembro de 2026, o resultado da sessão de 21 de dezembro não havia sido confirmado na página oficial de tramitação do projeto. Este texto será atualizado quando houver confirmação.</p>
<p>A Câmara dos Deputados aprovou em 16 de dezembro de 2026, por 298 votos a 154, o regime de urgência para o Projeto de Lei 2.338/2023, que regulamenta a inteligência artificial no Brasil, segundo o ${a('https://mobiletime.com.br/noticias/16/12/2026/camara-urgencia-votar-ia', 'Mobile Time')}. A votação do mérito foi pautada para a segunda-feira, 21 de dezembro, de acordo com a ${a('https://exame.com/brasil/marco-ia-camara-votacao-regras/', 'Exame')}. O relator é o deputado Aguinaldo Ribeiro. A tramitação pode ser acompanhada no ${a('https://www.congressonacional.leg.br/web/atividade/materias/-/materia/157233', 'site do Congresso Nacional')}.</p>
<h2>O que é o marco legal da IA</h2>
<p>O projeto busca estabelecer normas para o desenvolvimento e o uso responsável da inteligência artificial no Brasil, equilibrando o avanço tecnológico com a proteção de direitos fundamentais, a segurança dos usuários e a responsabilidade das empresas. Um dos objetivos é fixar obrigações proporcionais aos riscos de cada sistema.</p>
<h2>Os principais pontos em discussão</h2>
<ul>
<li>classificação dos sistemas de IA conforme o risco;</li>
<li>proteção de direitos fundamentais;</li>
<li>transparência no desenvolvimento e no uso;</li>
<li>responsabilidades das empresas;</li>
<li>direitos autorais no treinamento de modelos;</li>
<li>fiscalização e governança;</li>
<li>incentivo à inovação.</li>
</ul>
<h2>Por que o tema gera debate</h2>
<p>Empresas de tecnologia defendem regras que não comprometam a inovação, enquanto representantes da sociedade civil destacam a proteção dos direitos dos cidadãos. Novas exigências podem aumentar custos, mas regras claras também trazem segurança jurídica. Um dos pontos mais sensíveis é o uso de obras protegidas por direitos autorais no treinamento de modelos.</p>
<h2>O que muda para quem usa ChatGPT, Gemini ou Claude</h2>
<p>Os efeitos dependem do texto final e das normas complementares. A discussão do projeto não significa que essas ferramentas serão proibidas no Brasil. As mudanças possíveis incluem mais transparência sobre o uso de IA e novos mecanismos de proteção dos usuários.</p>
<h2>Startups</h2>
<p>Pequenas empresas têm menos recursos para cumprir exigências regulatórias complexas. Por isso, a proporcionalidade das obrigações é um fator importante para a competitividade do setor no país.</p>`,
    fontes: [
      { url: 'https://mobiletime.com.br/noticias/16/12/2026/camara-urgencia-votar-ia', tipo: 'imprensa especializada', confirma: 'Urgência aprovada em 16/12/2026 por 298 a 154.' },
      { url: 'https://exame.com/brasil/marco-ia-camara-votacao-regras/', tipo: 'imprensa', confirma: 'Votação pautada para 21/12/2026; relator Aguinaldo Ribeiro.' },
      { url: 'https://www.congressonacional.leg.br/web/atividade/materias/-/materia/157233', tipo: 'primária (Congresso Nacional)', confirma: 'Página de tramitação do PL 2.338/2023.' },
    ],
    evidencias: [
      'Urgência, placar, data da pauta e relator confirmados (checagem da Fase 5).',
      'Título sem "nesta segunda-feira (21)"; slug preservado.',
      'Desfecho da sessão de 21/12 NÃO incluído como fato: a única fonte localizada (Convergência Digital) informa adiamento para 2027, e outras matérias do mesmo dia ainda falavam em votação.',
      'O parágrafo de atualização registra apenas o que se sabe na data da revisão (22/12/2026); antes de aplicar, conferir a tramitação e, se houver resultado oficial, substituí-lo por atualização datada com o desfecho.',
      'Texto do responsável editorial preservado em essência e condensado.',
    ],
    naoVerificadas: ['Resultado da sessão de 21/12/2026 (adiamento para 2027 segundo a Convergência Digital; conferir na página oficial da Câmara).'],
    nota: 'Atualização: o título foi ajustado e incluímos a aprovação da urgência (16 de dezembro de 2026), o relator e o link para a tramitação oficial. O resultado da sessão de 21 de dezembro ainda não havia sido confirmado em fonte oficial na data desta revisão.',
    imagem: {
      classificacao: 'Licença não verificada',
      atual: 'Imagem enviada pelo painel (/media/baefe6…), sem registro de autor e licença.',
      proposta: 'O editor deve informar a origem. Se for foto da Agência Câmara, conferir os termos e creditar; se for gerada por IA, identificar como "Imagem ilustrativa gerada por IA".',
      licenca: LICENCA.propria,
      larguraMinima: 1200,
      alt: 'Plenário da Câmara dos Deputados durante sessão',
      legenda: 'A Câmara aprovou a urgência do marco legal da IA em 16 de dezembro de 2026.',
      credito: 'A definir conforme a origem informada pelo editor',
      observacao: 'Conferir o conteúdo da imagem e ajustar o alt.',
    },
    linksInternos: [
      { slug: 'onu-dialogo-global-governanca-ia-genebra-brasil', ancora: 'o Diálogo Global sobre Governança da IA, da ONU' },
      { slug: 'trump-assina-decreto-ia', ancora: 'a regulação da IA nos Estados Unidos' },
      { slug: 'academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico', ancora: 'as propostas da Academia Brasileira de Ciências' },
    ],
  },
];
