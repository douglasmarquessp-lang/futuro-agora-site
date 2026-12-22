# Fase 5.2 — Lote 07: propostas de revisão editorial (artigos 61 a 69)

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**

| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |
|---|---|---|---|---|---|
| 61 | `iceberg-manhattan-geleira-petermann-groenlandia` | Iceberg do tamanho de Manhattan se desprende da Geleira Petermann, na Groenlândia | corrigir | Licença não verificada | [ver](61-iceberg-manhattan-geleira-petermann-groenlandia.md) |
| 62 | `witcher-3-remastered-gratuito-switch-2-battlenet` | The Witcher 3 Remastered é lançado como atualização gratuita e chega ao Switch 2 | corrigir | Substituição recomendada | [ver](62-witcher-3-remastered-gratuito-switch-2-battlenet.md) |
| 63 | `amazon-leo-lancamento-comercial-satelites-starlink` | Amazon Leo se aproxima do serviço comercial de internet via satélite, rival do Starlink | corrigir | Licença não verificada | [ver](63-amazon-leo-lancamento-comercial-satelites-starlink.md) |
| 64 | `estrela-s301-rotacao-buraco-negro-sagitario-a` | Estrela mais rápida da Via Láctea pode permitir medir o giro do buraco negro central | corrigir | Licença não verificada | [ver](64-estrela-s301-rotacao-buraco-negro-sagitario-a.md) |
| 65 | `implante-duplo-bypass-neural-tetraplegia-northwell` | Implante de "duplo bypass neural" devolve movimento e tato à mão de homem com tetraplegia | corrigir | Substituição recomendada | [ver](65-implante-duplo-bypass-neural-tetraplegia-northwell.md) |
| 66 | `detector-lz-evento-raro-materia-escura` | Detector LZ registra evento incomum na busca por matéria escura, ainda sem confirmação | corrigir | Substituição recomendada | [ver](66-detector-lz-evento-raro-materia-escura.md) |
| 67 | `gta-6-jogo-do-ano-the-game-awards-2026` | GTA 6 é eleito jogo do ano e conquista oito prêmios no The Game Awards 2026 | corrigir | Substituição recomendada | [ver](67-gta-6-jogo-do-ano-the-game-awards-2026.md) |
| 68 | `hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo` | Hubble registra supernova que ajuda a medir a expansão do Universo | corrigir | Licença não verificada | [ver](68-hubble-registra-supernova-que-ajuda-a-medir-a-expansao-do-universo.md) |
| 69 | `brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21` | Marco legal da IA: Câmara aprova urgência e pauta votação do PL 2.338/2023 | corrigir | Licença não verificada | [ver](69-brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21.md) |

## Como foi feito

- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).
- Os fatos foram conferidos com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-07.json`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.
- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.
- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.
- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.

## Fase 5.2

Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.

## Imagens

Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.

## Plano de aplicação futura

`lote-07.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação de `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: `docs/auditoria-seo/correcoes-operacao.md`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
