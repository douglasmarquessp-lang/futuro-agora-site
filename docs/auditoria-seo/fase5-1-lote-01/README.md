# Fase 5.1 — Lote 01: propostas de revisão editorial

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado.**

| # | Slug | Título revisado | Recomendação | Proposta |
|---|---|---|---|---|
| 01 | `bmw-m4-alto-desempenho` | BMW M4 Competition chega ao Brasil e Volkswagen mostra o ID. Polo GTI elétrico | Corrigir | [01-bmw-m4-alto-desempenho.md](01-bmw-m4-alto-desempenho.md) |
| 02 | `5-funcoes-samsung` | Três recursos pouco conhecidos dos celulares Galaxy e como usá-los | Reescrever ou despublicar (decisão sua) | [02-5-funcoes-samsung.md](02-5-funcoes-samsung.md) |
| 03 | `o-esportivo-alemao` | Bovensiepen 05 GT: a perua de 800 cv baseada no BMW M5 Touring | Corrigir | [03-o-esportivo-alemao.md](03-o-esportivo-alemao.md) |
| 04 | `doj-defende-turbinas-a-gas` | Departamento de Justiça dos EUA pede arquivamento de ação contra turbinas da xAI no Mississippi | Corrigir | [04-doj-defende-turbinas-a-gas.md](04-doj-defende-turbinas-a-gas.md) |
| 05 | `strictlyvc-los-angeles` | StrictlyVC Los Angeles 2026 reuniu investidores com foco em defesa, IA física e captação | Corrigir | [05-strictlyvc-los-angeles.md](05-strictlyvc-los-angeles.md) |
| 06 | `canada-proibir-empresas-usar-dados` | Canadá propõe nova lei de privacidade que mira preços definidos com dados pessoais | Corrigir | [06-canada-proibir-empresas-usar-dados.md](06-canada-proibir-empresas-usar-dados.md) |
| 07 | `anthropic-lanca-programa` | Anthropic lança Claude Corps, programa de US$ 150 milhões para levar IA a ONGs nos EUA | Corrigir | [07-anthropic-lanca-programa.md](07-anthropic-lanca-programa.md) |
| 08 | `ia-data-center` | Data centers de IA e energia: o que dizem os números de 2026 | Corrigir | [08-ia-data-center.md](08-ia-data-center.md) |
| 09 | `trump-assina-decreto-ia` | Trump assina decreto que cria revisão voluntária de segurança para modelos de IA | Corrigir | [09-trump-assina-decreto-ia.md](09-trump-assina-decreto-ia.md) |
| 10 | `ia-armas-biologicas` | Líderes de OpenAI, Anthropic, Google DeepMind e Microsoft pedem triagem obrigatória de DNA sintético | Corrigir | [10-ia-armas-biologicas.md](10-ia-armas-biologicas.md) |

## Como foi feito

- Os textos originais foram lidos do Neon de produção somente com SELECT.
- Cada número, data, nome e acontecimento mantido tem fonte listada; o que não pôde ser confirmado foi retirado e está registrado em "Correções e evidências".
- Slugs, categorias e datas editoriais não mudam. As 65 datas desconhecidas e a data do BMW M4 continuam sem alteração.
- As fontes aparecem como links no texto. Quando a tabela de revisão editorial existir em produção, as mesmas fontes podem ser cadastradas no painel para a seção pública "Fontes e referências".

## Imagens

Nenhuma licença foi dada como comprovada. O acesso a Wikimedia Commons, Unsplash e Postimages está bloqueado na rede desta sessão, então as imagens propostas estão marcadas como **PENDENTE**. Antes de aprovar cada imagem é preciso abrir a página de origem, confirmar autor, licença e largura (mínimo 1200 px) e só então informar `imageUrl`, texto alternativo, legenda e crédito. Por isso os campos de imagem **não estão no plano** abaixo.

## Plano de aplicação futura

`lote-01.plano.json` está no formato `futuroagora/correcoes@1` e passa na validação do script `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash do estado atual em produção; se o artigo mudar antes da aplicação, o script recusa a entrada.

Ele só deve ser usado após sua aprovação, primeiro em dry-run (`npm run editorial:apply -- --plan … --report`). A aplicação em produção exige as confirmações descritas no script e não foi executada.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-1-lote-01/gerar.mjs`.
