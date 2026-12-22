# Fase 8: migração definitiva do FuturoAgora.tech para a Netlify

> **Fase 8.1 concluída: somente leitura (22/12/2026).** Nenhum recurso foi criado, nenhum deploy foi feito e nada foi gravado no banco de produção, na Vercel, no DNS ou na `main`.
> **Fase 8.2 concluída (22/12/2026, 17:40 UTC):** branch de backup no Neon e `pg_dump` 17 verificado, com a restauração testada e 17 de 17 tabelas idênticas. Ver `backup-e-recuperacao.md`.
> **Fase 8.3 concluída (22/12/2026):** projeto `futuroagora-tech` criado na Netlify, protegido, sem Git e sem deploy. Ver `preparacao-netlify.md`.
> **Fase 8.4 concluída (22/12/2026):** as 4 migrações aditivas foram aplicadas no banco de produção, com os dados existentes intactos e a Vercel funcionando. Ver `migracoes-producao.md`.
> **Fase 8.5 concluída (22/12/2026):**
> - merge do PR #4 na `main` (`c873f4f`), com a Vercel cancelando o build;
> - deploy de produção `6b2ad0fe7fd76a0a74fdfa40` no projeto `futuroagora-tech`, ainda protegido e com o domínio público na Vercel.
>
> Ver `implantacao-netlify.md`.
> **Fase 8.6 concluída (22/12/2026):** testes manuais aprovados; registros da Netlify, conexão com o banco e integridade dos dados conferidos (`implantacao-netlify.md`, seção 9).
>
> **Fase 8.7 planejada, não executada:** ver `transferencia-dominio.md`. Depende de o `www` virar o domínio principal na Netlify e da sua aprovação.
>
> As etapas 8.7 a 8.9 estão **preparadas e não executadas**. Cada uma depende da sua autorização expressa (seção 4).
> Este documento substitui `fase7-3/plano-migracao-definitiva.md`.

## 1. Diagnóstico de prontidão (Fase 8.1)

### 1.1 Código, PR e testes

| Item | Situação |
|---|---|
| `main` | `98cece3`, merge da PR #3 (16/12). É exatamente o que está no ar na Vercel |
| `melhorias/indexacao-seo` | `682eeee`: 73 commits à frente da `main`, 0 atrás |
| PR #4 | Aberta, **rascunho**, `mergeable: clean`, 423 arquivos |
| Último código aprovado | `7a60ba1` (capas, aprovado na conferência visual). `682eeee` só acrescenta documentação |
| Correções incluídas | Contador protegido e revalidação assinada (`5ffcb2f`), cabeçalhos de segurança no 401 (`7cb2686`) e capas (`7a60ba1`). Todos estão no histórico da branch |
| Proteção da `main` no GitHub | **Nenhuma** (`Branch not protected`) |
| Testes (Fase 7.5) | Unitários 95/95 · capas 12/12 combinações, CLS 0 · homologação real 16/16 · painel 13 · legado 6 · datas 6 · correções 9 · migração 5 · ensaio 12 · script de migração 4 · SEO 3 + 2 + 6 · cache 6 |

### 1.2 Homologação depois dos seus testes manuais (registros da Netlify)

| Item | Resultado |
|---|---|
| Deploy `6b2aaaac74074af06bdb3c1e` (`7a60ba1`) | `ready`. Verificação de segredos: 462 arquivos, 0 ocorrências |
| Requisições depois do deploy | 19 × 200 (home, categoria, matéria do GPT-Ada, pesquisa e arquivos estáticos), 11 × 401 (acessos antes do login), 1 × 204. **Nenhuma resposta 5xx** |
| `/media` | Todas as requisições do dia responderam 200 `image/webp`, inclusive a capa do GPT-Ada (16:06 UTC). Depois do deploy, o navegador usou a cópia em cache: a rota tem cache imutável de 1 ano, então não houve nova requisição |
| Artigo GPT-Ada | Continua na homologação, publicado. **Não** será copiado para a produção |

### 1.3 Créditos da Netlify

- O conector não expõe o saldo nem o consumo. **Confira você mesmo:** app.netlify.com → equipe → **Billing → Usage**.
- **Referência pública:** o plano Personal traz 1.000 créditos por mês (US$ 9). Cada deploy de produção bem-sucedido consome 15 créditos; previews não consomem. Créditos não usados não passam para o mês seguinte. Fontes: [planos](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) e [como os créditos funcionam](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/).
- **Projeção da Fase 7.3:** cerca de 90 mil visualizações por mês cabem no plano, com o cache atual.

### 1.4 Neon

| Item | Valor |
|---|---|
| Projeto | `solitary-voice-16063315`, região `aws-sa-east-1`, PostgreSQL **17.12** |
| Organização | **"Vercel: FA": organização gerenciada pela Vercel** (integração do Marketplace), plano `free_v3` |
| Branches | `main` (`br-snowy-art-acks0116`, produção; a Vercel marcou exclusão e movimentação como restritas) e `homologacao-fase7`. Total: 2 de 10 |
| Snapshots | Nenhum |
| Computação em dezembro (até 22/12) | 30,6 CU-h no projeto todo; o branch de produção usou 29,6 CU-h. Limite do plano gratuito: 100 CU-h por mês por projeto |
| Armazenamento | Banco de 9,3 MB (branch com 33 MB). Limite: 1 GB por projeto |
| Endpoint | 0,25 CU fixo, suspende após 5 minutos sem uso (não dá para desligar no plano gratuito) |
| Histórico para restauração (PITR) | **6 horas** (`history_retention_seconds = 21600`) |
| Erros na Vercel (7 dias) | 10 ocorrências de `Can't reach database server` ao acordar o banco (home, ticker e matérias). O Prisma espera só 5 s por padrão |

Fontes: [planos do Neon](https://neon.com/docs/introduction/plans), [integração gerenciada pela Vercel](https://neon.com/docs/guides/vercel-managed-integration), [transferência de projetos](https://neon.com/docs/manage/orgs-project-transfer).

### 1.5 Inventário de produção (consultas SELECT)

| Item | Valor |
|---|---|
| Artigos | **69**, todos publicados, com 69 slugs distintos. Nenhum artigo de teste ou da homologação (padrões `e2e-`, `homologacao`, `seo-audit`, `openai-apresenta-gpt-ada`) |
| Datas | `createdAt` de 02/07/2026 09:49 a 19/12/2026 14:36. Última alteração: 19/12/2026 14:36:41 |
| Data de publicação registrada (`ArticlePublication`) | 3 registros. **66 artigos sem registro**, que exibem a data de criação; nada será inventado |
| Capas | 67 externas e 2 em `/media`. 2 mídias, com 240.824 bytes no total |
| Visualizações | 9.061 no total |
| Outras tabelas | `AdminSession` 1 · `AdminLoginAttempt` 2 · `ArticleCms` 2 · `ArticleEditorialEdit` 1 · `ArticlePublication` 3 · `ArticleSlugRedirect` 0 |
| Gatilhos em `Article` | `article_publication_timestamp` e `article_editorial_edit_timestamp` |
| Tabelas das 4 migrações | **Ausentes** (`ArticleDateAudit`, `ArticleEditorialReview`, `ArticleCorrectionAudit`, `ArticleCorrectionNote`), como esperado |
| Impressão dos ids e slugs | md5 `96e9aaad153c2da450cf875c327cbcfd`, para comparar antes e depois da migração |

### 1.6 Vercel e domínio

| Item | Valor |
|---|---|
| Projeto | `futuro-agora-site` (`prj_7tCFWhXGTaObrakV7o3zWoPr6OGY`), equipe `fa15`, Node 24.x |
| Deploy de produção atual | `dpl_F2e1jiFo77TX2wcmGEppLqmfAY2B` (`main` `98cece3`), candidato a rollback. O anterior é `dpl_C8An17NC5Jo9B6pT2Kv8SZ85qRk6` (`47a8720`) |
| Domínios | `www.futuroagora.tech` (primário) e `futuroagora.tech` (308 para o `www`), ambos verificados |
| DNS | Na **Hostinger** (`lunar.dns-parking.com` e `solar.dns-parking.com`). Raiz: A `216.198.79.1`. `www`: CNAME `53bce4bd9b8875ba.vercel-dns-017.com` |
| HTTPS | `strict-transport-security: max-age=63072000` (2 anos), sem `includeSubDomains` e sem `preload` |
| Respostas atuais | `www`: 200 em `/`, `robots.txt`, `ads.txt`, `sitemap.xml`, `news-sitemap.xml` e `rss.xml`. HTTP responde 308 para HTTPS |
| Proteção dos previews | Login da Vercel em tudo, exceto domínios próprios |
| Variáveis | Todas do tipo **sensitive**: a Vercel não mostra o valor depois de salvo. `DATABASE_URL`, `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` em Production. O preview tem `ADMIN_SESSION_SECRET` (todas as branches), variáveis da integração Neon (`DATABASE_URL_*`) e as variáveis de uma branch antiga. O código só lê `DATABASE_URL`, que não existe no preview desta branch |
| Pushes da branch | Cada push gera um preview na Vercel (o último, de `682eeee`, está protegido por login). **O merge na `main` publica automaticamente na Vercel**, a menos que isso seja desligado antes |

### 1.7 Dependências e segredos

- `npm audit`: **0 vulnerabilidades**, inclusive nas dependências de produção.
- **Atualizações de correção disponíveis:** `next` 16.5.3, `sanitize-html` 2.19.0 e `@tiptap` 3.35.3. Nenhuma tem alerta de segurança, então não serão atualizadas agora, para não publicar código que não passou pela homologação.
- **Segredos:** a árvore de arquivos e o histórico completo do Git estão limpos. Nenhum `.env` jamais foi versionado.

## 2. Achados que mudam o plano

1. **O banco depende da Vercel.**
   - **Situação:** o projeto Neon pertence a uma organização gerenciada pela Vercel. Segundo a documentação do Neon, **desinstalar a integração Neon na Vercel apaga a organização, os projetos e os dados**. Excluir o banco em Vercel → Storage apaga o projeto Neon; ele ainda pode ser recuperado por 7 dias, enquanto a integração existir. Uma organização desse tipo também não pode ser transferida.
   - **Regra permanente:** **nunca** desinstalar a integração Neon da Vercel, **nunca** excluir o banco em Vercel → Storage e **não** excluir a equipe da Vercel.
   - **Projeto `futuro-agora-site` da Vercel:** manter. Ele é o caminho de volta, e a documentação não garante o comportamento da exclusão com o banco conectado.
   - **Independência total da Vercel:** exigiria copiar o banco para outra organização, o que você vetou ("não transferir ou substituir o banco").
2. **As variáveis da Vercel não podem ser copiadas** (tipo sensitive).
   - **`DATABASE_URL` da Netlify:** você copia do console do Neon (seção 3.3). Recomendo acrescentar `connect_timeout=15` à URL, pelos erros de cold start (seção 1.4).
   - **`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` e `REVALIDACAO_SEGREDO`:** valores **novos**, exclusivos da produção na Netlify.
3. **Visitantes da equipe Netlify.**
   - **Situação:** a equipe tem o login da Netlify exigido para todos os deploys do projeto de homologação (`requiresSSOTeamLogin`, aplicado a `all`). Não ficou claro se essa regra vale só por projeto ou para a equipe toda.
   - **Risco:** se o projeto de produção do .tech nascer com ela, o site público responderia 401.
   - **Medida:** criado o projeto, ler as regras de acesso dele **antes** de qualquer teste. Se vier com login exigido, ajustar **só nesse projeto** (no painel: Project configuration → Access & security → Visitor access), e confirmar de novo depois do deploy e depois da troca do DNS.
4. **Backup exige `pg_dump` 17.** Esta máquina tem o 16, que se recusa a ler um servidor 17. O conda-forge (fonte liberada) tem o PostgreSQL 17.9, com `pg_dump`, `pg_restore` e servidor. Com isso, a restauração pode ser testada aqui, num servidor 17 descartável, sem criar nada no Neon além do branch de backup.
5. **"Pause project" da Vercel tira o site do ar.**
   - Para impedir que o merge publique na Vercel, use **Ignored Build Step = `exit 0`**, nunca a pausa.
   - Se um deploy escapar, use **Instant Rollback** para `dpl_F2e1jiFo77TX2wcmGEppLqmfAY2B`.
6. **DNS da Netlify** (documentação atual):
   - raiz: A `75.2.60.5`, um único registro A e **nenhum AAAA**;
   - `www`: CNAME para `futuroagora-tech.netlify.app`, com o `www` como primário;
   - propagação de até 24 h;
   - o certificado só é emitido depois de o DNS apontar para a Netlify.

   Fontes: [DNS externo](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) e [problemas de SSL](https://docs.netlify.com/manage/domains/troubleshooting/troubleshoot-ssl-and-https/).

## 3. Etapas preparadas (não executadas)

### 3.1 Fase 8.2: backup e reversão (pede autorização: branch no Neon e leitura completa do banco)

1. **Branch de backup:** criar no Neon o branch `backup-pre-netlify-AAAAMMDD` a partir da `main`. É instantâneo, sem cópia física, e ocupa 1 dos 10 branches.
2. **`pg_dump` 17:** formato custom (`-Fc`), feito a partir do branch de backup, para não carregar a produção. O arquivo fica **fora do GitHub**: na área temporária desta sessão, com permissão 600, e numa cópia que você baixa e guarda. A máquina desta sessão é temporária.
3. **Integridade:** registrar sha256 do arquivo, contagem por tabela, impressão dos ids, soma das visualizações e bytes das mídias, e conferir tudo com a seção 1.5.
4. **Restauração de teste:** num PostgreSQL 17 descartável nesta máquina, depois repetir as mesmas consultas. O backup só é aprovado se os números baterem.
5. **Recuperação sem perder alterações posteriores:**
   - não restaurar por cima da produção;
   - consultar o branch de backup e corrigir só as linhas afetadas;
   - o PITR cobre só 6 h, por isso o branch e o dump são necessários.
6. **Ponto de volta registrado:** Vercel `dpl_F2e1jiFo77TX2wcmGEppLqmfAY2B`, `main` `98cece3` e a tag `antes-netlify` (criada no merge).

### 3.2 Fase 8.3: projeto de produção na Netlify (pede autorização: criar projeto)

- **Projeto:** novo, `futuroagora-tech`, na mesma equipe. Separado da homologação e sem tocar em nenhum outro projeto.
- **Configuração** (já está no `netlify.toml`, testada na homologação):
  - Node 24, `npm run build`, adaptador `@netlify/plugin-nextjs`;
  - `Netlify-Vary` para `?page` e `?cat`;
  - Edge Function de acesso.
- **Git:** ligado a `main`, com **Deploy Previews e Branch deploys desligados**. Builds fora de `production` entram sozinhos no modo homologação (noindex).
- **Variáveis** (secretas, contexto **Production**; você cadastra pelo painel):
  - `DATABASE_URL`: só a de produção;
  - `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` e `REVALIDACAO_SEGREDO`: novos;
  - `HOMOLOGACAO_ACESSO`: **não** usar no site definitivo. Para testar pelo `*.netlify.app` antes do DNS, a alternativa é o próprio login da equipe Netlify nesse projeto, retirado antes da troca do DNS;
  - **sem** `FUTURO_AGORA_HOMOLOGACAO`.
- **Domínios:** `www.futuroagora.tech` (primário) e `futuroagora.tech`, adicionados ao projeto antes da troca do DNS. Ficam em "Awaiting External DNS".

### 3.3 Instruções para o celular Android: copiar a `DATABASE_URL` do Neon para a Netlify

1. No Chrome, abra `console.neon.tech` e entre com a mesma conta. A organização aparece como "Vercel: FA".
2. Projeto `neon-orange-pendant` → **Connect** → branch **main** → banco `neondb` → **Pooled connection** ligado → copie a URL.
3. Ao fim da URL, acrescente `&connect_timeout=15`.
4. Em `app.netlify.com`, abra o projeto `futuroagora-tech` → Project configuration → Environment variables → Add a variable. Chave `DATABASE_URL`, marque **Contains secret values**, escolha só o contexto **Production** e cole o valor.
5. Não cole a URL em nenhuma conversa nem em arquivo.

### 3.4 Fase 8.4: migrações (pede autorização expressa)

- **Antes de executar:**
  - os 4 arquivos só **criam** tabelas, índices, funções e gatilhos novos (conferido): nenhum `ALTER`, `DROP`, `DELETE` ou `UPDATE` em tabelas existentes;
  - o script pula o arquivo cuja tabela já existe e para no primeiro erro (`ON_ERROR_STOP`), revertendo aquele arquivo;
  - o código antigo da Vercel ignora tabelas novas, como mostrou o ensaio da Fase 7.1.
- **Execução:**

  ```
  DATABASE_URL=<produção, digitada por você> MIGRACOES_CONFIRM=aplicar-migracoes-aditivas MIGRACOES_TARGET=producao-autorizada bash scripts/deploy/aplicar-migracoes.sh
  ```

  Se a credencial não puder passar por esta sessão, execute você mesmo, pelo SQL Editor do Neon, os 4 arquivos na ordem.
- **Validação:**
  - as 4 tabelas, índices e gatilhos existem;
  - 69 artigos, mesma impressão md5, mesmas 2 mídias e soma de visualizações no mínimo igual à de antes;
  - slugs, categorias, autores e datas inalterados;
  - painel compatível.
- **Correções editoriais:** nenhuma.

### 3.5 Fase 8.5: GitHub e implantação (pede autorização: merge e deploy)

1. **Você, na Vercel** (celular): projeto `futuro-agora-site` → Settings → Git → **Ignored Build Step** → Custom → `exit 0` → Save.
2. **Conferir** que o preview do próximo push aparece como "Canceled" ou "Ignored".
3. **Tag** `antes-netlify` em `98cece3`.
4. **Merge** da PR #4, só com a sua autorização.
5. **Um único deploy de produção** na Netlify, com previews desligados: 15 créditos.
6. **Build e funções:** ler o estado do deploy e os registros de funções.

### 3.6 Fase 8.6: testes antes do DNS (pelo `futuroagora-tech.netlify.app`)

- **Escopo:** só leitura no banco de produção.
- **Páginas e rotas:** páginas, categorias, paginação, pesquisa, artigos, capas nas 3 formas e `/media`.
- **Arquivos públicos:** sitemaps, RSS, `robots.txt` e `ads.txt`.
- **SEO e segurança:** canonical para `www.futuroagora.tech`, Open Graph, JSON-LD, institucionais, redirecionamentos e cabeçalhos.
- **Sem noindex:** as páginas indexáveis não podem ter noindex; o painel e a pesquisa precisam ter.
- **Painel:** login e cache.
- **Pede autorização específica:**
  - upload, contador e revalidação, porque gravam no banco;
  - a sugestão é um **rascunho** de teste, nunca publicado, apagado em seguida.
- **Isolamento:** 0 artigos de homologação na produção.

### 3.7 Fase 8.7: domínio (pede autorização expressa para trocar o DNS)

- **Você anota na Hostinger** (DNS do `futuroagora.tech`): nameservers, A, AAAA, CNAME, CAA, MX, TXT e os TTL de cada um.
- **Registros que mudam:**

  | Registro | Hoje (consultado) | Depois |
  |---|---|---|
  | `@` | A `216.198.79.1` | A `75.2.60.5` (confirmar no painel da Netlify) |
  | `www` | CNAME `53bce4bd9b8875ba.vercel-dns-017.com` | CNAME `futuroagora-tech.netlify.app` |

  Apagar qualquer AAAA em `@` ou `www`. MX, TXT (Google, Search Console, AdSense) e CAA ficam como estão; o CAA, se existir, precisa permitir `letsencrypt.org`.
- **Tempos:** TTL de 300 s em `@` e `www` 24 h antes. Troca na madrugada. A propagação pode levar até 24 h.
- **HSTS de 2 anos:** sem certificado válido, quem já visitou o site vê um erro bloqueante. A emissão depende do DNS apontar para a Netlify; não há como emitir antes com DNS externo.
- **Gatilho de volta:** se, 30 min depois da troca, o certificado não cobrir os dois nomes, o DNS volta aos valores anotados.
- **Volta à Vercel:** recolocar A `216.198.79.1` e CNAME `53bce4bd9b8875ba.vercel-dns-017.com`. A Vercel mantém domínio e certificado.

### 3.8 Fase 8.8: validação depois da troca

Conferir:
- `https://` e `http://`, com e sem `www`: um salto até `https://www.futuroagora.tech/`, sem loop;
- certificado válido para os dois nomes;
- `server: Netlify`, **sem** login da equipe, **sem** Basic e **sem** noindex nas páginas indexáveis;
- noindex no painel e na pesquisa;
- canonical, sitemaps, RSS e `/media`;
- 404 e 500, CDN e painel;
- `/api/revalidar`: 404 sem segredo, 401 com assinatura inválida.

Não mexer em outras propriedades do Search Console.

### 3.9 Fase 8.9: observação (48 a 72 h, Vercel mantida)

- **Netlify, duas vezes por dia:** erros de funções, códigos HTTP e acertos de cache.
- **Créditos:** Billing → Usage, conferido por você.
- **Neon:** CU-h do mês. Hoje são 30,6 de 100; a Netlify soma o uso dela ao da Vercel, que continua acordando o banco só se receber visitas.
- **Search Console:** cobertura e sitemaps.
- **Painel:** funcionamento normal.
- **Sem crawlers extras.**
- **Falha grave:** voltar o DNS (3.7) e avisar.

## 4. Autorizações necessárias, na ordem

| # | O que | Quem executa |
|---|---|---|
| 1 | ~~8.2: branch de backup, `pg_dump` 17 e teste de restauração~~ **Concluída** | Feito, ver `backup-e-recuperacao.md` |
| 2 | 8.3: criar o projeto `futuroagora-tech` na Netlify | Eu crio; você cadastra os segredos (3.3) |
| 3 | 8.4: migrações aditivas na produção | Eu ou você (SQL Editor), com a sua autorização expressa |
| 4 | 8.5: Ignored Build Step na Vercel, merge e um deploy (15 créditos) | Você na Vercel; eu no merge e no deploy |
| 5 | 8.6: testes que gravam (rascunho de teste) | Eu, com autorização específica |
| 6 | 8.7: troca do DNS | Você na Hostinger, com o meu acompanhamento |

## 5. Riscos restantes

- **Certificado e HSTS:** possível janela de erro para visitantes recorrentes durante a emissão. A volta ao DNS da Vercel é o remédio.
- **Banco na organização da Vercel:** risco permanente de perda por ação na Vercel (seção 2, item 1).
- **Plano gratuito do Neon:**
  - PITR de 6 h;
  - 100 CU-h por mês: hoje há folga, mas o acompanhamento é necessário;
  - cold start, mitigado com `connect_timeout`.
- **`main` sem proteção no GitHub.** Sugestão para depois da migração: exigir PR para alterar a `main`.
- **Edição pelo painel antigo:** qualquer edição feita no painel antigo (Vercel) entre o backup e a troca do DNS fica fora do backup. Recomendação: não editar artigos entre a 8.2 e a 8.8.
