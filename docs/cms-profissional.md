# CMS profissional do Futuro Agora

## Auditoria e plano

A base é a revisão `daf7883` da main. A branch `melhorias/seo-seguranca` já estava incorporada. O portal usa Next.js App Router, React, Prisma e PostgreSQL do Neon. A Vercel compila sem modificar o schema. O painel autentica com uma senha administrativa, sessão assinada revogável, cookie HTTP-only e cota persistente no PostgreSQL. As ações do servidor autorizam e validam as operações editoriais.

O conteúdo existente é HTML ou texto no próprio artigo. A capa era cadastrada por URL e não havia armazenamento de uploads no repositório. As páginas públicas já tinham canonical, Open Graph, Twitter Cards, NewsArticle, BreadcrumbList, RSS, sitemap e News Sitemap. As datas/editoriais usam registros independentes das visualizações. AdSense e MailerLite são integrações externas. O principal formulário administrativo carregava o acervo em uma lista única e usava um campo textual para o corpo. O controle de tendências já existia. A troca de slug deixava o endereço anterior sem rastro, e as sugestões usavam apenas matérias recentes.

O plano foi preservar HTML e URLs existentes e acrescentar, em ordem, persistência aditiva, ferramentas do editor, upload, metadados, redirecionamentos, recomendações, filtros e validação de regressão.

## Uso e configuração

- O editor mantém uma área HTML/texto, com editor visual TipTap carregado sob demanda. Markdown pode ser colado e convertido, e a prévia usa o sanitizador do portal. O cálculo de leitura usa 200 palavras por minuto e pode ser aplicado ao campo existente. O modo HTML permite revisar o original antes de editar conteúdos com formatação específica.
- A capa pode usar uma URL cadastrada ou um upload. JPEG, PNG e WebP estáticos são decodificados e reprocessados pelo Sharp, sem metadados da imagem original. O limite é 3,5 MB por arquivo, 24 milhões de pixels na entrada e 1.920 pixels por lado na saída. As imagens WebP têm URL imutável por hash e ficam no PostgreSQL, fora do sistema de arquivos da Vercel. O CMS reserva até 96 MiB para mídia e reutiliza arquivos idênticos.
- As URLs de mídia são públicas, inclusive quando associadas a um rascunho. Use imagens apropriadas para publicação. O upload e a prévia exigem sessão administrativa e origem do próprio site. Imagens externas são carregadas pelo navegador. O servidor não baixa URLs informadas no editor.
- O painel oferece campos de título SEO, descrição, tags, texto alternativo, crédito e legenda, além de filtros, paginação e confirmação de exclusão. Artigos similares são selecionados por categoria, tags, termos do título e, por último, novidades gerais. O slug anterior de uma matéria publicada redireciona para o atual; rascunhos mantêm acesso restrito.
- O salvamento de rascunho é explícito. Autosave editorial com múltiplas abas requer controle de versões e recuperação de conflitos e permanece para uma evolução posterior. Os artigos já publicados continuam disponíveis nas URLs anteriores; nenhum conteúdo legado é regravado pelo SQL.

## Deploy e rollback

1. Use um banco isolado no Preview. Se ele começar vazio, monte primeiro o schema original e aplique os SQLs anteriores na ordem do [guia de lançamento](validacao-lancamento.md).
2. Aplique [o SQL aditivo do CMS](../prisma/sql/20261213_professional_cms.sql) antes de testar o editor. A integração usa a `DATABASE_URL` atual, com acesso de escrita nas novas tabelas. Continue usando `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET`. Não há novas variáveis nem contratação de armazenamento.
3. Compile com a versão de Node definida em `package.json`. Rode `npm test` e `npm run test:admin` seguindo o [ambiente isolado de testes](testes-painel.md).
4. Após aprovação, confirme a recuperação no Neon e aplique o SQL aditivo no banco de produção antes de promover o deploy revisado. O build só gera o cliente e compila. Confirme o painel, uma prévia Markdown, um upload e os XMLs.
5. Para voltar o código, promova o último deployment estável da Vercel. Preserve as tabelas aditivas. O deploy antigo lê os artigos em HTML. As URLs novas de mídia e redirecionamentos dependem da versão que oferece essas rotas, então a volta precisa considerar links publicados durante a janela.

## Dependências e limites

O editor usa `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-image` e `@tiptap/extension-table`. A conversão usa `marked`; o processamento de imagens usa `sharp`. As ferramentas de lint foram executadas fora do projeto. O acervo continua indexável pelo sitemap geral, e o News Sitemap mantém a janela de 48 horas e a exigência de uma data confirmada.

A prévia do editor verifica a formatação e a sanitização do corpo. O snippet de SEO usa os campos preenchidos como referência, e a exibição na busca depende do Google. As métricas reais de Core Web Vitals e a renderização de amostras do acervo completo exigem validação após uma implantação aprovada. O armazenamento atual tem uma cota local. A retirada de mídias sem referência exige revisão das matérias e das URLs públicas antes de qualquer remoção.

## Validação desta revisão

| Verificação | Resultado |
| --- | --- |
| Build, TypeScript e lint | Build de produção, `tsc --noEmit` e os quatro controles estáticos de ESLint executados com sucesso. |
| Dependências | `npm audit` retornou zero vulnerabilidades conhecidas. |
| Aplicação web | Cinco testes unitários e regressão Chromium aprovados em PostgreSQL 16 descartável, com a sequência de SQLs da implantação. |
| Editor e uploads | Markdown com tabela e link, editor visual, prévia, persistência de HTML sanitizado, rejeição de arquivo falso, upload PNG e leitura do WebP público testados. JPEG e WebP de entrada seguem o mesmo pipeline e não tiveram teste de navegador dedicado. |
| Portal e painel | Responsividade do formulário a 390 px, campos editoriais, CRUD, rascunho, URL antiga com 308, SEO, sitemap, RSS, noindex, revogação de sessão, acesso à API e cota de login testados. |
| Etapas pendentes | Acervo real, publicação em produção e Core Web Vitals de campo aguardam a revisão. |

Durante a integração foram corrigidos o tipo de bytes no Prisma e a interferência da sugestão automática de slug ao preencher o campo. A suíte passou a distinguir o filtro do campo editorial, aguardar o término da ação antes de verificar o 308 e esperar HTML sanitizado ao reabrir a matéria.
