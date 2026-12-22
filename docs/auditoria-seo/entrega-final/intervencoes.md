# Itens que exigem sua intervenção

## Decisões e autorizações

1. **Autorizar, ou não, a implantação.** Cada etapa do `plano-implantacao.md` depende de autorização: snapshot, migrações, merge da PR #4, deploy e aplicação de cada lote.
2. **Revisar e aprovar os 7 lotes** em `../fase5-2/lote-XX/`, artigo por artigo. Em especial:
   - o artigo 38, reescrito;
   - o GTA 6 (21);
   - o artigo 69, que depende do resultado da sessão de 21/12 na Câmara.
3. **Ajustes de layout sugeridos** (`fase6-resultados.md`, seção 2). Nenhum foi aplicado, para preservar o layout aprovado:
   - o contraste de três tons;
   - o `h4` do quadro de autoria;
   - o estouro do cabeçalho a 360 px, que já existe em produção.
4. **AdSense:** decidir quando ativar a mensagem de consentimento e quando enviar o site para avaliação. Nada foi feito.

## Ações que só você pode fazer

5. **Licenças das imagens.** Abrir a página de origem de cada candidata e confirmar licença, autor e dimensões. A rede do ambiente de testes bloqueou Wikimedia, NASA, ESA, ESO, DVIDS, EurekAlert e os bancos de imagens. Depois, enviar as aprovadas pelo painel (`/media`).
   - **Kits de imprensa:** pedir imagens e termos à Vitestro, à Rockstar, à Bandai Namco, à CD Projekt Red, à House House e à Ubisoft, conforme o inventário.
6. **Origem das capas enviadas pelo painel.** Informar a origem das capas dos artigos 68 (Hubble) e 69 (marco legal).
7. **MailerLite:** confirmar se o link do botão "Newsletter" (`preview.mailerlite.io/.../share`) é o definitivo.
8. **HSTS:** conferir no domínio real com `curl -sI https://www.futuroagora.tech`. É um teste só de leitura.
9. **INP e Core Web Vitals reais:** acompanhar no Search Console, no relatório "Principais métricas da Web". Isso depende de tráfego real.
10. **Pendências factuais** (41, listadas em `../fase5-2/consolidado/reconferencia-pendencias.md`). Nenhuma delas está afirmada nos textos. Se quiser incluir alguma informação, ela precisa ser confirmada antes.
11. **Neon:** se quiser o ensaio também no Neon (etapa 2 do plano), criar o branch a partir do snapshot ou autorizar que eu o crie. Não criei nenhum recurso no Neon.
