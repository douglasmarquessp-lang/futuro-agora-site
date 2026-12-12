# Testes do painel administrativo

O destaque principal usa a marcação do painel e recorre à matéria recente quando nenhum destaque estiver marcado. A seção Em Alta prioriza os artigos públicos sinalizados. Dentro de cada grupo, a ordem continua sendo por visualizações. O portal completa até cinco posições com matérias públicas.

## Executar a regressão

Use um PostgreSQL descartável, vazio e acessível pelo loopback. Crie o schema de artigos e aplique os SQLs das fases 2, 4 e 5 nesse banco. Configure `DATABASE_URL`, `ADMIN_E2E_PASSWORD` e `ADMIN_E2E_SESSION_SECRET` localmente com credenciais sintéticas. Use uma chave de assinatura de pelo menos 32 bytes, diferente da senha.

```sh
npm ci
npx playwright install chromium
npm run build
npm run test:admin
```

Para usar um Chromium já instalado, indique seu executável com `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. A suíte inicia o Next.js em uma porta local, bloqueia requisições externas e remove as matérias sintéticas ao terminar. Use um banco novo para cada execução independente, pois tentativas de login compartilham a cota do banco usado pelo teste.

O roteiro cobre acesso restrito, senha inválida, cookie assinado, campos editoriais, troca de artigo em edição, rascunho privado, alteração de slug, publicação, destaque, tendências, despublicação, exclusão revogação de sessão após logout, bloqueio sem sessão e limite persistente de login. A regressão integrada também verifica sanitização, metadados, indexação, sitemaps, RSS e páginas públicas. Veja o [registro de validação e lançamento](validacao-lancamento.md).
