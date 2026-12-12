# Google News, Discover e RSS

O [sitemap de notícias](https://www.futuroagora.tech/news-sitemap.xml) lista até 1.000 matérias públicas cuja primeira publicação foi confirmada nas últimas 48 horas. O [sitemap geral](https://www.futuroagora.tech/sitemap.xml) continua incluindo o acervo publicado. O [feed RSS](https://www.futuroagora.tech/rss.xml) disponibiliza até 50 matérias públicas, priorizando a data de publicação confirmada e usando a data de criação para ordenar as demais.

## Preparação do banco

Aplique [o SQL aditivo da Fase 4](../prisma/sql/20261211_article_publication.sql) primeiro no ambiente isolado. Ele cria uma tabela de datas e um trigger que registra a primeira publicação dos artigos criados após a mudança. Editar, despublicar ou republicar uma matéria preserva a primeira data confirmada. A exclusão remove o registro associado. Artigos existentes sem histórico confiável mantêm a data de registro visível, sem data de publicação no RSS ou nos metadados.

Preencha datas históricas somente a partir de registros editoriais verificáveis. Avalie um procedimento de preenchimento antes da implantação. O build da aplicação continua separado da alteração do banco. Com o schema anterior, o RSS funciona sem datas de publicação e o sitemap de notícias retorna 503 até a aplicação do SQL.

## Revisão editorial

- **Autoria.** O perfil de Douglas Marques está vinculado à página Sobre Nós. Para outros colaboradores, acrescente perfis com identidade e histórico confirmados antes de vincular a biografia às matérias.
- **Capas.** Para Discover, use arquivos rastreáveis com pelo menos 1.200 px de largura, de preferência com enquadramento horizontal e imagem representativa da matéria. Confira direitos de uso, crédito e descrição alternativa. A página solicita `max-image-preview:large` quando há uma capa utilizável nos metadados. O código não mede as dimensões nem a disponibilidade das capas existentes.
- **Transparência.** A página Sobre Nós identifica o editor e o contato para solicitações de correção. Vale confirmar com a redação quem responde pela publicação, como as correções são sinalizadas e como matérias patrocinadas são identificadas antes de divulgar políticas editoriais.
- **Validação depois da implantação.** Envie os dois sitemaps no Search Console, verifique matérias representativas com Inspeção de URL e teste seus dados estruturados. Confira o feed em um leitor RSS. A data de atualização editorial permanece pendente da separação entre edições e visualizações.

[Documentação do Google sobre sitemap de notícias](https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap) · [Orientações para o Discover](https://developers.google.com/search/docs/appearance/google-discover)
