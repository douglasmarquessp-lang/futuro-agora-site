# Fase 5.2 — Lote 02: propostas de revisão editorial (artigos 11 a 20)

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**

| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |
|---|---|---|---|---|---|
| 11 | `revolucao-agentes-autonomo` | IA agêntica: o que são agentes autônomos, como funcionam e quais cuidados exigem | corrigir | Licença não verificada | [ver](11-revolucao-agentes-autonomo.md) |
| 12 | `ia-elimina-empregos` | Demissões em tecnologia e a compra da Cursor pela SpaceX: o que os números de 2026 mostram | corrigir | Substituição recomendada | [ver](12-ia-elimina-empregos.md) |
| 13 | `oracle-demite-funcionarios-por-ia` | Oracle reduz quadro em 21 mil e cita adoção de IA entre os fatores | corrigir | Licença não verificada | [ver](13-oracle-demite-funcionarios-por-ia.md) |
| 14 | `meta-lanca-oculos-inteligentes` | Meta lança óculos inteligentes com marca própria a partir de US$ 299 | corrigir | Substituição recomendada | [ver](14-meta-lanca-oculos-inteligentes.md) |
| 15 | `openai-lanca-jalapeno` | OpenAI e Broadcom apresentam o Jalapeño, primeiro chip próprio da OpenAI | corrigir | Imagem ilustrativa sintética | [ver](15-openai-lanca-jalapeno.md) |
| 16 | `ia-mais-poderosa-do-mundo` | GPT-5.6: governo dos EUA pediu lançamento restrito, e liberação ampla saiu em julho | corrigir | Licença não verificada | [ver](16-ia-mais-poderosa-do-mundo.md) |
| 17 | `sol-terra-luna` | GPT-5.6 Sol, Terra e Luna: o que muda em cada modelo da OpenAI | corrigir | Imagem ilustrativa sintética | [ver](17-sol-terra-luna.md) |
| 18 | `usa-china-ia` | Zhipu lança o GLM-5.2 aberto enquanto EUA restringem modelos de fronteira | corrigir | Imagem ilustrativa sintética | [ver](18-usa-china-ia.md) |
| 19 | `google-corta-acesso-da-meta-ao-gemini` | Google limitou uso do Gemini pela Meta por falta de capacidade, diz Financial Times | corrigir | Imagem ilustrativa sintética | [ver](19-google-corta-acesso-da-meta-ao-gemini.md) |
| 20 | `aws-amazon-ia-engenheiros` | AWS cria unidade de engenheiros de IA e destina US$ 1 bilhão em recursos próprios | corrigir | Licença não verificada | [ver](20-aws-amazon-ia-engenheiros.md) |

## Como foi feito

- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).
- Os fatos foram conferidos com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-02.json`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.
- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.
- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.
- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.

## Fase 5.2

Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.

## Imagens

Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.

## Plano de aplicação futura

`lote-02.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação de `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: `docs/auditoria-seo/correcoes-operacao.md`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
