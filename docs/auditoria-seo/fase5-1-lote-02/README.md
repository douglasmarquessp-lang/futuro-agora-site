# Fase 5.1 — Lote 02: propostas de revisão editorial

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado.**

| # | Slug | Título revisado | Recomendação | Proposta |
|---|---|---|---|---|
| 01 | `revolucao-agentes-autonomo` | IA agêntica: o que são agentes autônomos, como funcionam e quais cuidados exigem | Corrigir | [01-revolucao-agentes-autonomo.md](01-revolucao-agentes-autonomo.md) |
| 02 | `ia-elimina-empregos` | Demissões em tecnologia e a compra da Cursor pela SpaceX: o que os números de 2026 mostram | Corrigir | [02-ia-elimina-empregos.md](02-ia-elimina-empregos.md) |
| 03 | `oracle-demite-funcionarios-por-ia` | Oracle reduz quadro em 21 mil e cita adoção de IA entre os fatores | Corrigir | [03-oracle-demite-funcionarios-por-ia.md](03-oracle-demite-funcionarios-por-ia.md) |
| 04 | `meta-lanca-oculos-inteligentes` | Meta lança óculos inteligentes com marca própria a partir de US$ 299 | Corrigir | [04-meta-lanca-oculos-inteligentes.md](04-meta-lanca-oculos-inteligentes.md) |
| 05 | `openai-lanca-jalapeno` | OpenAI e Broadcom apresentam o Jalapeño, primeiro chip próprio da OpenAI | Corrigir | [05-openai-lanca-jalapeno.md](05-openai-lanca-jalapeno.md) |
| 06 | `ia-mais-poderosa-do-mundo` | GPT-5.6: governo dos EUA pediu lançamento restrito, e liberação ampla saiu em julho | Corrigir | [06-ia-mais-poderosa-do-mundo.md](06-ia-mais-poderosa-do-mundo.md) |
| 07 | `sol-terra-luna` | GPT-5.6 Sol, Terra e Luna: o que muda em cada modelo da OpenAI | Corrigir | [07-sol-terra-luna.md](07-sol-terra-luna.md) |
| 08 | `usa-china-ia` | Zhipu lança o GLM-5.2 aberto enquanto EUA restringem modelos de fronteira | Corrigir | [08-usa-china-ia.md](08-usa-china-ia.md) |
| 09 | `google-corta-acesso-da-meta-ao-gemini` | Google limitou uso do Gemini pela Meta por falta de capacidade, diz Financial Times | Corrigir | [09-google-corta-acesso-da-meta-ao-gemini.md](09-google-corta-acesso-da-meta-ao-gemini.md) |
| 10 | `aws-amazon-ia-engenheiros` | AWS cria unidade de engenheiros de IA e destina US$ 1 bilhão em recursos próprios | Corrigir | [10-aws-amazon-ia-engenheiros.md](10-aws-amazon-ia-engenheiros.md) |

## Como foi feito

- Os textos originais foram lidos do Neon de produção somente com SELECT.
- Cada número, data, nome e acontecimento mantido tem fonte listada; o que não pôde ser confirmado foi retirado e está registrado em "Correções e evidências".
- Slugs, categorias e datas editoriais não mudam. As 65 datas desconhecidas e a data do BMW M4 continuam sem alteração.
- As fontes aparecem como links no texto e também entram no plano (`fontes`): na aplicação, são somadas às fontes do checklist editorial (`ArticleEditorialReview.sources`), alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão.
- Cada artigo recebe uma nota pública de correção (`ArticleCorrectionNote`), exibida ao fim da matéria na seção "Correções e atualizações", com a data real da aplicação, e publicada no JSON-LD como `CorrectionComment`. A data de atualização (`dateModified`) passa a ser a da nota.
- As 10 matérias foram conferidas com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-02.json`) e novas buscas: desatualizações (liberação do GPT-5.6 em 9/07/2026, fim das restrições à Anthropic em 30/06/2026, corte de preços de 30/07/2026) foram incorporadas, e trechos sem fonte foram retirados.

## Imagens

Nenhuma licença foi dada como comprovada. O acesso a Wikimedia Commons, Unsplash e Postimages está bloqueado na rede desta sessão, então as imagens propostas estão marcadas como **NÃO VERIFICADA** e nenhuma foi aprovada. Antes de aprovar cada imagem é preciso abrir a página de origem, confirmar autor, licença e largura (mínimo 1200 px) e só então informar `imageUrl`, texto alternativo, legenda e crédito. Por isso os campos de imagem **não estão no plano** abaixo.

## Plano de aplicação futura

`lote-02.plano.json` está no formato `futuroagora/correcoes@3` e passa na validação do script `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@3` do artigo em produção (codificação canônica com prefixo de tamanho), que cobre identidade, textos, SEO, tags, dados da capa (endereço, alt, crédito, legenda, autor, licença, origem e identificação sintética), slug, categoria, status, autor, datas de publicação e de atualização, patrocínio, checklist, fontes, evidências internas e notas de correção com seus metadados. Se qualquer item mudar entre a aprovação e a aplicação, o lote inteiro é recusado; um artigo só pode ficar de fora por exclusão explícita (`--excluir`), que exige novo dry-run.

Antes de gravar, o script exige as quatro tabelas e grava e relê um backup selado. Na reversão, um artigo editado depois no painel vai para revisão manual sem nenhuma alteração (texto, fontes e nota pública ficam); fontes citadas pelo texto restaurado ou acrescentadas pelo editor são mantidas; a data real da reversão é registrada. Procedimento completo em `docs/auditoria-seo/correcoes-operacao.md`.

Gravar exige as tabelas `ArticleEditorialReview` e `ArticleCorrectionNote`, que **não existem em produção** e não foram criadas. Por isso, hoje, só o dry-run funciona contra produção.

Ele só deve ser usado após sua aprovação, primeiro em dry-run (`npm run editorial:apply -- --plan … --report`). A aplicação em produção exige as confirmações descritas no script e não foi executada.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-1-lote-02/gerar.mjs`.
