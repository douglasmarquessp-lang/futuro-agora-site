# Fase 5.2 — Lote 03: propostas de revisão editorial (artigos 21 a 30)

Propostas para aprovação do responsável editorial, Douglas Marques. **Nenhum artigo real foi alterado e nenhum foi despublicado.**

| # | Slug | Título revisado | Recomendação | Imagem de capa | Proposta |
|---|---|---|---|---|---|
| 21 | `gta-6-data-lancamento-preco-tudo-que-se-sabe` | GTA 6: data de lançamento, preço e edições do jogo da Rockstar | reescrever | Licença não verificada | [ver](21-gta-6-data-lancamento-preco-tudo-que-se-sabe.md) |
| 22 | `nasa-missao-resgate-telescopio-swift-robo-link` | Missão privada para salvar o telescópio Swift, da NASA, termina sem captura | corrigir | Licença não verificada | [ver](22-nasa-missao-resgate-telescopio-swift-robo-link.md) |
| 23 | `fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz` | Experimento com luz em fibra óptica mede o "recuo" previsto na radiação Hawking | corrigir | Substituição recomendada | [ver](23-fisicos-observam-backreacao-radiacao-hawking-buraco-negro-luz.md) |
| 24 | `brasil-polo-mundial-data-centers-ia-investimentos-energia` | Data centers de IA no Brasil: o projeto do Pecém, a energia e as dúvidas | reescrever | Licença não verificada | [ver](24-brasil-polo-mundial-data-centers-ia-investimentos-energia.md) |
| 25 | `onu-dialogo-global-governanca-ia-genebra-brasil` | ONU realiza em Genebra o primeiro Diálogo Global sobre Governança da IA | corrigir | Substituição recomendada | [ver](25-onu-dialogo-global-governanca-ia-genebra-brasil.md) |
| 26 | `gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work` | OpenAI libera o GPT-5.6 ao público após aprovação do governo dos EUA e lança o ChatGPT Work | corrigir | Substituição recomendada | [ver](26-gpt-5-6-lancamento-publico-aprovacao-governo-eua-chatgpt-work.md) |
| 27 | `instagram-suspende-recurso-ia-rosto-usuarios` | Instagram retira recurso de IA que criava imagens com o rosto de usuários | corrigir | Licença não verificada | [ver](27-instagram-suspende-recurso-ia-rosto-usuarios.md) |
| 28 | `cientistas-criam-material-muda-cor-toque-tato-robos` | Sensor que muda de cor ao ser tocado pode dar sensibilidade tátil a robôs | corrigir | Licença não verificada | [ver](28-cientistas-criam-material-muda-cor-toque-tato-robos.md) |
| 29 | `intel-investimento-irlanda-baratear-ia` | Intel investe € 5 bilhões para ampliar fábrica na Irlanda e produzir chips Intel 3 | corrigir | Licença não verificada | [ver](29-intel-investimento-irlanda-baratear-ia.md) |
| 30 | `assassins-creed-black-flag-remake` | Assassin's Creed Black Flag Resynced vende 2 milhões de cópias no primeiro dia | corrigir | Substituição recomendada | [ver](30-assassins-creed-black-flag-remake.md) |

## Como foi feito

- Títulos, resumos, descrições, capas e a estrutura dos textos originais foram lidos do Neon de produção somente com SELECT (`originais.json`).
- Os fatos foram conferidos com a checagem da Fase 5 (`docs/auditoria-seo/fase5-checagem/lote-03.json`), que registra fonte e situação de cada afirmação. Só ficaram no texto as informações confirmadas; o que não pôde ser confirmado foi retirado ou identificado como não verificado e está listado em cada proposta.
- Slugs, categorias, autores e datas não mudam. As datas de publicação desconhecidas continuam desconhecidas; o texto informa as datas dos fatos, e não uma data de publicação.
- Matérias sobre fatos que tiveram desdobramentos foram atualizadas com a informação posterior, sinalizada como atualização, sem apresentar a matéria antiga como notícia nova.
- As fontes entram no plano (`fontes`) e, na aplicação, alimentam a seção pública "Fontes e referências" e o `citation` do JSON-LD; as evidências vão para as notas internas da revisão. Cada artigo recebe uma nota pública de correção com a data real da aplicação.

## Fase 5.2

Os textos da Fase 5.1 retiraram tudo o que não tinha fonte, mas ficaram curtos demais em vários casos (86.170 palavras no original, 18.089 na 5.1). Nesta fase, cada artigo foi aprimorado a partir da versão 5.1: informações úteis e verificáveis do original foram recuperadas, entraram contexto, explicações para o público brasileiro, desdobramentos posteriores com fontes atualizadas e links internos no texto. As pendências da Fase 5.1 foram reconferidas e as previsões antigas, comparadas com o que de fato aconteceu. O tamanho segue o assunto: notícias simples continuam curtas; não há meta de palavras.

## Imagens

Nenhuma licença foi dada como comprovada. Unsplash, Postimages, Wikimedia Commons, NASA, ESO, ESA e as salas de imprensa das empresas estão inacessíveis na rede desta sessão; a limitação está registrada e nenhum crédito ou licença foi presumido. Os campos de imagem **não estão no plano**.

## Plano de aplicação futura

`lote-03.plano.json` está no formato `futuroagora/correcoes@4` e passa na validação de `scripts/editorial-corrections/apply.mjs`. Cada entrada traz o hash `estado@4` do artigo em produção (lido com SELECT em 22/12/2026). Qualquer alteração no artigo entre a aprovação e a aplicação faz o lote inteiro ser recusado. Procedimento de aplicação, recuperação e reversão: `docs/auditoria-seo/correcoes-operacao.md`. Gravar exige migrações que não existem em produção e autorização expressa; nada foi aplicado.

Para regenerar estes arquivos: `node docs/auditoria-seo/fase5-2/gerar.mjs`.
