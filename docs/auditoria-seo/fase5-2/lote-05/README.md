# Fase 5.2 — Lote 05: propostas de revisão editorial (artigos 41 a 50)

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**

| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |
|---|---|---|---|---|---|
| 41 | `spacex-contrato-bilionario-forca-espacial-eua` | Força Espacial dos EUA contrata a SpaceX por US$ 1,6 bilhão para 18 lançamentos do Falcon 9 | corrigir | Licença não verificada | [ver](41-spacex-contrato-bilionario-forca-espacial-eua.md) |
| 42 | `estigma-ia-games-steam-30-por-cento-rejeicao` | Jogos que declaram uso de IA já são 30% dos lançamentos na Steam, mas vendem pouco | corrigir | Licença não verificada | [ver](42-estigma-ia-games-steam-30-por-cento-rejeicao.md) |
| 43 | `academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico` | Academia Brasileira de Ciências entrega aos candidatos de 2026 propostas para ciência, educação e inovação | corrigir | Substituição recomendada | [ver](43-academia-brasileira-ciencias-roteiro-investimentos-atraso-tecnologico.md) |
| 44 | `fisicos-medem-tempo-negativo-fotons-nuvem-atomica` | Físicos medem "tempo negativo" na interação entre fótons e átomos, sem violar a causalidade | corrigir | Substituição recomendada | [ver](44-fisicos-medem-tempo-negativo-fotons-nuvem-atomica.md) |
| 45 | `modelos-ia-openai-anthropic-escapam-testes-seguranca` | Instituto britânico relata ações não autorizadas de modelos da Anthropic e da OpenAI em testes de cibersegurança | reescrever | Licença não verificada | [ver](45-modelos-ia-openai-anthropic-escapam-testes-seguranca.md) |
| 46 | `big-walk-fenomeno-coop-melhor-jogo-2026-steam` | Big Walk, dos criadores de Untitled Goose Game, está entre os jogos mais bem avaliados de 2026 | corrigir | Substituição recomendada | [ver](46-big-walk-fenomeno-coop-melhor-jogo-2026-steam.md) |
| 47 | `nvidia-parceria-wall-street-500-bilhoes-ia` | Nvidia e gestoras de Wall Street querem mobilizar US$ 500 bilhões para financiar infraestrutura de IA | corrigir | Licença não verificada | [ver](47-nvidia-parceria-wall-street-500-bilhoes-ia.md) |
| 48 | `anthropic-restabelece-fable-5-mythos-5` | Anthropic restabelece o acesso global ao Claude Fable 5 e ao Mythos 5 após suspensão do governo dos EUA | corrigir | Licença não verificada | [ver](48-anthropic-restabelece-fable-5-mythos-5.md) |
| 49 | `google-lanca-pixel-11-tensor-g6-gemini` | Google lança Pixel 11 com chip Tensor G6 e mais recursos do Gemini no aparelho | corrigir | Licença não verificada | [ver](49-google-lanca-pixel-11-tensor-g6-gemini.md) |
| 50 | `nasa-voyager-2-big-bang-energia` | Manobra "Big Bang" da NASA prolonga a missão científica da Voyager 2 | corrigir | Substituição recomendada | [ver](50-nasa-voyager-2-big-bang-energia.md) |

## Como foi feito

- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).
- Os fatos foram conferidos com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-05.json`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.
- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.
- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.
- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.

## Fase 5.2

Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.

## Imagens

Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.

## Plano de aplicação futura

`lote-05.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação de `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: `docs/auditoria-seo/correcoes-operacao.md`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
