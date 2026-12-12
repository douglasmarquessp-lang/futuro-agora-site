# Banco e desempenho

## Implantação

A compilação usa `prisma generate` e `next build --webpack`. O cliente Prisma é gerado a partir do schema versionado. Alterações de banco são aplicadas separadamente.

1. Em PostgreSQL isolado com o schema anterior, aplique os SQLs das fases 2 e 4, se ainda estiverem pendentes. Em seguida, aplique [o SQL de edições editoriais](../prisma/sql/20261212_article_editorial_edit.sql).
2. Execute [o SQL do índice](../prisma/sql/20261212_article_indexes.sql) em sessão separada, fora de uma transação explícita. Confira, via catálogo PostgreSQL, que o índice está válido antes de usá-lo como referência para os planos de consulta.
3. Valide rotas, buscas, paginação, visualizações e o sitemap. Para produção, agende os comandos separadamente após aprovação. O SQL da Fase 5 é aditivo e funciona com a versão anterior do portal. A criação do trigger requer um bloqueio breve de DDL. Se um índice concorrente falhar, confira `pg_index.indisvalid` antes de tentar novamente.
4. Após a implantação, o sitemap passa a informar a última edição registrada ou, quando houver apenas a primeira publicação confirmada, a data dessa publicação. Datas antigas em `updatedAt` misturam edições e visualizações. Qualquer preenchimento histórico deve partir de evidência editorial.

O contador faz uma atualização atômica em `views` e mantém `Article.updatedAt` intacto. O trigger de edição reage a alterações de conteúdo e metadados editoriais. Flags de destaque, publicação e tendências, bem como contadores, ficam fora desse registro. A primeira publicação permanece em `ArticlePublication.publishedAt`, que já atende aos feeds sem acrescentar uma coluna obrigatória à tabela principal.

## Consultas e cache

- A home consulta apenas o destaque, as dez matérias recentes e até cinco matérias em alta, com prioridade editorial e ordenação por visualizações em cada grupo. O ticker lê apenas cinco títulos. As duas consultas de apresentação são compartilhadas em cache com revalidação a cada 20 segundos e invalidadas nas operações do painel.
- Notícias, categorias e pesquisa carregam 24 cartões por página, com ordenação estável por criação e ID. Os cartões deixam de carregar o corpo dos artigos. O índice planejado atende o filtro de publicação e a ordenação recente. Use `EXPLAIN (ANALYZE, BUFFERS)` em dados representativos para revisar seletividade, custo da contagem e páginas profundas.
- A busca preserva a correspondência por trecho no título, resumo, conteúdo e categoria. Um índice BTREE comum não acelera o padrão `ILIKE '%termo%'`. Considere `pg_trgm` ou busca textual após medir a frequência e latência das consultas. Um índice sobre `views` aumentaria o custo de cada visualização e ficou pendente de medição.
- As miniaturas são carregadas sob demanda, com espaço reservado. A imagem do destaque recebe prioridade. As URLs de imagens mantêm a origem cadastrada pela redação. Compressão e tamanhos responsivos dependem das origens das capas.
- O AdSense mantém o carregamento assíncrono e o MailerLite continua usando links e envio de formulário. A eficácia do carregamento externo, consentimento e impacto em métricas de experiência ficam para a validação no Preview e a revisão de monetização.
