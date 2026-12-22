# Fase 5 — Checklist de prontidão: AdSense, Google News e Discover

> **Atualização da Fase 5.1:** a página `/transparencia-ia` foi removida a pedido do responsável. Douglas Marques, pessoa física, foi identificado como responsável legal e editorial, e a Política de Privacidade recebeu o texto sobre cookies publicitários. O checklist do AdSense atualizado está em `fase5-1-checklist-adsense.md`.

Consulta às páginas oficiais do Google em 21/12/2026. Este checklist **não garante aprovação nem inclusão**: o Google decide sozinho, pode revisar todas as páginas do site e muda as políticas sem aviso ([requisitos do AdSense](https://support.google.com/adsense/answer/9724?hl=en)). No Google News, cumprir as políticas não garante exibição: a posição depende de relevância, proeminência, autoridade, atualidade, local e idioma ([políticas do Google News](https://support.google.com/news/publisher-center/answer/6204050?hl=en)).

Legenda: ✅ atendido no código desta branch · ⚠️ parcial ou dependente de decisão do editor · ❌ pendente.

## 1. AdSense

| Requisito (fonte oficial) | Situação no FuturoAgora.tech |
|---|---|
| Conteúdo original, de qualidade e suficiente; sites "em construção" ou com pouco texto são recusados ([conta não aprovada](https://support.google.com/adsense/answer/81904?hl=en)) | ⚠️ São 69 artigos publicados. A checagem da Fase 5 achou 37 afirmações incorretas e 22 desatualizadas, e 6 resumos estão vazios. As correções propostas aguardam aprovação (lotes 01–07). |
| Sem violação de direitos autorais ([Políticas para publishers](https://support.google.com/adsense/answer/10502938?hl=en)) | ❌ Inventário de imagens: 20 capas com proposta de substituição e 12 de troca pela origem oficial. Créditos "Unsplash/CC0/Postimages" não comprovam licença (`fase5-inventario-imagens.md`). |
| Acesso ao HTML do site para inserir o código ([requisitos](https://support.google.com/adsense/answer/9724?hl=en)) | ✅ O script fica no layout público e não é carregado no painel administrativo (teste `test:admin`). |
| Ads.txt com o ID do publisher | ✅ `public/ads.txt` já existe (`pub-9706420346764793`). O editor deve conferir o ID no painel do AdSense. |
| Política de privacidade informando que terceiros, inclusive o Google, usam cookies para veicular anúncios com base em visitas anteriores e como desativar a personalização ([conteúdo obrigatório](https://support.google.com/adsense/answer/1348695?hl=en)) | ⚠️ As políticas de privacidade e de cookies citam o AdSense e as preferências de anúncios. Ainda não dizem, de forma explícita, que **fornecedores terceiros** podem exibir anúncios com base em visitas anteriores, nem citam a opção de desativação em www.aboutads.info. Proposta de texto na seção 4. |
| Usuários do EEE, Reino Unido e Suíça: consentimento por meio de CMP certificada ([perguntas sobre mensagens de regulamentação europeia](https://support.google.com/adsense/answer/11546682?hl=en), [auditoria de consentimento](https://support.google.com/adsense/answer/16758589?hl=en)) | ❌ O site não tem banner de consentimento. Decisão do editor: ativar a mensagem de privacidade do próprio AdSense em "Privacidade e mensagens", sem custo adicional, ou restringir anúncios nessas regiões. Não implementei CMP de terceiros porque pode ser serviço pago. |
| Rotular anúncios e não confundi-los com conteúdo ([Políticas para publishers](https://support.google.com/adsense/answer/10502938?hl=en)) | ✅ Página Anuncie Aqui: banners são rotulados "Publicidade" e publieditoriais, "Conteúdo patrocinado", com `rel="sponsored"` (commit a3b6288/c6e62df). |
| Uma conta por publisher; titular maior de idade ([requisitos](https://support.google.com/adsense/answer/9724?hl=en)) | ⚠️ Confirmação administrativa do editor. |

## 2. Google News

| Requisito | Situação |
|---|---|
| Não há inscrição: o Google considera automaticamente o conteúdo que cumpre as políticas; desde março de 2025, as páginas de publicação são geradas automaticamente e feeds enviados ao Publisher Center deixaram de ser usados ([políticas](https://support.google.com/news/publisher-center/answer/6204050?hl=en), [páginas automáticas](https://support.google.com/news/publisher-center/answer/15898024?hl=en-GB)) | ✅ News Sitemap, RSS e sitemap preservados (Fases 2–4). |
| Transparência: datas claras, assinatura, informações sobre autores, publicação, empresa responsável e contato ([políticas](https://support.google.com/news/publisher-center/answer/6204050?hl=en)) | ⚠️ Assinatura, página do autor, Sobre nós, Contato e Política Editorial ✅. Datas: 65 artigos continuam com data de publicação desconhecida e exibem "Cadastrado em", sem data inventada. **Falta indicar a pessoa ou empresa responsável pelo site** (razão social ou nome do responsável legal), que só o editor pode informar. |
| Conteúdo patrocinado não pode se passar por editorial e deve ser declarado ([políticas](https://support.google.com/news/publisher-center/answer/6204050?hl=en)) | ✅ Campo "Conteúdo patrocinado" no painel: o artigo exibe "Conteúdo patrocinado por …" acima do texto e marca links externos com `rel="sponsored"`. |
| Correções transparentes | ✅ `/politica-de-correcoes`. As notas de correção nos artigos serão aplicadas após sua aprovação dos lotes. |

## 3. Discover

| Requisito | Situação |
|---|---|
| Imagens grandes: `max-image-preview:large` e imagem com pelo menos 1200 px de largura, indicada por schema.org ou `og:image`; evitar logotipos genéricos e imagens com muito texto ([Get on Discover](https://developers.google.com/search/docs/appearance/google-discover), [meta robots](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)) | ⚠️ `max-image-preview:large` ✅ (`src/lib/site-seo.ts`). A largura não pôde ser medida na maioria dos hosts por bloqueio de rede: o relatório lista a largura pedida na URL e marca as capas abaixo de 1200 px. Nada foi ampliado. |
| Sem clickbait e sem prévia que promete o que o texto não entrega; sem exploração de curiosidade mórbida ou indignação ([políticas do Discover](https://support.google.com/websearch/answer/9982767?hl=en), [Get on Discover](https://developers.google.com/search/docs/appearance/google-discover)) | ⚠️ Termos sensacionalistas são detectados no relatório e no aviso do painel. As propostas de título estão em `fase5-relatorio-artigos.md`. A atualização do Discover de fevereiro de 2026 mira justamente sensacionalismo e clickbait ([blog](https://developers.google.com/search/blog/2026/02/discover-core-update)). |
| Transparência (datas, autoria, contato) igual à do News | Ver seção 2. |

## 4. Uso de IA e spam

- O uso de IA não viola as diretrizes por si só. Gerar muitas páginas de pouco valor para manipular rankings viola a política de abuso de conteúdo em escala, e conteúdo gerado por IA deve ser checado antes de publicar ([spam policies](https://developers.google.com/search/docs/essentials/spam-policies), [orientação sobre IA generativa](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)). ✅ `/transparencia-ia` e o checklist editorial atendem a isso. ⚠️ O editor precisa confirmar como a IA é usada hoje, para que a página descreva a prática real.
- Conteúdo patrocinado de terceiros publicado para aproveitar a reputação do site pode configurar abuso de reputação de site ([spam policies](https://developers.google.com/search/docs/essentials/spam-policies)). A página Anuncie Aqui recusa patrocínio condicionado à cobertura e exige rótulo.

### Proposta de texto para a Política de Privacidade (aguarda aprovação; não aplicada)

> Fornecedores terceiros, incluindo o Google, usam cookies para exibir anúncios com base em visitas anteriores do usuário a este e a outros sites. Com os cookies de publicidade, o Google e seus parceiros podem exibir anúncios com base nessas visitas. Você pode desativar a publicidade personalizada nas [Configurações de anúncios](https://myadcenter.google.com/) ou desativar cookies de fornecedores terceiros em www.aboutads.info.

O texto segue a lista de [conteúdo obrigatório do AdSense](https://support.google.com/adsense/answer/1348695?hl=en) e se limita ao AdSense. Se o editor usar outras redes de anúncios, elas também devem ser listadas.

## 5. Pendências que dependem do editor

1. Aprovar os lotes de correção 01–07 e as substituições de imagem.
2. Confirmar o uso real de IA no texto e nas imagens, para ajustar `/transparencia-ia` e marcar as capas `file-0000…`.
3. Informar o responsável legal pelo site, pessoa ou empresa.
4. Decidir sobre o consentimento no EEE, Reino Unido e Suíça (mensagem do próprio AdSense ou restrição regional).
5. Aprovar o texto de privacidade acima.
6. Autorizar a aplicação de `prisma/sql/20261223_article_editorial_review.sql` em produção, quando quiser usar os campos de revisão. Sem a tabela, o painel funciona e apenas desativa esses campos.
