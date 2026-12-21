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
<p>O motor é um seis cilindros em linha de 3,0 litros com dois turbos, de 510 cv e 650 Nm, ligado a um câmbio automático de oito marchas, com tração traseira na versão vendida no Brasil, de acordo com o ${a('https://autoentusiastas.com.br/2026/05/bmw-m4-competition-chega-ao-brasil-com-510-cv-e-tracao-traseira/', 'Autoentusiastas')} e a ${a('https://www.webmotors.com.br/bmw/m4/2026', 'Webmotors')}.</p>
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
      { url: 'https://www.webmotors.com.br/bmw/m4/2026', tipo: 'imprensa', confirma: 'Tração traseira e preços das duas versões.' },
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
      'Tração: confirmada como traseira por Autoentusiastas, Webmotors, Car Blog e Revista Carro; a única fonte que cita xDrive (Portal de Prefeitura) também traz 530 cv e preço de R$ 850 mil, em desacordo com o comunicado oficial, e foi desconsiderada. O trecho disponível do comunicado da BMW não menciona a tração; por isso o texto atribui a informação à imprensa especializada.',
      'Preço europeu do ID. Polo GTI omitido: depende de incentivo informado só por fontes secundárias.',
    ],
    nota: 'Correção: a versão anterior informava que o BMW M4 custava mais de R$ 1 milhão e tinha 530 cv. O M4 Competition tem 510 cv e preço de pré-venda de R$ 908.950; apenas a versão Track, de R$ 1.015.950, ultrapassa R$ 1 milhão. Também retiramos a menção a câmbio de dupla embreagem e completamos o texto, que estava interrompido.',
    imagem: {
      atual: 'Postimages (file-0000…fbcc…png). Nome de arquivo típico de imagem gerada por IA; origem e licença não comprovadas.',
      proposta: 'Foto oficial do M4 Competition no BMW Group PressClub Brasil (página do comunicado T0457470PT).',
      licenca: 'NÃO VERIFICADA. O PressClub exige aceitar os termos de uso; confirmar se permitem uso editorial em site com anúncios e qual crédito exigem. Não presumir autorização por ser site oficial.',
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
    recomendacao: 'Decisão do responsável editorial: reescrever, sem despublicar, preservando o slug. A proposta traz cinco funções documentadas em páginas oficiais da Samsung, com versões e aparelhos compatíveis.',
    original: {
      title: '5 funções escondidas do seu Samsung que você provavelmente não conhece',
      excerpt: 'A seguir, vamos detalhar cada uma dessas funções e explicar como você pode acessá-las no seu aparelho Samsung.',
      metaDescription: 'Se você usa um celular Samsung há anos e acha que conhece bem o sistema One UI, prepare-se para se surpreender. […] Recentemente, o site Android Authority revelou cinco funcionalidades ocultas […]',
      imageUrl: 'https://i.postimg.cc/wBqThxgR/amanz-mz-NVf-DZMUPA-unsplash.jpg',
    },
    title: '5 funções pouco conhecidas do Samsung Galaxy e em quais versões da One UI elas funcionam',
    seoTitle: '5 funções do Samsung Galaxy: versões da One UI e como ativar',
    excerpt: 'Modo de manutenção, Bloqueador automático, Proteção da bateria, Pasta Segura e tradução pela câmera com o Bixby Vision: veja como ativar cada função e em quais versões da One UI ela existe, segundo a Samsung.',
    metaDescription: 'Modo de manutenção, Bloqueador automático, Proteção da bateria, Pasta Segura e Bixby Vision: como ativar e em quais versões da One UI, segundo a Samsung.',
    tags: ['Samsung Galaxy', 'One UI', 'dicas de celular', 'segurança no celular', 'bateria'],
    content: `<p>Os celulares e tablets Samsung Galaxy têm funções úteis que ficam escondidas em menus pouco visitados. Esta lista reúne cinco delas, todas descritas em páginas oficiais de suporte da Samsung, com a versão mínima da One UI informada pela fabricante. Os nomes dos menus podem mudar um pouco conforme o modelo e a versão do sistema; se não encontrar um item, use a busca dentro de Configurações.</p>
<h2>1. Modo de manutenção: proteja seus dados no conserto</h2>
<p>Antes de mandar o aparelho para a assistência técnica, o Modo de manutenção cria um perfil separado em que fotos, mensagens e contas ficam inacessíveis. Segundo a ${a('https://www.samsung.com/br/support/apps-services/como-usar-o-modo-de-manutencao-em-seu-smartphone-ou-tablet-galaxy/', 'Samsung Brasil')}, o recurso está disponível em smartphones e tablets com One UI 5.0 ou posterior. O caminho é Configurações &gt; Assistência do aparelho (ou Bateria e cuidado do aparelho) &gt; Modo de manutenção &gt; Ativar. É preciso ter um bloqueio de tela configurado, e a Samsung recomenda fazer backup antes do reparo. Para sair, basta repetir o caminho e reiniciar.</p>
<h2>2. Bloqueador automático: menos risco de apps maliciosos</h2>
<p>O Bloqueador automático (Auto Blocker) impede a instalação de aplicativos de fontes não autorizadas, bloqueia comandos enviados pelo cabo USB e barra imagens com código malicioso em apps de mensagens. Ele fica em Configurações &gt; Segurança e privacidade. De acordo com a ${a('https://www.samsung.com/br/support/mobile-devices/proteja-seu-dispositivo-galaxy-com-a-nova-funcao-auto-blocker/', 'página de suporte da Samsung Brasil')}, aparelhos lançados com One UI 6.1.1 já vêm com a função ativada. A opção Restrições máximas acrescenta bloqueios extras, como o de redes 2G, mas limita alguns recursos do telefone. Se um aplicativo legítimo for barrado, a Samsung orienta desativar a função temporariamente, instalar o app e ativá-la de novo.</p>
<h2>3. Proteção da bateria: limite a carga para prolongar a vida útil</h2>
<p>Em modelos com One UI 6.1 ou posterior, o menu Configurações &gt; Bateria &gt; Proteção da bateria oferece três modos, segundo a ${a('https://www.samsung.com/pt/support/mobile-devices/galaxy-battery-protection-feature-in-one-ui-6-1/', 'Samsung')}:</p>
<ul>
<li><strong>Básico:</strong> para de carregar em 100% e só volta a carregar quando a bateria cai para 95%.</li>
<li><strong>Adaptativo:</strong> usa o limite máximo enquanto você dorme e completa a carga antes do horário em que costuma acordar.</li>
<li><strong>Máximo:</strong> interrompe a carga em 80%.</li>
</ul>
<p>Em versões anteriores à One UI 6.1, a única opção é limitar a carga a 85%.</p>
<h2>4. Pasta Segura: um espaço protegido para apps e arquivos</h2>
<p>A Pasta Segura cria uma área separada e protegida por senha, PIN, padrão ou biometria, onde você pode guardar fotos, documentos e até uma segunda cópia de aplicativos. Para configurar, vá a Configurações &gt; Biometria e segurança (ou Segurança e privacidade) &gt; Pasta Segura e entre com a conta Samsung, conforme o ${a('https://www.samsung.com/pt/support/mobile-devices/o-que-e-a-pasta-segura-e-como-a-posso-usar/', 'guia da Samsung')}. Arquivos da Galeria e de Meus Arquivos podem ser movidos para a pasta pelo menu de três pontos. A Samsung Brasil informa que o recurso existe em aparelhos Galaxy com ${a('https://news.samsung.com/br/pasta-segura-dos-smartphones-samsung-galaxy-adiciona-uma-camada-extra-de-seguranca-aos-seus-apps-e-arquivos', 'Android 7 ou superior')}; modelos com a versão simplificada One UI Core não oferecem a função.</p>
<h2>5. Tradução pela câmera com o Bixby Vision</h2>
<p>Para traduzir placas, cardápios ou embalagens, abra a Câmera, toque em Mais, depois em Bixby Vision e escolha Traduzir. Ao apontar a câmera para o texto, a tradução aparece sobre a imagem e pode ser copiada, de acordo com o ${a('https://www.samsung.com/us/support/answer/ANS10002530/', 'suporte da Samsung')}. A lista de idiomas muda com as atualizações; a Samsung mantém uma ${a('https://www.samsung.com/sg/support/apps-services/the-languages-bixby-vision-translation-feature-supports/', 'página com os idiomas aceitos')}. A fabricante não informa uma versão mínima única: o Bixby Vision depende do modelo, e aparelhos de entrada podem não ter a função na câmera.</p>
<h2>Antes de procurar no seu aparelho</h2>
<ul>
<li>Confira a versão em Configurações &gt; Sobre o telefone &gt; Informações do software &gt; Versão One UI.</li>
<li>Atualize o sistema em Configurações &gt; Atualização de software.</li>
<li>Se o item não aparecer, o recurso pode não existir no seu modelo ou na sua região.</li>
</ul>`,
    fontes: [
      { url: 'https://www.samsung.com/br/support/apps-services/como-usar-o-modo-de-manutencao-em-seu-smartphone-ou-tablet-galaxy/', tipo: 'primária', confirma: 'Modo de manutenção: caminho, bloqueio de tela, One UI 5.0 ou posterior.' },
      { url: 'https://www.samsung.com/br/support/mobile-devices/proteja-seu-dispositivo-galaxy-com-a-nova-funcao-auto-blocker/', tipo: 'primária', confirma: 'Bloqueador automático: proteções, Restrições máximas, ativado por padrão em aparelhos lançados com One UI 6.1.1.' },
      { url: 'https://www.samsung.com/pt/support/mobile-devices/galaxy-battery-protection-feature-in-one-ui-6-1/', tipo: 'primária', confirma: 'Proteção da bateria: três modos na One UI 6.1+, 80% no Máximo, 85% antes da 6.1.' },
      { url: 'https://www.samsung.com/pt/support/mobile-devices/o-que-e-a-pasta-segura-e-como-a-posso-usar/', tipo: 'primária', confirma: 'Pasta Segura: configuração e uso.' },
      { url: 'https://news.samsung.com/br/pasta-segura-dos-smartphones-samsung-galaxy-adiciona-uma-camada-extra-de-seguranca-aos-seus-apps-e-arquivos', tipo: 'primária', confirma: 'Pasta Segura em aparelhos com Android 7 ou superior.' },
      { url: 'https://www.samsung.com/us/support/answer/ANS10002530/', tipo: 'primária', confirma: 'Passos da tradução no Bixby Vision.' },
      { url: 'https://www.samsung.com/sg/support/apps-services/the-languages-bixby-vision-translation-feature-supports/', tipo: 'primária', confirma: 'Idiomas do Bixby Vision.' },
    ],
    evidencias: [
      'App "Ferramentas Samsung" com bússola, régua e nível: não existe em documentação oficial; removido.',
      'Analisador de Wi-Fi (Connectivity Labs) e bússola/régua do Edge Panel: só em reportagens, sem página oficial; não incluídos.',
      'Atribuição das funções ao Android Authority removida; cada função cita a página oficial da Samsung.',
      'Inconsistência corrigida: o resumo e a descrição SEO anteriores citavam funções que o texto não trazia (Medição Rápida e Edge Panel). Agora título, resumo, descrição e texto citam as mesmas cinco funções.',
      'Versões: Modo de manutenção, One UI 5.0+ (Samsung Brasil); Bloqueador automático, ativado por padrão em aparelhos lançados com One UI 6.1.1 (Samsung Brasil); Proteção da bateria com três modos, One UI 6.1+, e limite de 85% antes disso (Samsung Portugal); Pasta Segura, Android 7+ e fora da One UI Core (Samsung Brasil e comunidade oficial); Bixby Vision sem versão mínima única informada.',
      'Ressalva: as páginas de Proteção da bateria e Pasta Segura são do site português da Samsung (não há equivalente brasileiro localizado); a de Bixby Vision é dos EUA. Os menus foram adaptados para os nomes usados no Brasil.',
      'Ressalva: a afirmação de que a One UI Core não tem Pasta Segura vem da comunidade oficial Samsung Members; confirmar com o modelo do leitor.',
    ],
    nota: 'Atualização: este artigo foi reescrito para incluir apenas funções descritas na documentação oficial da Samsung, com as versões da One UI em que cada uma está disponível. Retiramos a menção a um aplicativo "Ferramentas Samsung", cuja existência não foi confirmada.',
    imagem: {
      atual: 'Foto de amanz no Unsplash (nome do arquivo indica a origem), hospedada no Postimages.',
      proposta: 'Manter a foto atual, servida a partir do original no Unsplash, com o crédito correto.',
      licenca: 'NÃO VERIFICADA. Conferir na página da foto no Unsplash (ID mz-NVf-DZMUPA) o autor, a licença e a largura. Licença Unsplash: uso gratuito, inclusive comercial; não é CC0. O domínio unsplash.com não está acessível nesta sessão.',
      larguraMinima: 1200,
      alt: 'Mão segurando um smartphone Samsung Galaxy com a tela acesa',
      legenda: 'As funções da One UI variam conforme o modelo e a versão do sistema.',
      credito: 'Foto: amanz/Unsplash',
      observacao: 'Conferir visualmente se a foto mostra um aparelho Galaxy; se não mostrar, reescrever o alt.',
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
<p>O conjunto mecânico parte do V8 4,4 litros biturbo híbrido plug-in do M5. Na Bovensiepen, a potência combinada chega a 800 cv e o torque a 1.100 Nm. A ${a('https://www.bovensiepen.com/en/bovensiepen-05-gt/', 'página oficial da Bovensiepen')} informa 589 kW (800 cv), 1.100 Nm, aceleração de 0 a 100 km/h em menos de 3,6 segundos e velocidade máxima de 305 km/h, a mesma do M5.</p>
<h2>Preço e produção</h2>
<p>O preço base na Alemanha é de 198.900 euros, com impostos, e as primeiras entregas estão previstas para o quarto trimestre de 2026 e produção estimada em cerca de 100 unidades por ano. Não há anúncio de venda oficial no Brasil.</p>
<h2>Discreto por escolha</h2>
<p>Como nos antigos Alpina, a proposta é um carro de grande desempenho com visual contido: sem aerofólios grandes, com rodas e acabamento exclusivos e foco em conforto para viagens longas. O 05 GT disputa o mesmo nicho do próprio M5 Touring, com produção menor e mais personalização.</p>`,
    fontes: [
      { url: 'https://www.bmwblog.com/2026/06/14/bovensiepen-05-gt-800-hp-m5-price-specs/', tipo: 'imprensa', confirma: 'Base M5 Touring, 800 cv, preço, entregas no 4º tri, direção da empresa e design de Frank Stephenson.' },
      { url: 'https://www.bovensiepen.com/en/bovensiepen-05-gt/', tipo: 'primária', confirma: '589 kW (800 cv), 1.100 Nm, 0–100 km/h abaixo de 3,6 s, 305 km/h.' },
      { url: 'https://www.auto-motor-und-sport.de/neuheiten/bovensiepen-05-gt-bmw-m5-touring-alternative-aus-buchloe/', tipo: 'imprensa', confirma: 'Base M5 Touring e Buchloe.' },
      { url: 'https://www.autoscout24.de/informieren/news/bovensiepen-05-gt-2026/', tipo: 'imprensa', confirma: 'Preço de 198.900 euros na Alemanha; entregas no fim de 2026.' },
    ],
    evidencias: [
      '"Fundada por Burkard Bovensiepen" → incorreto: Burkard fundou a Alpina e já faleceu; a Bovensiepen é dirigida pelos filhos Andreas e Florian.',
      'Texto original sem potência, preço, base técnica ou datas → acrescentados com fontes.',
      'Expressões "monstro mecânico" e "Esconde um Desempenho Impressionante" retiradas do título e da descrição.',
      'Velocidade máxima corrigida na proposta: 305 km/h, conforme a página oficial da Bovensiepen (a versão anterior desta proposta trazia 306 km/h, valor sem fonte).',
      'Ressalva: produção de cerca de 100 unidades por ano e o modelo anterior (Zagato) vêm de imprensa especializada (BMWBlog, Auto Bild, Carscoops).',
    ],
    nota: 'Correção: a versão anterior afirmava que a Bovensiepen foi fundada por Burkard Bovensiepen. Ele fundou a Alpina; a Bovensiepen é dirigida por seus filhos, Andreas e Florian Bovensiepen. O texto também foi ampliado com dados técnicos e de preço.',
    imagem: {
      atual: 'Postimages (file-0000…7abc…png). Nome típico de imagem gerada por IA; não mostra o carro real; origem e licença não comprovadas.',
      proposta: 'Foto oficial do 05 GT disponibilizada pela Bovensiepen à imprensa.',
      licenca: 'NÃO VERIFICADA. Solicitar à Bovensiepen autorização por escrito ou confirmar os termos da área de imprensa. Até lá, não usar fotos de reportagens de terceiros.',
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
    title: 'Justiça dos EUA mantém ação contra turbinas a gás da xAI e rejeita pedido do governo Trump',
    seoTitle: 'Juíza mantém ação da NAACP contra turbinas a gás da xAI',
    excerpt: 'Em outubro de 2026, uma juíza federal do Mississippi negou o pedido do Departamento de Justiça para encerrar a ação da NAACP contra as turbinas a gás da xAI e, depois, rejeitou o pedido da própria empresa.',
    metaDescription: 'Juíza federal negou em outubro de 2026 os pedidos do governo dos EUA e da xAI para encerrar a ação da NAACP contra as turbinas a gás em Southaven.',
    tags: ['xAI', 'data centers', 'energia', 'meio ambiente', 'Estados Unidos'],
    content: `<p>A ação que questiona as turbinas a gás usadas pela xAI, empresa de inteligência artificial de Elon Musk, para abastecer um data center no Mississippi vai continuar. Em outubro de 2026, a juíza federal Debra Brown, do Distrito Norte do Mississippi, rejeitou primeiro o pedido do Departamento de Justiça dos Estados Unidos (DOJ) para encerrar o caso e, dias depois, o pedido de arquivamento apresentado pela própria xAI.</p>
<h2>O que está em disputa</h2>
<p>A NAACP, organização de direitos civis, processou a xAI na Justiça Federal do Mississippi. A entidade afirma que turbinas a gás instaladas em Southaven, perto da divisa com Memphis, operam sem as licenças de emissão exigidas pela Lei do Ar Limpo (Clean Air Act). As turbinas fornecem energia ao data center Colossus 2, usado pela empresa para treinar e operar seus modelos, incluindo o chatbot Grok. A ação cita 27 turbinas (${a('https://www.utilitydive.com/news/doj-intervenes-xai-data-center-gas-turbine-lawsuit/823267/', 'Utility Dive')}).</p>
<h2>O pedido do governo Trump</h2>
<p>Em junho de 2026, o DOJ pediu para entrar no processo e solicitou seu arquivamento, alegando que o caso afetava a segurança nacional, econômica e energética do país (${a('https://www.aljazeera.com/economy/2026/6/17/trump-administration-seeks-to-halt-air-pollution-lawsuit-against-xai-data', 'Al Jazeera')}). Em 19 de outubro, a juíza aceitou a participação do governo no caso, mas negou o pedido para encerrá-lo. Segundo a ${a('https://earthjustice.org/press/2026/judge-throws-out-u-s-doj-attempt-to-deny-communities-day-in-court-against-musks-company-xai', 'Earthjustice')}, que representa os autores, a decisão afirma que a Corte não considera relevantes para o caso as preocupações de segurança nacional apresentadas pelos Estados Unidos. A decisão foi noticiada pela ${a('https://www.reuters.com/legal/government/us-judge-rejects-trump-administration-bid-block-naacp-lawsuit-against-musks-xai-2026-10-20/', 'Reuters')} e pelo ${a('https://mississippitoday.org/2026/10/21/judge-trump-administration-xai-naacp-lawsuit-southaven/', 'Mississippi Today')}.</p>
<h2>O pedido da xAI</h2>
<p>Em 30 de outubro, a mesma juíza negou o pedido de arquivamento da xAI. A empresa argumentava que as turbinas seriam "fontes móveis", o que as livraria das regras de licenciamento para fontes fixas. A juíza rejeitou o argumento e permitiu que a ação prossiga (${a('https://www.earthjustice.org/press/2026/court-denies-xais-motion-to-dismiss-air-pollution-lawsuit-against-elon-musks-company', 'Earthjustice')}, ${a('https://techcrunch.com/2026/10/31/judge-allows-naacp-lawsuit-over-xai-data-center-pollution-to-move-forward/', 'TechCrunch')}).</p>
<h2>O que ainda não foi decidido</h2>
<p>As decisões de outubro não dizem se a xAI violou a lei; elas apenas mantêm o processo em andamento. Segundo a Earthjustice, a Corte ainda não havia decidido o pedido de liminar da NAACP para impedir o funcionamento das turbinas sem licença. Em paralelo, o órgão ambiental do Mississippi já havia concedido, em março de 2026, uma licença estadual para turbinas permanentes no local, segundo o ${a('https://mississippitoday.org/2026/10/21/judge-trump-administration-xai-naacp-lawsuit-southaven/', 'Mississippi Today')}.</p>
<h2>Por que o caso importa</h2>
<p>Data centers de IA consomem muita energia, e algumas empresas recorrem a geração própria a gás enquanto aguardam conexão à rede elétrica. O caso de Southaven deve indicar se essas usinas precisam passar pelo mesmo licenciamento ambiental de outras fontes de emissão, e se o governo federal pode encerrar ações movidas por comunidades afetadas.</p>`,
    fontes: [
      { url: 'https://www.reuters.com/legal/government/us-judge-rejects-trump-administration-bid-block-naacp-lawsuit-against-musks-xai-2026-10-20/', tipo: 'imprensa (indicada pelo responsável editorial)', confirma: 'Juíza rejeita pedido do governo Trump para encerrar a ação.' },
      { url: 'https://earthjustice.org/press/2026/judge-throws-out-u-s-doj-attempt-to-deny-communities-day-in-court-against-musks-company-xai', tipo: 'parte do processo', confirma: 'Decisão de 19/10/2026; trecho sobre segurança nacional.' },
      { url: 'https://www.earthjustice.org/press/2026/court-denies-xais-motion-to-dismiss-air-pollution-lawsuit-against-elon-musks-company', tipo: 'parte do processo (indicada pelo responsável editorial)', confirma: 'Decisão de 30/10/2026; argumento das fontes móveis; liminar pendente.' },
      { url: 'https://techcrunch.com/2026/10/31/judge-allows-naacp-lawsuit-over-xai-data-center-pollution-to-move-forward/', tipo: 'imprensa', confirma: 'Ação segue após decisão de 30/10.' },
      { url: 'https://mississippitoday.org/2026/10/21/judge-trump-administration-xai-naacp-lawsuit-southaven/', tipo: 'imprensa', confirma: 'Juíza Debra Brown; intervenção aceita e arquivamento negado; licença estadual.' },
      { url: 'https://www.utilitydive.com/news/doj-intervenes-xai-data-center-gas-turbine-lawsuit/823267/', tipo: 'imprensa', confirma: 'Southaven, Colossus 2, 27 turbinas.' },
      { url: 'https://www.aljazeera.com/economy/2026/6/17/trump-administration-seeks-to-halt-air-pollution-lawsuit-against-xai-data', tipo: 'imprensa', confirma: 'Pedido do DOJ em junho de 2026.' },
    ],
    evidencias: [
      'Atualização pedida pelo responsável editorial: decisões de outubro de 2026 (19/10, pedido do DOJ negado; 30/10, pedido da xAI negado).',
      '"Memphis, no Tennessee" → a ação trata de Southaven (Mississippi), que abastece o Colossus 2.',
      '"Mais de 30 turbinas" → a ação cita 27. Reportagens posteriores citam números maiores (até 69); não incluídos por divergirem.',
      'Afirmações sobre posicionamentos da EPA e postagens de Musk no X → sem fonte; removidas.',
      'Datas das decisões: algumas reportagens dão 20/10 para a primeira (data da divulgação); a Earthjustice indica 19/10.',
      'Os links da Reuters e da Earthjustice indicados pelo responsável editorial não puderam ser abertos nesta sessão (rede restrita); o conteúdo foi conferido pelos resumos de busca e por outras fontes que relatam as mesmas decisões.',
      'Pendência: confirmar no PACER/CourtListener se houve decisão sobre a liminar depois de outubro de 2026.',
      'A licença estadual de março de 2026 (41 turbinas permanentes, segundo a imprensa) é mencionada sem o número, que não foi conferido em documento oficial.',
    ],
    nota: 'Atualização: o texto foi atualizado com as decisões de outubro de 2026, que mantiveram a ação contra a xAI. Correção: a versão anterior situava o caso em Memphis (Tennessee) e mencionava "mais de 30 turbinas". A ação trata do data center Colossus 2, abastecido por turbinas em Southaven (Mississippi), e cita 27 turbinas. Também retiramos afirmações sem fonte sobre a EPA e publicações de Elon Musk.',
    imagem: {
      atual: 'Foto de Eduardo Buscariolli no Unsplash, via Postimages; não mostra o local do caso.',
      proposta: 'Manter a foto (imagem genérica de infraestrutura) com crédito correto e legenda que não sugira ser o local do caso.',
      licenca: 'NÃO VERIFICADA. Conferir na página do Unsplash (ID znKUv5-vadk) autor, licença e largura. Licença Unsplash; não é CC0.',
      larguraMinima: 1200,
      alt: 'Instalação industrial com tubulações e chaminés',
      legenda: 'Imagem ilustrativa de instalação industrial; não retrata o data center da xAI.',
      credito: 'Foto: Eduardo Buscariolli/Unsplash',
      observacao: 'Conferir visualmente o conteúdo da foto e ajustar o alt.',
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
<p>A escolha de El Segundo não é casual: a região concentra empresas aeroespaciais e de defesa. A noite foi aberta por Ethan Thornton, fundador e CEO da Mach Industries, empresa de sistemas de defesa, que falou sobre a trajetória da empresa em ${a('https://techcrunch.com/2026/06/21/ethan-thornton-is-trying-to-do-everything-all-at-once', 'entrevista publicada pela TechCrunch')}. A programação completa não foi localizada nas fontes consultadas, por isso esta reportagem não lista outros palestrantes.</p>
<h2>O que isso diz para quem empreende no Brasil</h2>
<p>O interesse de fundos americanos por defesa e por IA que opera máquinas e sensores mostra onde parte do capital de risco está concentrada em 2026. Para startups brasileiras, o sinal é de que investidores pedem aplicações concretas, com clientes e receita, e não apenas modelos de IA genéricos. Quem pretende captar fora do país pode acompanhar esses eventos pela cobertura da TechCrunch, que publica entrevistas gravadas após cada edição.</p>`,
    fontes: [
      { url: 'https://techcrunch.com/events/strictlyvc-los-angeles-2026/', tipo: 'primária (organizador)', confirma: 'Data, local, temas e palestrante de abertura.' },
      { url: 'https://techcrunch.com/2026/06/21/ethan-thornton-is-trying-to-do-everything-all-at-once', tipo: 'primária (organizador)', confirma: 'Participação de Ethan Thornton.' },
    ],
    evidencias: [
      '"StrictlyVC Los Angeles 2025" e "18 de junho de 2025" → o evento foi em 18/06/2026.',
      'Texto em tempo futuro → reescrito no passado, pois o evento já ocorreu.',
      '"Maior Evento de Tech da Costa Oeste" → exagero sem fonte; retirado.',
      'Pipefy e Nuvemshop descritas como startups de IA → classificação incorreta e sem relação com o evento; retiradas.',
      'Erro de digitação "Discussions" no texto → texto reescrito.',
      'Ethan Thornton (Mach Industries) confirmado como palestrante de abertura na página oficial e na reportagem da TechCrunch de 21/06/2026.',
    ],
    nota: 'Correção: a versão anterior informava que o StrictlyVC Los Angeles ocorreria em 18 de junho de 2025. O evento foi realizado em 18 de junho de 2026, em El Segundo (Califórnia). Também retiramos a descrição de "maior evento de tecnologia da Costa Oeste", que não tem fonte.',
    imagem: {
      atual: 'Postimages (file-0000…1744…png). Nome típico de imagem gerada por IA; origem e licença não comprovadas.',
      proposta: 'Ilustração própria (gráfico com data, local e temas do evento) produzida pelo responsável editorial, ou foto oficial do evento com autorização escrita da TechCrunch.',
      licenca: 'NÃO VERIFICADA. Ilustração própria: direitos do FuturoAgora.tech. Foto da TechCrunch: só com autorização.',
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
