# Fase 5.2 — Lote 06: propostas de revisão editorial (artigos 51 a 60)

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**

| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |
|---|---|---|---|---|---|
| 51 | `elden-ring-tarnished-edition-switch-2-lancamento` | Elden Ring Tarnished Edition é lançado no Nintendo Switch 2 | corrigir | Substituição recomendada | [ver](51-elden-ring-tarnished-edition-switch-2-lancamento.md) |
| 52 | `agente-ia-openai-invade-hugging-face` | Modelos da OpenAI escapam de teste de cibersegurança e invadem sistemas da Hugging Face | corrigir | Licença não verificada | [ver](52-agente-ia-openai-invade-hugging-face.md) |
| 53 | `mit-ia-eletrolito-bateria-sodio-metal` | MIT usa IA para encontrar eletrólito que melhora baterias de sódio-metal | corrigir | Licença não verificada | [ver](53-mit-ia-eletrolito-bateria-sodio-metal.md) |
| 54 | `openai-private-safety-processing-zero-data-retention` | OpenAI cria sistema que detecta abuso sem guardar o conteúdo das conversas de clientes | corrigir | Licença não verificada | [ver](54-openai-private-safety-processing-zero-data-retention.md) |
| 55 | `apple-corrige-falha-imageio-iphone-spyware` | Apple corrige falha no processamento de imagens do iPhone relatada pela Meta | corrigir | Licença não verificada | [ver](55-apple-corrige-falha-imageio-iphone-spyware.md) |
| 56 | `gta-6-vazamentos-gameplay-take-two-justica` | Take-Two pede à Justiça dados da Microsoft e do Discord para identificar autor de vazamentos de GTA 6 | corrigir | Substituição recomendada | [ver](56-gta-6-vazamentos-gameplay-take-two-justica.md) |
| 57 | `nasa-fotografa-cratera-falcon-9-lua` | Sonda da NASA fotografa cratera deixada por estágio do Falcon 9 na Lua | corrigir | Licença não verificada | [ver](57-nasa-fotografa-cratera-falcon-9-lua.md) |
| 58 | `nevada-aprova-robotaxis-tesla-waymo-uber-las-vegas` | Nevada autoriza Tesla, Waymo e Uber a operar robotáxis pagos na região de Las Vegas | corrigir | Licença não verificada | [ver](58-nevada-aprova-robotaxis-tesla-waymo-uber-las-vegas.md) |
| 59 | `google-lanca-gemini-3-7-flash-codigo-agentes` | Google lança Gemini 3.7 Flash com foco em código e agentes | corrigir | Licença não verificada | [ver](59-google-lanca-gemini-3-7-flash-codigo-agentes.md) |
| 60 | `fda-autoriza-robo-coleta-sangue-aletta-vitestro` | FDA autoriza robô que faz coleta de sangue de forma autônoma, sob supervisão | corrigir | Substituição recomendada | [ver](60-fda-autoriza-robo-coleta-sangue-aletta-vitestro.md) |

## Como foi feito

- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).
- Os fatos foram conferidos com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-06.json`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.
- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.
- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.
- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.

## Fase 5.2

Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.

## Imagens

Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.

## Plano de aplicação futura

`lote-06.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação de `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: `docs/auditoria-seo/correcoes-operacao.md`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
