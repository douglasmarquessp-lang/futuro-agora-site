# Plano definitivo de migração do FuturoAgora.tech para a Netlify (NÃO executado)

> **Substituído por `../fase8/README.md`** (Fase 8.1, 22/12/2026), que corrige pontos deste plano: o banco pertence a uma organização Neon gerenciada pela Vercel (o projeto da Vercel não deve ser apagado), as variáveis da Vercel não podem ser copiadas e o backup exige `pg_dump` 17.

> Este documento substitui `fase7-2/transferencia-dominio-e-rollback.md`. Nada dele foi executado na Fase 7.3. Cada etapa depende da sua autorização expressa.
> Na Fase 7.3 **não** foram alterados: a `main`, o domínio, o DNS na Hostinger, o projeto da Vercel, o banco de produção, o FuturoAgora.com.br, o AdSense e o MailerLite.

## 1. O que mudou em relação ao plano da Fase 7.2

| Ponto | Plano anterior | Revisão |
|---|---|---|
| Merge na `main` | Merge da PR #4 com a Vercel ainda servindo | O merge **dispara sozinho um deploy de produção na Vercel**, com código novo. O plano agora desliga antes o deploy automático da `main` na Vercel (etapa A.2), para que nada mude em produção antes da hora |
| HTTPS na Netlify | "A Netlify emite o certificado quando o DNS propaga" | O `www` envia **HSTS de 2 anos** (`max-age=63072000`). Sem certificado válido na Netlify, quem já visitou o site recebe erro bloqueante, sem opção de prosseguir. A emissão não é instantânea: há relatos de horas e de bloqueio por registro CAA. O plano agora verifica o CAA, troca o DNS em janela de baixo tráfego e tem gatilho objetivo de volta (B.3) |
| Previews na produção da Netlify | Previews desligados | Além de desligá-los, o código agora liga o modo homologação em todo build da Netlify fora do contexto `production`. Nesses builds, a `URL` é o domínio oficial, e só ela não bastava. Em B.4 a variável `DATABASE_URL` fica restrita ao contexto Production |
| Rollback do banco | Restaurar o backup | Restaurar apaga o que foi gravado depois do backup. O plano agora prioriza reverter só o código ou o DNS, que preservam todos os dados, e descreve como recuperar seletivamente (seção 4.3) |

## 2. Situação atual (consultada em 22/12/2026, somente leitura)

| Item | Valor observado | Como foi obtido |
|---|---|---|
| `www.futuroagora.tech` | registros A `64.29.17.65` e `216.198.79.65` (faixas da Vercel) | resolvedor desta sessão |
| Servidor | `server: Vercel`, `x-vercel-id: iad1` | `curl -I` |
| Certificado | Let's Encrypt (YE1), só `www.futuroagora.tech`, válido de 10/12/2026 a 10/03/2027 | `openssl s_client` |
| HSTS | `max-age=63072000`, sem `includeSubDomains` e sem `preload` | cabeçalho |
| Raiz `futuroagora.tech`, NS, CAA, MX, TXT | **não consultados**: o resolvedor desta sessão só responde por hosts liberados | — |

**Antes da etapa B, você precisa anotar no painel da Hostinger** (DNS do `futuroagora.tech`) todos os registros: `@`, `www`, MX, TXT (verificações do Google, Search Console, AdSense) e **CAA**. São o caminho de volta. Também dá para conferir por um verificador público, como o DNSChecker.

## 3. Sequência

### Etapa A — Preparação (sem efeito para os visitantes)

1. **Backup do banco de produção**, conforme `fase7-1/procedimento-implantacao.md`:
   - branch de backup no Neon;
   - `pg_dump`;
   - anotar o horário exato (será a "hora T0" da seção 4.3).
2. **Desligar o deploy automático da `main` na Vercel**, antes do merge:
   - caminho: Vercel → projeto `futuro-agora-site` → Settings → Git → **Ignored Build Step** → "Custom" com o comando `exit 0`;
   - efeito: a Vercel deixa de gerar deploys a cada push e a produção atual continua no ar, intocada;
   - se um deploy escapar mesmo assim, use **Instant Rollback** (Deployments → deploy anterior → Instant Rollback).
3. **Marcar o ponto de volta do código:** criar a tag `antes-netlify` no commit atual da `main`.
4. **Migrações aditivas no banco de produção** (Fase 7.1, seção 3):
   - só criam tabelas e colunas;
   - o código antigo, ainda no ar na Vercel, ignora tudo isso e continua funcionando, como foi testado no ensaio da Fase 7.1 (`test:rehearsal`).
5. **Merge da PR #4 na `main`.** Com o passo 2 feito, a Vercel não publica nada.
6. **Criar o projeto de produção na Netlify** (novo, por exemplo `futuroagora-tech`, separado da homologação):
   - Import from Git → `douglasmarquessp-lang/futuro-agora-site`, branch `main`;
   - Deploy Previews e Branch deploys: **desligados**;
   - visibilidade do projeto: pública. O acesso pelo `*.netlify.app` continua protegido pela Edge Function.
7. **Variáveis** (secretas, contexto **Production**, escopos Builds, Functions e Runtime):
   - `DATABASE_URL`, `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET`: as mesmas da Vercel, copiadas de painel para painel;
   - `REVALIDACAO_SEGREDO`: valor novo e aleatório (pelo menos 32 caracteres), só da produção. Permite que o script de correções editoriais invalide o cache do site depois de aplicar ou reverter um lote (`POST /api/revalidar`, assinado e válido por 5 minutos). Sem ela, a rota responde 404;
   - `HOMOLOGACAO_ACESSO`: um login temporário para testar pelo `*.netlify.app`;
   - **não** criar `FUTURO_AGORA_HOMOLOGACAO`.
8. **Domínios no projeto:**
   - `www.futuroagora.tech` como primário, mais `futuroagora.tech`, sem Netlify DNS;
   - fica em "Awaiting External DNS", o que é esperado;
   - em seguida, **Clear cache and deploy**: agora o build tem `CONTEXT=production` e `URL` oficial, e o modo homologação desliga.
9. **Testar pelo `https://<projeto>.netlify.app`** com o login temporário:
   - páginas, painel, RSS e sitemap;
   - `tests/homologacao-painel.e2e.mjs` **não** deve ser usado aqui, porque grava no banco;
   - use `tests/amostra-consumo.mjs`, que só lê e conta visualizações.
10. **Hostinger: TTL de `@` e `www` em 300 s**, 24 h antes da troca.
11. **CAA:** se existir, precisa permitir `letsencrypt.org`. Sem CAA, nada a fazer.

### Etapa B — Troca do DNS (janela de baixo tráfego, por exemplo de madrugada)

1. **Hostinger:**
   - `www`: CNAME para `<projeto>.netlify.app`;
   - `@`: o registro que o painel da Netlify indicar em Domain management. A documentação cita A `75.2.60.5`; vale o que o painel mostrar;
   - **não** tocar em MX, TXT e CAA.
2. **Netlify → Domain management → HTTPS → Verify DNS configuration.** Acompanhar até o certificado aparecer para os dois nomes.
3. **Gatilho de volta:**
   - se, **30 minutos** depois da troca, o certificado não tiver sido emitido, ou se `curl -sI https://www.futuroagora.tech/` não responder `server: Netlify` sem erro de TLS, voltar o DNS aos valores anotados (seção 4.1);
   - a Vercel continua com domínio e certificado, então a volta é imediata para quem resolver de novo.
4. **Conferências:**
   - `curl -sI https://www.futuroagora.tech/`: `server: Netlify` e sem `X-Robots-Tag: noindex`;
   - `/ads.txt`, `/robots.txt`, `/sitemap.xml`;
   - uma matéria e o painel (login).
5. **Retirar o login temporário:** apagar `HOMOLOGACAO_ACESSO` e fazer novo deploy. O `*.netlify.app` passa a responder 503 (falha fechada).

### Etapa C — Observação (7 a 14 dias)

- Search Console: cobertura, sem "noindex" nem 5xx; Core Web Vitals; reenviar os dois sitemaps.
- AdSense e MailerLite: sem alteração.
- Créditos da Netlify: Billing → Usage todos os dias na primeira semana. Veja a estimativa em `README.md`, seção 5.
- Só depois da observação:
  - remover o domínio do projeto da Vercel e, se quiser, apagar o projeto;
  - religar ou não o build automático da Vercel (A.2) é indiferente depois disso.

### Aplicação dos lotes editoriais depois da migração

Com as páginas em cache, o script precisa avisar o site depois de gravar:

```
EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas EDITORIAL_CORRECTIONS_TARGET=producao-autorizada \
REVALIDACAO_URL=https://www.futuroagora.tech REVALIDACAO_SEGREDO=<o mesmo da Netlify> \
node scripts/editorial-corrections/apply.mjs --plan lote-01.plano.json --apply --plan-hash <hash> --backup backup-lote-01.json
```

- Se a revalidação falhar, o banco já está gravado; o script sai com código 3 e basta repetir com `--revalidar`.
- A reversão (`--rollback`) também revalida.
- RSS e sitemaps não ficam em cache e refletem a mudança na hora.

## 4. Rollback

### 4.1 DNS (problema depois da troca)

- Voltar `@` e `www` aos valores anotados.
- Tempo: 5 a 30 min com TTL de 300 s.
- **Preserva todos os dados**: as duas hospedagens usam o mesmo banco.
- Na Vercel continua o código antigo, que é compatível com as tabelas novas (A.4).

### 4.2 Código

- Deploy ruim na Netlify:
  - publicar o deploy anterior pelo painel (Deploys → deploy anterior → Publish deploy); ou
  - `git revert` do commit problemático na `main`.
- Voltar a `main` inteira ao ponto anterior: `git revert -m 1 <merge da PR #4>`. **Nunca** usar reset ou force-push.
- Nenhuma dessas ações mexe no banco.

### 4.3 Banco (preservando o que foi gravado depois do backup)

As migrações são aditivas, então **não é preciso desfazê-las** para voltar ao código antigo. Para um erro de dados:

1. **Não restaurar por cima da produção.** Criar um branch do Neon a partir do backup (T0) para consulta.
2. **Identificar o que mudou depois de T0** na produção:
   - `Article.updatedAt > T0`;
   - tabelas de auditoria (`ArticleDateAudit`, notas de correção);
   - artigos criados depois de T0, por `createdAt`.
3. **Corrigir só as linhas afetadas**, copiando do branch de backup os campos necessários, numa transação. O mecanismo de reversão por campo da Fase 5 (backup obrigatório e hash) já faz isso para as correções editoriais.
4. **Restauração completa** (Neon → Restore ao ponto T0) só em perda grave, sabendo que tudo depois de T0 se perde. Antes, exportar as linhas novas (passo 2) para regravar depois.

### 4.4 Desistir da Netlify

- O DNS fica na Vercel.
- Religar o build automático da Vercel (desfazer A.2). Com isso, a `main`, já com a PR #4, é publicada na Vercel, que é compatível.
- Apagar o projeto de produção da Netlify.

## 5. Projeto de homologação depois da migração

- Excluir `futuroagora-tech-homologacao` e o branch `homologacao-fase7` do Neon.
- As credenciais renovadas na Fase 7.3 morrem junto.
