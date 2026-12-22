# Fase 5.2 — Lote 01: propostas de revisão editorial (artigos 1 a 10)

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**

| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |
|---|---|---|---|---|---|
| 1 | `bmw-m4-alto-desempenho` | BMW M4 Competition chega ao Brasil e Volkswagen mostra o ID. Polo GTI elétrico | corrigir | Substituição recomendada | [ver](01-bmw-m4-alto-desempenho.md) |
| 2 | `5-funcoes-samsung` | 5 funções pouco conhecidas do Samsung Galaxy e em quais versões da One UI elas funcionam | reescrever | Licença não verificada | [ver](02-5-funcoes-samsung.md) |
| 3 | `o-esportivo-alemao` | Bovensiepen 05 GT: a perua de 800 cv baseada no BMW M5 Touring | corrigir | Substituição recomendada | [ver](03-o-esportivo-alemao.md) |
| 4 | `doj-defende-turbinas-a-gas` | Justiça dos EUA mantém ação contra turbinas a gás da xAI e rejeita pedido do governo Trump | corrigir | Licença não verificada | [ver](04-doj-defende-turbinas-a-gas.md) |
| 5 | `strictlyvc-los-angeles` | StrictlyVC Los Angeles 2026 reuniu investidores com foco em defesa, IA física e captação | corrigir | Substituição recomendada | [ver](05-strictlyvc-los-angeles.md) |
| 6 | `canada-proibir-empresas-usar-dados` | Canadá propõe nova lei de privacidade que mira preços definidos com dados pessoais | corrigir | Licença não verificada | [ver](06-canada-proibir-empresas-usar-dados.md) |
| 7 | `anthropic-lanca-programa` | Anthropic lança Claude Corps, programa de US$ 150 milhões para levar IA a ONGs nos EUA | corrigir | Substituição recomendada | [ver](07-anthropic-lanca-programa.md) |
| 8 | `ia-data-center` | Data centers de IA e energia: o que dizem os números de 2026 | corrigir | Licença não verificada | [ver](08-ia-data-center.md) |
| 9 | `trump-assina-decreto-ia` | Trump assina decreto que cria revisão voluntária de segurança para modelos de IA | corrigir | Substituição recomendada | [ver](09-trump-assina-decreto-ia.md) |
| 10 | `ia-armas-biologicas` | Líderes de OpenAI, Anthropic, Google DeepMind e Microsoft pedem triagem obrigatória de DNA sintético | corrigir | Licença não verificada | [ver](10-ia-armas-biologicas.md) |

## Como foi feito

- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).
- Os fatos foram conferidos com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-01.json`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.
- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.
- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.
- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.

## Fase 5.2

Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.

## Imagens

Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.

## Plano de aplicação futura

`lote-01.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação de `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: `docs/auditoria-seo/correcoes-operacao.md`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
