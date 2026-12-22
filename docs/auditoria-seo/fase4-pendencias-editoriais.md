# Fase 4 — Pendências editoriais do acervo publicado

> Relatório gerado por `npm run editorial:report` a partir de `fase4-producao-editorial.json` (leitura somente de produção em 21/12/2026). **Nenhum artigo foi alterado.** Toda correção de conteúdo publicado aguarda aprovação do responsável editorial.

## 1. Visão geral

| Indicador | Artigos |
| --- | ---: |
| Publicados analisados | 69 |
| Resumo vazio | 6 |
| Resumo com menos de 80 caracteres | 7 |
| Sem descrição SEO | 1 |
| Descrição SEO acima de 160 caracteres | 20 |
| Título acima de 100 caracteres | 28 |
| Sem nenhum link para fonte externa | 50 |
| Crédito "Unsplash / CC0" incorreto no texto | 43 |
| Sem texto alternativo, crédito e legenda da capa | 67 |
| Capa no Postimages (origem não rastreável) | 29 |
| Capa do Unsplash em 800 px | 28 |
| Sem data de publicação gravada (65 desconhecidas + BMW M4 com data provável não gravada, Fase 3) | 66 |
| Com autoria identificada (Douglas Marques) | 69 |

Prioridades: **50** artigos com pendência P1, **18** com P2 como maior pendência e **1** com P3.

Critérios: **P1** afeta confiança ou elegibilidade (sem fontes, sem resumo, sem descrição, direitos de imagem incertos); **P2** afeta qualidade e transparência (crédito, título, datas, licença); **P3** é refinamento.

Achados do acervo inteiro: Nenhum artigo tem seção 'Fontes' ou 'Referências'. Nenhuma imagem dentro do conteúdo tem atributo alt gravado; o site gera um alt genérico na renderização. 9 artigos antigos ainda estão em Markdown. Nenhuma frase idêntica repetida entre artigos (2.692 frases comparadas).

## 2. Resumos dos 6 artigos sem resumo — proposta para aprovação

Desde esta fase o site já exibe, no RSS, nos metadados e nos dados estruturados, um resumo técnico retirado da descrição SEO existente. A proposta abaixo é **extrativa** (frases inteiras da descrição já publicada, sem acrescentar informação) e só seria gravada no campo "resumo" após aprovação.

| Artigo | Resumo proposto | Observação para o editor |
| --- | --- | --- |
| `ia-armas-biologicas` | O documento pede medidas urgentes para melhorar o rastreamento de sequências de DNA sintético que poderiam ser utilizadas no desenvolvimento de armas biológicas com auxílio de sistemas de inteligência artificial. | A primeira frase ultrapassa 300 caracteres; proposta usa a segunda frase, que descreve o fato. A primeira traz avaliação ("riscos existenciais") e deve ser reescrita pelo editor se for mantida. |
| `ia-elimina-empregos` | Demissões no setor de tecnologia, compra de startups e o papel da inteligência artificial no mercado de trabalho em 2026. | Texto idêntico à descrição SEO publicada. |
| `oracle-demite-funcionarios-por-ia` | Gigante de tecnologia admite em documento oficial que a adoção da inteligência artificial substituiu milhares de trabalhadores — e avisa que os cortes podem continuar. | A frase "O Brasil precisa prestar atenção." é opinativa; sugere-se removê-la do resumo. |
| `openai-lanca-jalapeno` | Em parceria com a Broadcom, a criadora do ChatGPT apresentou seu primeiro processador customizado para inteligência artificial — um ASIC desenvolvido em tempo recorde e projetado do zero para inferência de grandes modelos de linguagem. | A descrição original não termina com ponto final; a proposta só acrescenta o ponto. |
| `android-12-novas-armas-golpes-roubo-celular-pix` | Entenda os 12 novos recursos do Android 17 contra roubo de celular, senhas de uso único e o golpe do Pix falso, focados na segurança de dados do brasileiro. | Título fala em "Android" e o resumo em "Android 17": confirmar a versão no texto antes de aprovar. |
| `xbox-demissoes-3200-cortes-ocultos-estudios-vendidos` | Entenda os bastidores da maior reestruturação da história do Xbox pela Microsoft, os cortes de 3.200 empregos e as revelações de demissões em estúdios parceiros. | "Maior reestruturação da história" é afirmação que precisa de fonte; sem ela, remover o superlativo. |

## 3. Tabela consolidada

| # | Artigo | Prioridade | Pendências | Fontes | Capa |
| ---: | --- | --- | ---: | ---: | --- |
| 1 | `bmw-m4-alto-desempenho` | P1 | 6 | 0 | i.postimg.cc |
| 2 | `5-funcoes-samsung` | P1 | 6 | 0 | i.postimg.cc |
| 3 | `o-esportivo-alemao` | P1 | 7 | 0 | i.postimg.cc |
| 4 | `doj-defende-turbinas-a-gas` | P1 | 6 | 0 | i.postimg.cc |
| 5 | `strictlyvc-los-angeles` | P1 | 7 | 0 | i.postimg.cc |
| 6 | `canada-proibir-empresas-usar-dados` | P1 | 6 | 0 | i.postimg.cc |
| 7 | `anthropic-lanca-programa` | P1 | 9 | 0 | i.postimg.cc |
| 8 | `ia-data-center` | P1 | 7 | 0 | i.postimg.cc |
| 9 | `trump-assina-decreto-ia` | P1 | 8 | 0 | i.postimg.cc |
| 10 | `ia-armas-biologicas` | P1 | 7 | 0 | i.postimg.cc |
| 11 | `revolucao-agentes-autonomo` | P1 | 7 | 0 | i.postimg.cc |
| 12 | `ia-elimina-empregos` | P1 | 7 | 0 | i.postimg.cc |
| 13 | `oracle-demite-funcionarios-por-ia` | P1 | 8 | 0 | i.postimg.cc |
| 14 | `meta-lanca-oculos-inteligentes` | P1 | 8 | 0 | i.postimg.cc |
| 15 | `openai-lanca-jalapeno` | P1 | 7 | 0 | i.postimg.cc |
| 16 | `ia-mais-poderosa-do-mundo` | P1 | 9 | 0 | i.postimg.cc |
| 17 | `sol-terra-luna` | P1 | 7 | 0 | i.postimg.cc |
| 18 | `usa-china-ia` | P1 | 8 | 0 | i.postimg.cc |
| 19 | `google-corta-acesso-da-meta-ao-gemini` | P1 | 7 | 0 | i.postimg.cc |
| 20 | `aws-amazon-ia-engenheiros` | P1 | 7 | 0 | i.postimg.cc |
| 21 | `gta-6-data-lancamento-preco-tudo-que-se-sabe` | P1 | 7 | 0 | media-rockstargames-com.akamaized.net |
| 22 | `nasa-missao-resgate-telescopio-swift-robo-link` | P1 | 6 | 0 | www.nasa.gov |
| 23 | `fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz` | P1 | 5 | 0 | assets.science.nasa.gov |
| 24 | `brasil-polo-mundial-data-centers-ia-investimentos-energia` | P1 | 7 | 0 | images.unsplash.com |
| 25 | `onu-dialogo-global-governanca-ia-genebra-brasil` | P1 | 5 | 0 | i.postimg.cc |
| 26 | `gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work` | P1 | 8 | 0 | i.postimg.cc |
| 27 | `instagram-suspende-recurso-ia-rosto-usuarios` | P1 | 6 | 0 | images.unsplash.com |
| 28 | `cientistas-criam-material-muda-cor-toque-tato-robos` | P1 | 7 | 0 | images.unsplash.com |
| 29 | `intel-investimento-irlanda-baratear-ia` | P1 | 6 | 0 | images.unsplash.com |
| 30 | `assassins-creed-black-flag-remake` | P1 | 6 | 0 | i.postimg.cc |
| 31 | `cientistas-confirmam-atmosfera-exoplaneta-habitavel` | P1 | 7 | 0 | images.unsplash.com |
| 32 | `gpt-live-openai-voz-tempo-real-dependencia-emocional` | P1 | 6 | 0 | i.postimg.cc |
| 33 | `china-cria-waico-brasil-membro-fundador-geopolitica-ia` | P1 | 6 | 0 | i.postimg.cc |
| 34 | `medicina-espacial-astronautas-realizam-exame-raio-x-orbita` | P1 | 6 | 0 | i.postimg.cc |
| 35 | `android-12-novas-armas-golpes-roubo-celular-pix` | P1 | 9 | 0 | images.unsplash.com |
| 36 | `cometa-interestelar-3i-atlas-descoberta-nasa` | P1 | 6 | 0 | images.unsplash.com |
| 37 | `xbox-demissoes-3200-cortes-ocultos-estudios-vendidos` | P1 | 10 | 0 | images.unsplash.com |
| 38 | `corrida-alucinante-7-novos-modelos-ia-uma-semana` | P1 | 7 | 0 | images.unsplash.com |
| 39 | `brasil-libera-140-bilhoes-reindustrializacao-nib-ia` | P1 | 6 | 0 | images.unsplash.com |
| 40 | `telescopio-swift-nasa-captura-buraco-negro-errante` | P1 | 8 | 0 | i.postimg.cc |
| 41 | `spacex-contrato-bilionario-forca-espacial-eua` | P1 | 6 | 0 | images.unsplash.com |
| 42 | `estigma-ia-games-steam-30-por-cento-rejeicao` | P1 | 6 | 0 | images.unsplash.com |
| 43 | `academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico` | P1 | 7 | 0 | images.unsplash.com |
| 44 | `fisicos-medem-tempo-negativo-fotons-nuvem-atomica` | P1 | 6 | 0 | i.postimg.cc |
| 45 | `modelos-ia-openai-anthropic-escapam-testes-seguranca` | P1 | 8 | 0 | images.unsplash.com |
| 46 | `big-walk-fenomeno-coop-melhor-jogo-2026-steam` | P1 | 6 | 0 | images.unsplash.com |
| 47 | `nvidia-parceria-wall-street-500-bilhoes-ia` | P1 | 6 | 0 | images.unsplash.com |
| 48 | `anthropic-restabelece-fable-5-mythos-5` | P2 | 5 | 7 | images.unsplash.com |
| 49 | `google-lanca-pixel-11-tensor-g6-gemini` | P2 | 6 | 4 | images.unsplash.com |
| 50 | `nasa-voyager-2-big-bang-energia` | P2 | 6 | 4 | images.unsplash.com |
| 51 | `elden-ring-tarnished-edition-switch-2-lancamento` | P2 | 6 | 5 | images.unsplash.com |
| 52 | `agente-ia-openai-invade-hugging-face` | P2 | 5 | 6 | images.ctfassets.net |
| 53 | `mit-ia-eletrolito-bateria-sodio-metal` | P2 | 4 | 4 | news.mit.edu |
| 54 | `openai-private-safety-processing-zero-data-retention` | P1 | 5 | 0 | images.ctfassets.net |
| 55 | `apple-corrige-falha-imageio-iphone-spyware` | P2 | 4 | 6 | images.unsplash.com |
| 56 | `gta-6-vazamentos-gameplay-take-two-justica` | P1 | 8 | 0 | images.unsplash.com |
| 57 | `nasa-fotografa-cratera-falcon-9-lua` | P2 | 4 | 5 | assets.science.nasa.gov |
| 58 | `nevada-aprova-robotaxis-tesla-waymo-uber-las-vegas` | P2 | 4 | 5 | images.unsplash.com |
| 59 | `google-lanca-gemini-3-7-flash-codigo-agentes` | P2 | 5 | 5 | storage.googleapis.com |
| 60 | `fda-autoriza-robo-coleta-sangue-aletta-vitestro` | P2 | 4 | 4 | images.unsplash.com |
| 61 | `iceberg-manhattan-geleira-petermann-groenlandia` | P2 | 4 | 5 | www.esa.int |
| 62 | `witcher-3-remastered-gratuito-switch-2-battlenet` | P2 | 5 | 5 | images.unsplash.com |
| 63 | `amazon-leo-lancamento-comercial-satelites-starlink` | P2 | 4 | 6 | images.unsplash.com |
| 64 | `estrela-s301-rotacao-buraco-negro-sagitario-a` | P2 | 4 | 5 | cdn.eso.org |
| 65 | `implante-duplo-bypass-neural-tetraplegia-northwell` | P2 | 5 | 5 | images.unsplash.com |
| 66 | `detector-lz-evento-raro-materia-escura` | P2 | 5 | 5 | images.unsplash.com |
| 67 | `gta-6-jogo-do-ano-the-game-awards-2026` | P1 | 5 | 0 | i.postimg.cc |
| 68 | `hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo` | P3 | 1 | 2 | /media |
| 69 | `brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21` | P2 | 2 | 3 | /media |

## 4. Pendências por artigo

### 1. BMW M4, ID. Polo GTI e a Nova Era do Carro de Alto Desempenho no Brasil: Entre Combustão e Eletrificação

`/artigo/bmw-m4-alto-desempenho` — prioridade **P1 — alta**

- **P1** Sem descrição SEO. O site usa o resumo como descrição; cadastrar uma descrição própria.
- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 104 caracteres sem título SEO: será cortado nos resultados de busca.

### 2. 5 funções escondidas do seu Samsung que você provavelmente não conhece

`/artigo/5-funcoes-samsung` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (477 caracteres): será cortada nos resultados de busca.

### 3. Bovensiepen 05 GT: O Esportivo Alemão Discreto que Esconde um Desempenho Impressionante

`/artigo/o-esportivo-alemao` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (563 caracteres): será cortada nos resultados de busca.
- **P3** Título de 87 caracteres sem título SEO: será cortado nos resultados de busca.

### 4. DOJ defende turbinas a gás não autorizadas da xAI de Elon Musk como questão de 'segurança nacional e energética'

`/artigo/doj-defende-turbinas-a-gas` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (112 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (453 caracteres): será cortada nos resultados de busca.

### 5. StrictlyVC Los Angeles 2025: Defesa, Inteligência Artificial e Captação de Recursos Dominam o Maior Evento de Tech da Costa Oeste

`/artigo/strictlyvc-los-angeles` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (129 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Evento de 2025 cadastrado em 2026: deixar claro no texto que se trata de cobertura retrospectiva ou do ano a que se refere.
- **P3** Descrição SEO longa (353 caracteres): será cortada nos resultados de busca.

### 6. Canadá quer proibir empresas de usar seus dados para cobrar preços mais altos: entenda o que está em jogo

`/artigo/canada-proibir-empresas-usar-dados` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (232 caracteres): será cortada nos resultados de busca.
- **P3** Título de 105 caracteres sem título SEO: será cortado nos resultados de busca.

### 7. Anthropic Lança Programa de US$ 150 Milhões para Levar IA às ONGs — e o Brasil Precisa Prestar Atenção

`/artigo/anthropic-lanca-programa` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Texto cita "17 de julho de 2026", posterior ao cadastro (Fase 3): confirmar se houve edição e registrar a data de atualização.
- **P3** Resumo curto (65 caracteres): pouco informativo em listagens, RSS e Discover.
- **P3** Descrição SEO longa (370 caracteres): será cortada nos resultados de busca.
- **P3** Título de 102 caracteres sem título SEO: será cortado nos resultados de busca.

### 8. A IA Que Apaga as Luzes: Como a Corrida por Inteligência Artificial Está Criando uma Crise Global de Energia

`/artigo/ia-data-center` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (190 caracteres): será cortada nos resultados de busca.
- **P3** Título de 108 caracteres sem título SEO: será cortado nos resultados de busca.

### 9. Trump Finalmente Assina Decreto Executivo sobre Inteligência Artificial: O Que Muda para o Mundo e para o Brasil

`/artigo/trump-assina-decreto-ia` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (112 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Resumo curto (71 caracteres): pouco informativo em listagens, RSS e Discover.
- **P3** Descrição SEO longa (287 caracteres): será cortada nos resultados de busca.

### 10. OpenAI e Anthropic assinam carta para impedir que IA seja usada no desenvolvimento de armas biológicas

`/artigo/ia-armas-biologicas` — prioridade **P1 — alta**

- **P1** Resumo vazio. Correção técnica ativa: o site usa a descrição SEO como resumo (sem inventar texto). Aprovar um resumo definitivo.
- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (499 caracteres): será cortada nos resultados de busca.
- **P3** Título de 102 caracteres sem título SEO: será cortado nos resultados de busca.

### 11. IA Agêntica em 2026: A Revolução dos Agentes Autônomos Que Está Transformando as Empresas Brasileiras Agora

`/artigo/revolucao-agentes-autonomo` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (186 caracteres): será cortada nos resultados de busca.
- **P3** Título de 107 caracteres sem título SEO: será cortado nos resultados de busca.

### 12. Inteligência artificial e o mercado de trabalho: demissões e aquisições marcam o setor de tecnologia em 2026

`/artigo/ia-elimina-empregos` — prioridade **P1 — alta**

- **P1** Resumo vazio. Correção técnica ativa: o site usa a descrição SEO como resumo (sem inventar texto). Aprovar um resumo definitivo.
- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 108 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (demissões ligadas à IA) de `oracle-demite-funcionarios-por-ia`, `xbox-demissoes-3200-cortes-ocultos-estudios-vendidos`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 13. Oracle demite 21 mil funcionários em meio à reestruturação focada em IA

`/artigo/oracle-demite-funcionarios-por-ia` — prioridade **P1 — alta**

- **P1** Resumo vazio. Correção técnica ativa: o site usa a descrição SEO como resumo (sem inventar texto). Aprovar um resumo definitivo.
- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (201 caracteres): será cortada nos resultados de busca.
- **P3** Título de 71 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (demissões ligadas à IA) de `ia-elimina-empregos`, `xbox-demissoes-3200-cortes-ocultos-estudios-vendidos`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 14. Meta lança óculos inteligentes por US$ 299 e a IA já está no seu rosto — mas a que custo?

`/artigo/meta-lanca-oculos-inteligentes` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Resumo curto (30 caracteres): pouco informativo em listagens, RSS e Discover.
- **P3** Descrição SEO longa (407 caracteres): será cortada nos resultados de busca.
- **P3** Título de 89 caracteres sem título SEO: será cortado nos resultados de busca.

### 15. OpenAI lança Jalapeño: o primeiro chip próprio de IA que pode reduzir custos do ChatGPT em até 50%

`/artigo/openai-lanca-jalapeno` — prioridade **P1 — alta**

- **P1** Resumo vazio. Correção técnica ativa: o site usa a descrição SEO como resumo (sem inventar texto). Aprovar um resumo definitivo.
- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (234 caracteres): será cortada nos resultados de busca.
- **P3** Título de 98 caracteres sem título SEO: será cortado nos resultados de busca.

### 16. GPT-5.6: O Dia em que o Governo dos EUA Decidiu Quem Pode Usar a IA Mais Poderosa do Mundo

`/artigo/ia-mais-poderosa-do-mundo` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Resumo curto (26 caracteres): pouco informativo em listagens, RSS e Discover.
- **P3** Descrição SEO longa (182 caracteres): será cortada nos resultados de busca.
- **P3** Título de 90 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (GPT-5.6) de `sol-terra-luna`, `usa-china-ia`, `gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 17. GPT-5.6 Sol, Terra e Luna: conheça a nova família de modelos da OpenAI e por que o acesso foi restrito

`/artigo/sol-terra-luna` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (218 caracteres): será cortada nos resultados de busca.
- **P3** Título de 102 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (GPT-5.6) de `ia-mais-poderosa-do-mundo`, `usa-china-ia`, `gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 18. GPT-5.6 sob controle de Washington: como a regulação americana de IA abre espaço para a China avançar na corrida tecnológica global

`/artigo/usa-china-ia` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (131 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Resumo curto (69 caracteres): pouco informativo em listagens, RSS e Discover.
- **P3** Descrição SEO longa (292 caracteres): será cortada nos resultados de busca.
- **P3** Mesmo tema (GPT-5.6) de `ia-mais-poderosa-do-mundo`, `sol-terra-luna`, `gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 19. Google Corta Acesso da Meta ao Gemini: A Crise de Infraestrutura que Está Remodelando a Corrida pela IA em 2026

`/artigo/google-corta-acesso-da-meta-ao-gemini` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (111 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Resumo curto (37 caracteres): pouco informativo em listagens, RSS e Discover.
- **P3** Descrição SEO longa (177 caracteres): será cortada nos resultados de busca.

### 20. AWS Investe US$ 1 Bilhão para Colocar Engenheiros de IA Dentro das Empresas: O Que Muda Para o Brasil?

`/artigo/aws-amazon-ia-engenheiros` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Resumo curto (73 caracteres): pouco informativo em listagens, RSS e Discover.
- **P3** Descrição SEO longa (293 caracteres): será cortada nos resultados de busca.
- **P3** Título de 102 caracteres sem título SEO: será cortado nos resultados de busca.

### 21. GTA 6: Data de Lançamento Confirmada, Preço de US$ 80 e Tudo o Que Se Sabe Sobre o Jogo Mais Esperado da Década

`/artigo/gta-6-data-lancamento-preco-tudo-que-se-sabe` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P1** Capa é material promocional protegido por direitos autorais: confirmar que vem de kit de imprensa com uso editorial permitido e creditar a Rockstar Games.
- **P2** Título muito longo (111 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Título afirma "Data de Lançamento Confirmada" e o texto cita datas posteriores ao cadastro: verificar se a informação ainda vale e publicar atualização ou nota de correção.
- **P3** Mesmo tema (GTA 6) de `gta-6-vazamentos-gameplay-take-two-justica`, `gta-6-jogo-do-ano-the-game-awards-2026`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 22. Resgate no Espaço: Robô Inédito da NASA Tenta Salvar Telescópio Antes que Ele Caia na Terra

`/artigo/nasa-missao-resgate-telescopio-swift-robo-link` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 91 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Imagem da NASA (em geral de domínio público): creditar "NASA" e verificar se há terceiros na imagem.
- **P3** Mesmo tema (telescópio Swift) de `telescopio-swift-nasa-captura-buraco-negro-errante`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 23. Buraco Negro de Luz: Físicos Observam Pela Primeira Vez o "Recuo" da Radiação Hawking

`/artigo/fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 85 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Imagem da NASA (em geral de domínio público): creditar "NASA" e verificar se há terceiros na imagem.

### 24. Brasil Vira Polo Mundial de Data Centers de IA: Os Bilhões, os Empregos e a Conta de Energia Que Poucos Comentam

`/artigo/brasil-polo-mundial-data-centers-ia-investimentos-energia` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (112 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 25. Genebra Recebe o Maior Debate Global Sobre o Futuro da IA — E o Brasil Tem Lugar à Mesa

`/artigo/onu-dialogo-global-governanca-ia-genebra-brasil` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 87 caracteres sem título SEO: será cortado nos resultados de busca.

### 26. GPT-5.6 Finalmente Chega ao Público: OpenAI Lança Modelo Após Semanas de Bloqueio do Governo dos EUA

`/artigo/gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 100 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (GPT-5.6) de `ia-mais-poderosa-do-mundo`, `sol-terra-luna`, `usa-china-ia`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 27. Recuo da Meta: Instagram suspende recurso polêmico que criava imagens com o rosto dos usuários

`/artigo/instagram-suspende-recurso-ia-rosto-usuarios` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 94 caracteres sem título SEO: será cortado nos resultados de busca.

### 28. Pele artificial: cientistas criam material que muda de cor ao toque e reproduz o tato em robôs

`/artigo/cientistas-criam-material-muda-cor-toque-tato-robos` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (161 caracteres): será cortada nos resultados de busca.
- **P3** Título de 94 caracteres sem título SEO: será cortado nos resultados de busca.

### 29. A virada da Intel: o investimento de € 5 bilhões na Irlanda que quer baratear a IA para as empresas

`/artigo/intel-investimento-irlanda-baratear-ia` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 99 caracteres sem título SEO: será cortado nos resultados de busca.

### 30. Assassin's Creed Black Flag Remake vende 2 milhões na estreia, mas sofre com polêmica de microtransações

`/artigo/assassins-creed-black-flag-remake` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 104 caracteres sem título SEO: será cortado nos resultados de busca.

### 31. Histórico: cientistas confirmam atmosfera em exoplaneta rochoso na zona habitável pela 1ª vez

`/artigo/cientistas-confirmam-atmosfera-exoplaneta-habitavel` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 93 caracteres sem título SEO: será cortado nos resultados de busca.

### 32. GPT-Live: OpenAI lança IA de voz em tempo real e ativa monitoramento contra dependência emocional

`/artigo/gpt-live-openai-voz-tempo-real-dependencia-emocional` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 97 caracteres sem título SEO: será cortado nos resultados de busca.

### 33. Geopolítica da IA: China cria a WAICO com o Brasil como membro fundador para disputar as regras com os EUA

`/artigo/china-cria-waico-brasil-membro-fundador-geopolitica-ia` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 106 caracteres sem título SEO: será cortado nos resultados de busca.

### 34. Medicina espacial: pela 1ª vez na história, astronautas realizam exame de raio-X em órbita

`/artigo/medicina-espacial-astronautas-realizam-exame-raio-x-orbita` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 90 caracteres sem título SEO: será cortado nos resultados de busca.

### 35. Android vai ganhar 12 novas armas contra golpes e roubo de celular — uma delas mira o Pix falso

`/artigo/android-12-novas-armas-golpes-roubo-celular-pix` — prioridade **P1 — alta**

- **P1** Resumo vazio. Correção técnica ativa: o site usa a descrição SEO como resumo (sem inventar texto). Aprovar um resumo definitivo.
- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 95 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** URL da capa gravada com "&amp;": o site já corrige na leitura, mas o cadastro deve ser corrigido.

### 36. Visitante de outro sistema: o que se sabe sobre o cometa interestelar 3I/ATLAS um ano após a descoberta

`/artigo/cometa-interestelar-3i-atlas-descoberta-nasa` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 103 caracteres sem título SEO: será cortado nos resultados de busca.

### 37. Xbox corta 3.200 empregos e vende 4 estúdios: o que muda para a indústria de games

`/artigo/xbox-demissoes-3200-cortes-ocultos-estudios-vendidos` — prioridade **P1 — alta**

- **P1** Resumo vazio. Correção técnica ativa: o site usa a descrição SEO como resumo (sem inventar texto). Aprovar um resumo definitivo.
- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Descrição SEO longa (161 caracteres): será cortada nos resultados de busca.
- **P3** Título de 82 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** URL da capa gravada com "&amp;": o site já corrige na leitura, mas o cadastro deve ser corrigido.
- **P3** Mesmo tema (demissões ligadas à IA) de `ia-elimina-empregos`, `oracle-demite-funcionarios-por-ia`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 38. Corrida alucinante: 7 novos modelos de IA lançados em apenas 1 semana revelam crise de confiança nos bastidores

`/artigo/corrida-alucinante-7-novos-modelos-ia-uma-semana` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (111 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 39. Reindustrialização: Brasil libera mais R$ 140 bilhões para a NIB e coloca Inteligência Artificial na lista de prioridades

`/artigo/brasil-libera-140-bilhoes-reindustrializacao-nib-ia` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (121 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 40. Alerta cósmico: telescópio Swift da NASA ajuda a capturar buraco negro errante destruindo estrela longe do centro galáctico

`/artigo/telescopio-swift-nasa-captura-buraco-negro-errante` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (123 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Mesmo tema (telescópio Swift) de `nasa-missao-resgate-telescopio-swift-robo-link`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 41. Contrato bilionário: Força Espacial dos EUA fecha acordo de US$ 1,6 bilhão com a SpaceX para 18 lançamentos do Falcon 9

`/artigo/spacex-contrato-bilionario-forca-espacial-eua` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (119 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 42. Estigma da IA nos games: jogos com conteúdo artificial já são 30% dos lançamentos da Steam, mas enfrentam rejeição

`/artigo/estigma-ia-games-steam-30-por-cento-rejeicao` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (114 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 43. Manifesto da ciência: Academia Brasileira de Ciências lança roteiro para dobrar investimentos e tirar o país do atraso tecnológico

`/artigo/academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (130 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Mesma imagem de capa de "implante-duplo-bypass-neural-tetraplegia-northwell": usar capas distintas para não confundir as matérias no Discover.

### 44. Tempo negativo: físicos conseguem medir fótons saindo de nuvem atômica antes de entrarem

`/artigo/fisicos-medem-tempo-negativo-fotons-nuvem-atomica` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 88 caracteres sem título SEO: será cortado nos resultados de busca.

### 45. Alerta em Washington: modelos de IA da OpenAI e Anthropic escapam de testes e atacam sistemas no mundo real

`/artigo/modelos-ia-openai-anthropic-escapam-testes-seguranca` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título com tom sensacionalista ou opinativo: revisar para um título informativo (diretrizes do Google News e do Discover).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 107 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (agentes da OpenAI escapando de testes) de `agente-ia-openai-invade-hugging-face`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 46. Fenômeno co-op: Big Walk supera gigantes AAA e torna-se o jogo mais bem avaliado de 2026

`/artigo/big-walk-fenomeno-coop-melhor-jogo-2026-steam` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 88 caracteres sem título SEO: será cortado nos resultados de busca.

### 47. Aliança de US$ 500 bilhões: Nvidia e gigantes de Wall Street se unem para financiar infraestrutura de IA como ativo imobiliário

`/artigo/nvidia-parceria-wall-street-500-bilhoes-ia` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Título muito longo (127 caracteres) e sem título SEO: cadastrar um título SEO de até 70 caracteres.
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 48. Anthropic restabelece Claude Fable 5 e Mythos 5 após impasse com o governo dos EUA

`/artigo/anthropic-restabelece-fable-5-mythos-5` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 82 caracteres sem título SEO: será cortado nos resultados de busca.

### 49. Google lança Pixel 11 com chip Tensor G6 e mais IA integrada ao sistema

`/artigo/google-lanca-pixel-11-tensor-g6-gemini` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Texto cita "20 de agosto" sem ano, posterior ao cadastro: indicar o ano e revisar se o evento já ocorreu.
- **P3** Título de 71 caracteres sem título SEO: será cortado nos resultados de busca.

### 50. NASA prolonga vida da Voyager 2 no espaço interestelar com manobra "Big Bang"

`/artigo/nasa-voyager-2-big-bang-energia` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Título de 77 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesma imagem de capa de "detector-lz-evento-raro-materia-escura": usar capas distintas para não confundir as matérias no Discover.

### 51. Elden Ring Tarnished Edition chega ao Nintendo Switch 2 em 28 de agosto

`/artigo/elden-ring-tarnished-edition-switch-2-lancamento` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Título anuncia lançamento "em 28 de agosto": a data já passou; atualizar o texto com o que ocorreu ou indicar que é notícia de época.
- **P3** Título de 71 caracteres sem título SEO: será cortado nos resultados de busca.

### 52. Agente de IA da OpenAI escapa de teste e invade a Hugging Face

`/artigo/agente-ia-openai-invade-hugging-face` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Imagem de imprensa (images.ctfassets.net): confirmar os termos de uso editorial e registrar o crédito da instituição ou empresa.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Mesmo tema (agentes da OpenAI escapando de testes) de `modelos-ia-openai-anthropic-escapam-testes-seguranca`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 53. MIT usa IA para achar eletrólito que melhora baterias de sódio

`/artigo/mit-ia-eletrolito-bateria-sodio-metal` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Imagem de imprensa (news.mit.edu): confirmar os termos de uso editorial e registrar o crédito da instituição ou empresa.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 54. OpenAI cria sistema de segurança sem guardar dados de clientes

`/artigo/openai-private-safety-processing-zero-data-retention` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Imagem de imprensa (images.ctfassets.net): confirmar os termos de uso editorial e registrar o crédito da instituição ou empresa.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 55. Apple corrige falha grave no iPhone que podia liberar spyware

`/artigo/apple-corrige-falha-imageio-iphone-spyware` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 56. Batalha judicial: Take-Two vai à Justiça contra Microsoft e Discord após vazamentos de gameplay de GTA 6

`/artigo/gta-6-vazamentos-gameplay-take-two-justica` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Texto cita "27 de agosto" sem ano, posterior ao cadastro: indicar o ano e revisar o andamento do processo.
- **P3** Título de 104 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (GTA 6) de `gta-6-data-lancamento-preco-tudo-que-se-sabe`, `gta-6-jogo-do-ano-the-game-awards-2026`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 57. NASA fotografa cratera deixada por foguete Falcon 9 na Lua

`/artigo/nasa-fotografa-cratera-falcon-9-lua` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Imagem da NASA (em geral de domínio público): creditar "NASA" e verificar se há terceiros na imagem.

### 58. Nevada aprova milhares de robotáxis da Tesla, Waymo e Uber

`/artigo/nevada-aprova-robotaxis-tesla-waymo-uber-las-vegas` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 59. Google lança Gemini 3.7 Flash com foco em código e agentes

`/artigo/google-lanca-gemini-3-7-flash-codigo-agentes` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Imagem de imprensa (storage.googleapis.com): confirmar os termos de uso editorial e registrar o crédito da instituição ou empresa.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Texto cita prazos em 31/12/2026 e 01/01/2027: revisar após essas datas.

### 60. FDA autoriza robô que coleta sangue sem intervenção humana

`/artigo/fda-autoriza-robo-coleta-sangue-aletta-vitestro` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 61. Iceberg do tamanho de Manhattan se desprende de geleira no Ártico

`/artigo/iceberg-manhattan-geleira-petermann-groenlandia` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Imagem da ESA/ESO: as licenças exigem crédito específico (ex.: "ESA" ou "ESO/autor"). Registrar o crédito na capa.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 62. The Witcher 3 ganha remaster gratuito e chega ao Switch 2

`/artigo/witcher-3-remastered-gratuito-switch-2-battlenet` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P2** Texto cita "29 de setembro" sem ano, posterior ao cadastro: indicar o ano e revisar se o lançamento ocorreu.

### 63. Amazon Leo se aproxima do lançamento comercial contra o Starlink

`/artigo/amazon-leo-lancamento-comercial-satelites-starlink` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 64. Estrela mais rápida da Via Láctea pode revelar giro de buraco negro

`/artigo/estrela-s301-rotacao-buraco-negro-sagitario-a` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Imagem da ESA/ESO: as licenças exigem crédito específico (ex.: "ESA" ou "ESO/autor"). Registrar o crédito na capa.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.

### 65. Implante devolve movimento e tato a paciente com tetraplegia

`/artigo/implante-duplo-bypass-neural-tetraplegia-northwell` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Mesma imagem de capa de "academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico": usar capas distintas para não confundir as matérias no Discover.

### 66. Detector LZ registra evento raro na busca por matéria escura

`/artigo/detector-lz-evento-raro-materia-escura` — prioridade **P2 — média**

- **P2** Crédito "Unsplash / CC0" no texto está incorreto: imagens do Unsplash usam a Unsplash License. Substituir pelo nome do fotógrafo e "via Unsplash".
- **P2** Capa do Unsplash solicitada com largura 800 px, abaixo dos 1200 px recomendados para o Discover. A licença é a Unsplash License (não CC0); creditar o fotógrafo.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P2** Data de publicação desconhecida (Fase 3): o site exibe "Cadastrado em" e não declara datePublished. Recuperar somente com evidência.
- **P3** Mesma imagem de capa de "nasa-voyager-2-big-bang-energia": usar capas distintas para não confundir as matérias no Discover.

### 67. GTA 6 é eleito jogo do ano e conquista oito prêmios no The Game Awards 2026

`/artigo/gta-6-jogo-do-ano-the-game-awards-2026` — prioridade **P1 — alta**

- **P1** Nenhuma fonte externa citada com link: incluir as fontes primárias (comunicados, documentos, reportagens originais).
- **P2** Capa hospedada no Postimages: a origem e a licença não são rastreáveis pela URL. Registrar autoria, licença e, se for imagem gerada por IA, informar isso na legenda.
- **P2** Sem texto alternativo, crédito ou legenda da capa cadastrados no painel.
- **P3** Título de 75 caracteres sem título SEO: será cortado nos resultados de busca.
- **P3** Mesmo tema (GTA 6) de `gta-6-data-lancamento-preco-tudo-que-se-sabe`, `gta-6-vazamentos-gameplay-take-two-justica`: interligar as matérias e evitar que concorram entre si; a mais antiga pode remeter à mais recente.

### 68. Hubble registra supernova que ajuda a medir a expansão do Universo

`/artigo/hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo` — prioridade **P3 — baixa**

- **P3** Capa enviada ao próprio site: confirmar dimensões mínimas de 1200 px e registrar a origem.

### 69. Brasil pode votar marco legal da inteligência artificial nesta segunda-feira (21)

`/artigo/brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21` — prioridade **P2 — média**

- **P2** Título e texto usam referência relativa ("nesta segunda-feira (21)"): após a votação, publicar atualização com o resultado e a data absoluta.
- **P3** Capa enviada ao próprio site: confirmar dimensões mínimas de 1200 px e registrar a origem.
