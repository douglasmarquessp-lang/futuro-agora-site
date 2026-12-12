# Validação integrada e lançamento

## Ambiente e resultados

A regressão usa uma cópia limpa do código, Chromium e PostgreSQL 16 descartável. O schema da `main` foi montado localmente e os quatro SQLs versionados foram aplicados em ordem. Os testes criam matérias sintéticas e bloqueiam requisições externas no navegador.

| Verificação | Resultado |
| --- | --- |
| Instalação, TypeScript e build | `npm ci`, `tsc --noEmit` e `npm run build` aprovados. A compilação é separada dos comandos de schema. |
| Dependências | `npm audit` sem vulnerabilidades conhecidas na auditoria. |
| Testes unitários | Cinco verificações aprovadas para sessão, validação de formulário, HTML e JSON-LD. |
| Painel e autorização | Login, saída, revogação, cota persistente, bloqueio de alteração sem sessão, edição de campos e slug, rascunho, publicação, destaque, tendências, despublicação e exclusão validados com a suíte do painel. |
| Portal e SEO | Home, notícias, pesquisa, páginas institucionais, sanitização, URL canônica, Twitter Cards, dados estruturados, `robots.txt`, sitemap, News Sitemap e RSS verificados. O News Sitemap excluiu um artigo com publicação superior a 48 horas. |
| Monetização | Presença de AdSense, `ads.txt` e formulário MailerLite conferidos no build local. O POST do formulário já foi simulado na Fase 6. |

Todas as verificações executadas nesta rodada passaram. O npm emitiu avisos sobre scripts de instalação do Prisma, e o Node emitiu um aviso de detecção do tipo de módulo ao executar os testes unitários. Ambos os comandos terminaram com sucesso.

A [suíte reproduzível](testes-painel.md) roda com `npm run test:admin`. A configuração da plataforma de consentimento, a entrega e o descadastro reais da newsletter e as ferramentas do Google dependem das contas externas. A exibição visual e as datas do acervo real, assim como a latência com tráfego de produção, ainda precisam ser avaliadas no ambiente de lançamento.

## Ordem de lançamento

1. Após aprovação do merge e das alterações de banco, confira o backup recuperável do Neon e valide as configurações da Vercel. Use credenciais diferentes no Preview e em produção. Confirme Node.js compatível, `DATABASE_URL` e `ADMIN_SESSION_SECRET`, e planeje a rotação de `ADMIN_PASSWORD`. Configure e valide a solução de consentimento conforme a [revisão de monetização](monetizacao-privacidade.md).
2. Durante a janela de implantação, evite recompilar a versão antiga da `main`. Seu comando de build ainda executa `prisma db push` com o schema antigo e pode entrar em conflito com as tabelas aditivas.
3. Aplique os SQLs nesta ordem, conforme o estado do banco. Execute a criação do índice concorrente fora de um bloco de transação explícito.
   - [Sessões e tentativas de login](../prisma/sql/20261210_admin_security.sql)
   - [Primeira publicação](../prisma/sql/20261211_article_publication.sql)
   - [Edição editorial](../prisma/sql/20261212_article_editorial_edit.sql)
   - [Índice de artigos públicos](../prisma/sql/20261212_article_indexes.sql)
4. Implante a versão revisada e confira no log o comando `prisma generate && next build --webpack`. Faça a verificação do painel e das rotas públicas no ambiente correto. Se for necessário reverter a aplicação, use um deployment anterior já compilado e preserve as tabelas aditivas para análise.
5. Depois que uma matéria tiver data de publicação confirmada, confira que `/news-sitemap.xml` responde com HTTP 200 e inclui a URL correta. Só então envie o sitemap de notícias ao Search Console. A comunicação do RSS pode seguir após confirmar a leitura do feed publicado.
