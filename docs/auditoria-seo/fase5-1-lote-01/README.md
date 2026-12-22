# Fase 5.1 — Lote 01: propostas de revisão editorial

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado.**

| # | Slug | Título revisado | Recomendação | Proposta |
|---|---|---|---|---|
| 01 | `bmw-m4-alto-desempenho` | BMW M4 Competition chega ao Brasil e Volkswagen mostra o ID. Polo GTI elétrico | Corrigir | [01-bmw-m4-alto-desempenho.md](01-bmw-m4-alto-desempenho.md) |
| 02 | `5-funcoes-samsung` | 5 funções pouco conhecidas do Samsung Galaxy e em quais versões da One UI elas funcionam | Reescrever (decidido) | [02-5-funcoes-samsung.md](02-5-funcoes-samsung.md) |
| 03 | `o-esportivo-alemao` | Bovensiepen 05 GT: a perua de 800 cv baseada no BMW M5 Touring | Corrigir | [03-o-esportivo-alemao.md](03-o-esportivo-alemao.md) |
| 04 | `doj-defende-turbinas-a-gas` | Justiça dos EUA mantém ação contra turbinas a gás da xAI e rejeita pedido do governo Trump | Corrigir | [04-doj-defende-turbinas-a-gas.md](04-doj-defende-turbinas-a-gas.md) |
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
- As fontes aparecem como links no texto e também entram no plano (`fontes`): na aplicação, são somadas às fontes do checklist editorial (`ArticleEditorialReview.sources`), alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão.
- Cada artigo recebe uma nota pública de correção (`ArticleCorrectionNote`), exibida ao fim da matéria na seção "Correções e atualizações", com a data real da aplicação, e publicada no JSON-LD como `CorrectionComment`. A data de atualização (`dateModified`) passa a ser a da nota.
- Fatos confirmados nesta revisão final: tração traseira do BMW M4 no Brasil; ficha oficial do Bovensiepen 05 GT (305 km/h, não 306); palestrante de abertura do StrictlyVC; prazos da ordem executiva 14409; datas do Claude Corps; signatários da carta sobre biossegurança; decisões de 19 e 30 de outubro de 2026 no caso xAI. A Samsung foi reescrita com cinco funções documentadas pela própria fabricante.

## Imagens

Nenhuma licença foi dada como comprovada. O acesso a Wikimedia Commons, Unsplash e Postimages está bloqueado na rede desta sessão, então as imagens propostas estão marcadas como **NÃO VERIFICADA** e nenhuma foi aprovada. Antes de aprovar cada imagem é preciso abrir a página de origem, confirmar autor, licença e largura (mínimo 1200 px) e só então informar `imageUrl`, texto alternativo, legenda e crédito. Por isso os campos de imagem **não estão no plano** abaixo.

## Plano de aplicação futura

`lote-01.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação do script `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (codificação canônica com prefixo de tamanho), que cobre identidade, textos, SEO, tags, dados da capa (endereço, alt, crédito, legenda, autor, licença, origem e identificação sintética), slug, categoria, status, autor, datas de publicação e de atualização, patrocínio, checklist, fontes, evidências internas e notas de correção com seus metadados. Se qualquer item mudar entre a aprovação e a aplicação, o lote inteiro é recusado; um artigo só pode ficar de fora por exclusão explícita (`--excluir`), que exige novo dry-run.

Antes de gravar, o script exige as quatro tabelas e grava e relê um backup selado. Na reversão, um artigo editado depois no painel vai para revisão manual sem nenhuma alteração (texto, fontes e nota pública ficam); fontes citadas pelo texto restaurado ou acrescentadas pelo editor são mantidas; a data real da reversão é registrada. Procedimento completo em `docs/auditoria-seo/correcoes-operacao.md`.

Gravar exige as tabelas `ArticleEditorialReview` e `ArticleCorrectionNote`, que **não existem em produção** e não foram criadas. Por isso, hoje, só o dry-run funciona contra produção.

Ele só deve ser usado após sua aprovação, primeiro em dry-run (`npm run editorial:apply -- --plan … --report`). A aplicação em produção exige as confirmações descritas no script e não foi executada.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-1-lote-01/gerar.mjs`.
