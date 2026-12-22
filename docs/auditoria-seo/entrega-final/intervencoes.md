# Itens que exigem sua intervenção

## Decisões e autorizações

1. **Autorizar, ou não, a implantação.** Cada etapa do `plano-implantacao.md` depende de autorização: snapshot, migrações, merge da PR #4, deploy e aplicação de cada lote.
2. **Revisar e aprovar os 7 lotes** em `../fase5-2/lote-XX/`, artigo por artigo. Em especial:
   - o artigo 38, reescrito;
   - o GTA 6 (21);
   - o artigo 69, atualizado em 22/12 com o adiamento da votação para fevereiro de 2027.
3. **Layout.** O contraste, a hierarquia de títulos e o estouro a 360 px foram corrigidos na homologação. Fica opcional subir a opacidade dos textos cinza do rodapé e do destaque para o contraste AA completo (`homologacao.md`, seção 1).
4. **AdSense:** decidir quando ativar a mensagem de consentimento e quando enviar o site para avaliação. Nada foi feito.

## Ações que só você pode fazer

5. **Licenças das imagens.** Abrir a página de origem de cada candidata e confirmar licença, autor e dimensões. A rede do ambiente de testes bloqueou Wikimedia, NASA, ESA, ESO, DVIDS, EurekAlert e os bancos de imagens. Depois, enviar as aprovadas pelo painel (`/media`).
   - **Kits de imprensa:** pedir imagens e termos à Vitestro, à Rockstar, à Bandai Namco, à CD Projekt Red, à House House e à Ubisoft, conforme o inventário.
6. **Origem das capas enviadas pelo painel.** Informar a origem das capas dos artigos 68 (Hubble) e 69 (marco legal).
7. **MailerLite:** fazer o teste manual descrito em `homologacao.md`, seção 7, para confirmar se o link do botão "Newsletter" (`preview.mailerlite.io/.../share`) recebe inscrições. O host não abre deste ambiente.
8. **HSTS:** conferir no domínio real com `curl -sI https://www.futuroagora.tech`. É um teste só de leitura.
9. **INP e Core Web Vitals reais:** acompanhar no Search Console, no relatório "Principais métricas da Web". Isso depende de tráfego real.
10. **Pendências factuais** (41, listadas em `../fase5-2/consolidado/reconferencia-pendencias.md`). Nenhuma delas está afirmada nos textos. Se quiser incluir alguma informação, ela precisa ser confirmada antes.
11. **Homologação:** autorizar, ou não, o branch `homologacao-fase7` do Neon e o preview com banco próprio (`homologacao.md`, seção 5). Nada foi criado.
12. **Vercel:** conferir que a `DATABASE_URL` de produção está marcada só para Production, e decidir se fixa `"node": "24.x"` (`homologacao.md`, seção 4).
