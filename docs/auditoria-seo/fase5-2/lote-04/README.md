# Fase 5.2 — Lote 04: propostas de revisão editorial (artigos 31 a 40)

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**

| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |
|---|---|---|---|---|---|
| 31 | `cientistas-confirmam-atmosfera-exoplaneta-habitavel` | Exoplaneta LHS 1140 b pode ter atmosfera, mas a confirmação ainda depende de novos dados | reescrever | Licença não verificada | [ver](31-cientistas-confirmam-atmosfera-exoplaneta-habitavel.md) |
| 32 | `gpt-live-openai-voz-tempo-real-dependencia-emocional` | OpenAI lança o GPT-Live, voz em tempo real no ChatGPT, com monitoramento de dependência emocional | corrigir | Imagem ilustrativa sintética | [ver](32-gpt-live-openai-voz-tempo-real-dependencia-emocional.md) |
| 33 | `china-cria-waico-brasil-membro-fundador-geopolitica-ia` | China cria a WAICO, organização de cooperação em IA, com o Brasil entre os 29 fundadores | corrigir | Substituição recomendada | [ver](33-china-cria-waico-brasil-membro-fundador-geopolitica-ia.md) |
| 34 | `medicina-espacial-astronautas-realizam-exame-raio-x-orbita` | Primeiros raios-X de pessoas em órbita são publicados em estudo na Radiology | corrigir | Substituição recomendada | [ver](34-medicina-espacial-astronautas-realizam-exame-raio-x-orbita.md) |
| 35 | `android-12-novas-armas-golpes-roubo-celular-pix` | Android 17 amplia proteções contra golpes e roubo de celular, com piloto no Brasil | reescrever | Licença não verificada | [ver](35-android-12-novas-armas-golpes-roubo-celular-pix.md) |
| 36 | `cometa-interestelar-3i-atlas-descoberta-nasa` | Cometa interestelar 3I/ATLAS: o que se sabe sobre o terceiro visitante de fora do Sistema Solar | corrigir | Licença não verificada | [ver](36-cometa-interestelar-3i-atlas-descoberta-nasa.md) |
| 37 | `xbox-demissoes-3200-cortes-ocultos-estudios-vendidos` | Xbox anuncia 3.200 cortes e se desfaz de quatro estúdios em reestruturação | corrigir | Licença não verificada | [ver](37-xbox-demissoes-3200-cortes-ocultos-estudios-vendidos.md) |
| 38 | `corrida-alucinante-7-novos-modelos-ia-uma-semana` | Kimi K3 e Gemini 3.6 Flash: o ritmo de lançamentos de modelos de IA em julho de 2026 | sugerir despublicação | Licença não verificada | [ver](38-corrida-alucinante-7-novos-modelos-ia-uma-semana.md) |
| 39 | `brasil-libera-140-bilhoes-reindustrializacao-nib-ia` | Governo anuncia mais R$ 140 bilhões para a Nova Indústria Brasil até dezembro de 2026 | corrigir | Substituição recomendada | [ver](39-brasil-libera-140-bilhoes-reindustrializacao-nib-ia.md) |
| 40 | `telescopio-swift-nasa-captura-buraco-negro-errante` | Telescópio Swift ajuda a registrar buraco negro errante destruindo uma estrela fora do centro da galáxia | corrigir | Licença não verificada | [ver](40-telescopio-swift-nasa-captura-buraco-negro-errante.md) |

## Como foi feito

- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).
- Os fatos foram conferidos com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-04.json`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.
- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.
- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.
- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.

## Fase 5.2

Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.

## Imagens

Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.

## Plano de aplicação futura

`lote-04.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação de `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: `docs/auditoria-seo/correcoes-operacao.md`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
