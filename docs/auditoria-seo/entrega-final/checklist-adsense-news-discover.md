# Checklist AdSense, Google News e Discover — situação em 22/12/2026

Este checklist atualiza os anteriores. Os requisitos oficiais e os links do Google estão em:

- `../fase5-1-checklist-adsense.md`, para o AdSense;
- `../fase5-checklist-adsense-news-discover.md`, para o News e o Discover.

Ele não garante aprovação nem inclusão: a decisão é do Google. **O site não foi enviado ao AdSense.**

Legenda: ✅ atendido na branch (verificado em teste) · ⚠️ depende de aprovação ou ação sua · ❌ pendente.

## AdSense

| Requisito | Situação |
|---|---|
| Conteúdo original e útil | ⚠️ Os 69 artigos têm propostas revisadas na Fase 5.2, com fontes, contexto e links internos. Só valem depois de aplicadas |
| Direitos autorais das imagens | ❌ 64 capas ainda sem licença confirmada. Há 5 candidatas localizadas, e as demais dependem da conferência manual (inventário 5.2) |
| Política de privacidade com cookies de terceiros e Google | ✅ |
| Consentimento no EEE, Reino Unido e Suíça (CMP certificada) | ⚠️ Ativar a mensagem do próprio AdSense quando decidir (passo a passo no checklist 5.1, seção 2) |
| ads.txt | ✅ `public/ads.txt` com uma linha `google.com, pub-…, DIRECT, f08c47fec0942fa0`. Conferir no domínio após o deploy |
| Anúncios fora de painel e institucionais; patrocínio identificado | ✅ `test:admin` e `npm test` |
| Responsável identificado (Douglas Marques), sem selos ou alegações de parceria com o Google | ✅ |
| Navegação e experiência | ✅ Lighthouse 93–100 em desempenho e 92–96 em acessibilidade. Contraste do menu e do botão, títulos e estouro do cabeçalho corrigidos na homologação (320 a 1280 px sem rolagem horizontal). Opcional: contraste dos textos do rodapé |

## Google News

| Requisito | Situação |
|---|---|
| Datas corretas e visíveis; nenhuma data inventada | ✅ As 65 datas desconhecidas foram preservadas, e o sitemap de notícias só traz datas comprovadas |
| Autoria e página "Sobre"/contato | ✅ |
| Notas de correção públicas e política de correções | ✅ `/politica-de-correcoes` e notas por artigo (aplicadas junto com os lotes) |
| Títulos sem exagero; fato separado de opinião e especulação | ⚠️ Revisados nas propostas 5.1 e 5.2; valem após a aplicação |
| Sitemap de notícias e RSS válidos | ✅ `seo:audit` |

## Discover

| Requisito | Situação |
|---|---|
| `max-image-preview:large` e imagem de 1200 px ou mais | ✅ Meta tag. ❌ Parte das capas atuais tem largura menor ou origem incerta: ver inventário |
| Sem clickbait | ⚠️ Títulos revisados nas propostas, como no artigo 38 |
| Imagens sintéticas identificadas | ✅ Legenda "Imagem ilustrativa gerada por IA" nas 5 identificadas |
