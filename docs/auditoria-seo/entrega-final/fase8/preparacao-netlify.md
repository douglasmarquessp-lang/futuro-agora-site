# Fase 8.3: preparação do ambiente definitivo na Netlify (22/12/2026)

> Executado com a sua autorização da Fase 8.3.
>
> **Não foram feitos:** deploys, merges, migrações, mudanças de DNS ou de domínios, mudanças na Vercel, nos artigos, nas mídias, no AdSense, no MailerLite ou no FuturoAgora.com.br.
>
> Nenhum valor secreto aparece neste documento.

## 1. Projeto criado

| Item | Valor |
|---|---|
| Nome | `futuroagora-tech` |
| Id (siteId) | `9b18c1d7-606c-433a-a7c8-32983cfe25f5` |
| Painel | https://app.netlify.com/projects/futuroagora-tech |
| Endereço Netlify | `futuroagora-tech.netlify.app` (sem nenhum deploy: ainda não serve nada) |
| Equipe | "Douglas Marques's team", plano Personal (a conta existente) |
| Ligação com o GitHub | **Nenhuma**. Sem repositório ligado, nenhum push dispara deploy, preview ou branch deploy |
| Proteção | **Login da equipe Netlify exigido em todos os deploys** (`requiresSSOTeamLogin`, aplicado a `all`). O projeto já nasceu assim |
| Formulários | Desligados |
| Variáveis | Nenhuma ainda (seção 3) |
| Domínios | Nenhum ainda (pendência 1 da seção 6) |
| Outros projetos | O projeto `futuroagora-tech-homologacao` e o projeto do .com.br **não foram tocados** |

## 2. Configuração técnica (já no código, testada na homologação)

O `netlify.toml` da branch `melhorias/indexacao-seo` já traz toda a configuração. O projeto não precisa de ajuste manual de build.

| Requisito | Onde está |
|---|---|
| Node.js 24.x | `NODE_VERSION = "24"` no `netlify.toml` e `engines.node = "24.x"` no `package.json` |
| Next.js 16.5.1 e Prisma 5 | Adaptador oficial `@netlify/plugin-nextjs`. O Prisma gera o motor `rhel-openssl-3.0.x`, o das funções da Netlify (`prisma/schema.prisma`) |
| Funções e Edge Functions | Páginas e APIs viram funções do adaptador. A Edge Function `acesso-homologacao` roda em `/*` antes do cache |
| Cache e CDN | ISR do Next.js na CDN da Netlify, com `Netlify-Vary: query=page\|cat` em `/`, `/noticias` e `/categoria/:slug` (Fase 7.3) |
| Rota `/media` | Lê do banco (`ArticleMedia`) e serve com cache imutável. Testada na homologação (Fase 7.5) |
| Revalidação editorial | `/api/revalidar` com assinatura HMAC de 5 minutos e uso único. Exige `REVALIDACAO_SEGREDO` com pelo menos 32 caracteres; sem ele, responde 404 |
| Proteções administrativas | Login com limite de tentativas no banco e sessão assinada. Exige `ADMIN_SESSION_SECRET` com pelo menos 32 bytes e diferente da senha; sem isso, o painel não abre. Toda a área `/admin` leva `noindex` |
| Segurança | `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` e CSP (`next.config.mjs`); `poweredByHeader` desligado |
| Previews sem indexação | Três camadas, todas automáticas: (1) build fora do contexto Production, ou cujo endereço principal não seja o domínio oficial, sai em **modo homologação** (noindex em tudo, sem anúncios, sem newsletter real); (2) qualquer host fora de `futuroagora.tech`/`www.futuroagora.tech` recebe `X-Robots-Tag: noindex`; (3) a Edge Function exige login HTTP Basic nesses hosts e falha fechada (503) sem a credencial |

Confirmei a regra do modo homologação executando o `next.config.mjs` com as combinações possíveis:

| Contexto do build | Endereço principal do projeto | Resultado |
|---|---|---|
| production | `https://www.futuroagora.tech` | **Produção indexável** |
| production | `https://futuroagora-tech.netlify.app` | Homologação (noindex) |
| deploy-preview | qualquer | Homologação (noindex) |
| branch-deploy | qualquer | Homologação (noindex) |

**Consequência:** o domínio `www.futuroagora.tech` precisa estar ligado ao projeto como domínio principal **antes** do deploy de produção. Sem isso, o site sairia com noindex (pendência 1 da seção 6).

## 3. Variáveis que você precisa cadastrar

Todas com **"Contains secret values"** marcado e valor **só no contexto Production**. Deploy Previews, Branch deploys e Local development ficam **vazios**. Assim, nenhuma credencial de produção chega a um preview.

| Chave | Valor | Regras |
|---|---|---|
| `DATABASE_URL` | Conexão **pooled** do branch `main` (produção) do Neon, com `&connect_timeout=15` no fim | Copiar, **nunca** usar "Reset password" (seção 4.2) |
| `ADMIN_PASSWORD` | Senha **nova** do painel | Diferente da homologação e da Vercel. Recomendo 20 caracteres ou mais |
| `ADMIN_SESSION_SECRET` | Chave **nova**, aleatória | Pelo menos 32 caracteres e diferente de `ADMIN_PASSWORD`. Recomendo 48 letras e números |
| `REVALIDACAO_SEGREDO` | Chave **nova**, aleatória | Pelo menos 32 caracteres. Recomendo 48 letras e números, sem espaços nem aspas |
| `HOMOLOGACAO_ACESSO` (recomendada) | `usuario:senha` **novo**, só para o endereço `*.netlify.app` | Pelo menos 20 caracteres no total, com `:`. Diferente da credencial da homologação |

**Não cadastre** `FUTURO_AGORA_HOMOLOGACAO` neste projeto: com ela, o domínio oficial também passaria a exigir login.

**Por que `HOMOLOGACAO_ACESSO`:**
- Ela **nunca** age no domínio oficial (a Edge Function deixa `futuroagora.tech` e `www.futuroagora.tech` passarem direto).
- Ela protege para sempre o endereço técnico `futuroagora-tech.netlify.app`, que continua existindo depois da migração. Só quem tiver a credencial o abre, e ele leva noindex.
- Ela permite os testes da Fase 8.6 antes da troca do DNS.
- Sem ela, esse endereço responde 503, o que também é seguro, mas impede os testes.

### Parâmetros de conexão verificados

| Parâmetro | Recomendação | Motivo |
|---|---|---|
| Host | O **pooled**, com `-pooler` no nome | Funções serverless abrem muitas conexões curtas. O PgBouncer do Neon as agrupa |
| `sslmode=require` (e `channel_binding=require`, se o console mostrar) | Manter como vem | É o formato que a homologação usa hoje na Netlify, com o mesmo Prisma 5, sem erro |
| `connect_timeout=15` | **Acrescentar** | O Prisma 5 (motor nativo, sem adaptador) usa esse parâmetro e espera só 5 s por padrão. O banco suspende após 5 minutos sem uso e leva alguns segundos para acordar. A Vercel registrou 10 erros "Can't reach database server" em 7 dias por isso |
| `pgbouncer=true` | Não é necessário | O pooler do Neon aceita os comandos preparados do Prisma. A homologação funciona sem ele |
| Migrações (Fase 8.4) | Não usam esta variável | São executadas pelo conector do Neon direto no branch de produção, sem nenhuma senha passar pela conversa |

## 4. Instruções pelo celular Android

Use o Chrome. Faça tudo numa janela normal, não anônima, para não perder o login.

### 4.1 Gerar os valores novos

1. Instale um gerenciador de senhas com gerador. O **Bitwarden** (gratuito, Play Store) serve. Se você já usa outro com gerador, use o seu.
2. No Bitwarden: aba **Gerador** → **Senha** → comprimento **48**; ligue maiúsculas, minúsculas e números e **desligue símbolos**.
3. Gere e salve no cofre, como itens separados:
   - "FuturoAgora.tech · ADMIN_SESSION_SECRET";
   - "FuturoAgora.tech · REVALIDACAO_SEGREDO";
   - "FuturoAgora.tech · ADMIN_PASSWORD" (pode usar 24 caracteres; é a senha que você vai digitar no painel);
   - "FuturoAgora.tech · acesso netlify.app": usuário curto (por exemplo, `revisor`) e senha de 24 caracteres. O valor da variável fica `revisor:<senha>`.
4. Não envie esses valores por mensagem, e-mail ou conversa, nem para mim.

### 4.2 Copiar a `DATABASE_URL` do Neon (sem redefinir senha)

1. Abra `console.neon.tech` e entre com a mesma conta. A organização aparece como **"Vercel: FA"**.
2. Abra o projeto **`neon-orange-pendant`** → botão **Connect** (no topo do painel do projeto).
3. Na janela que abre:
   - **Branch:** `main` (**não** `homologacao-fase7` nem `backup-pre-netlify-20261222`);
   - **Database:** `neondb`;
   - **Role:** `neondb_owner`, a mesma que a Vercel usa;
   - **Connection pooling:** **ligado**. O endereço deve conter `-pooler`.
4. Toque em **Show password** (ou no ícone do olho) e depois em **Copy snippet** / copiar.
   - **Não toque em "Reset password"**: isso trocaria a senha usada pela Vercel e derrubaria o site atual.
   - Se o console só oferecer "Reset password", pare e me avise.
5. Cole o texto num lugar provisório e privado: uma nota nova no Bitwarden, não um app de notas sincronizado com terceiros. Acrescente ao final, sem espaços: `&connect_timeout=15`
6. Confira o formato, sem mostrar a ninguém: começa com `postgresql://neondb_owner:`, contém `-pooler.sa-east-1.aws.neon.tech/neondb?` e termina com `&connect_timeout=15`.

### 4.3 Cadastrar as variáveis na Netlify

Repita para cada uma das 5 chaves da seção 3:

1. Abra `app.netlify.com` → projeto **`futuroagora-tech`**. Confira o nome: **não** é o `futuroagora-tech-homologacao`.
2. Menu (☰) → **Project configuration** → **Environment variables** → **Add a variable** → **Add a single variable**.
3. **Key:** digite a chave exatamente como na tabela, por exemplo `DATABASE_URL`.
4. Marque **Contains secret values**.
5. **Scopes:** mantenha todos os escopos (Builds, Functions, Runtime), se a tela perguntar.
6. **Values:** escolha **Different value for each deploy context**. Preencha **somente Production**. Deixe **Deploy Previews**, **Branch deploys** e **Local development** vazios.
7. Toque em **Create variable**.

Ao terminar, me avise só que cadastrou, **sem enviar nenhum valor**. Eu confiro, sem ver os valores, que as 5 chaves existem, são secretas e estão só em Production.

### 4.4 O que você não deve mexer agora

- Não ligue o projeto ao GitHub ("Link repository"): isso dispararia um deploy.
- Não adicione domínios nem mexa na Hostinger.
- Não altere **Visitor access** (a proteção atual deve continuar até a implantação pública).
- Na Vercel e no Neon, não mexa em Storage, Integrations nem senhas.

## 5. Backup

### 5.1 Branch preservado

O branch `backup-pre-netlify-20261222` (`br-dawn-king-acikint9`) continua intacto, sem usuário temporário e sem extensões a mais.
- **Prazo:** o plano gratuito do Neon não apaga branches por prazo.
- **Custo:** ocioso, o branch não consome computação.
- **Armazenamento:** só cresce à medida que a produção muda.

**Regra:** não apagar, não restaurar sobre ele e não usá-lo para gravar.

### 5.2 Cópia independente, fora do Claude e fora do Neon

O arquivo gerado na Fase 8.2 fica na área temporária desta sessão, que é apagada ao fim dela. Para ter sua própria cópia, gere um dump do branch de backup, que é congelado e por isso dá sempre o mesmo conteúdo.

**Opção A: computador** (Windows, macOS ou Linux), recomendada:

1. **Instale o cliente do PostgreSQL 17 ou mais novo:**
   - **Windows:** instalador oficial em postgresql.org → Download, marcando só "Command Line Tools";
   - **macOS:** `brew install postgresql@17`;
   - **Linux:** pacote `postgresql-client-17`.
2. **Copie a conexão do branch de backup.** No console do Neon: **Connect** → Branch **`backup-pre-netlify-20261222`** → Connection pooling **desligado** (conexão direta) → copiar.
   - Isso não redefine senha nenhuma.
   - A primeira conexão acorda o endpoint do branch, que volta a suspender sozinho.
3. **Gere o arquivo.** Num terminal:

   ```
   pg_dump -Fc -Z 9 --no-owner --no-privileges -f futuroagora-tech-backup-20261222.dump "<conexão copiada>"
   ```

4. **Confira o arquivo:**

   ```
   pg_restore --list futuroagora-tech-backup-20261222.dump
   ```

   Ele deve listar 17 itens "TABLE DATA", 2 "TRIGGER" e 2 "FUNCTION". O sha256 não será igual ao da Fase 8.2, porque o arquivo leva a hora em que foi gerado; o conteúdo, sim.
5. **Guarde em dois lugares privados:**
   - um disco externo ou pen drive;
   - uma nuvem pessoal (Google Drive, OneDrive) **sem link de compartilhamento**.

   Para mais proteção, compacte com senha (7-Zip → AES-256) antes de subir para a nuvem.
6. **Apague a conexão copiada** de onde a colou, e o histórico do terminal se ela ficou lá.

**Opção B: só pelo celular Android** (app **Termux**, instalado pelo F-Droid):

1. No Termux: `pkg update && pkg install postgresql`. O pacote traz um `pg_dump` 17 ou mais novo, que lê o servidor 17.
2. Rode:

   ```
   pg_dump -Fc -Z 9 --no-owner --no-privileges -f backup.dump "<conexão copiada>"
   ```

   Use a conexão do passo 2 da opção A.
3. Rode `termux-setup-storage`. Depois, `cp backup.dump ~/storage/downloads/` copia o arquivo para a pasta Downloads, de onde você o envia ao Drive **sem link público**.

Se o arquivo for gerado por um `pg_dump` mais novo que 17, restaure-o com `pg_restore` da mesma versão ou mais nova. Para restaurar num PostgreSQL comum, use o filtro do `pg_attver` (`backup-e-recuperacao.md`, seção 3.3).

**O que não fazer:**
- não publicar o backup;
- não gerar link público ou "qualquer pessoa com o link";
- não anexá-lo a e-mails, ao GitHub ou a conversas.

Ele contém o banco completo, incluindo as sessões do painel.

## 6. Pendências e riscos

1. **Domínio ligado ao projeto antes do deploy** (precisa da sua autorização na Fase 8.5).
   - **O que fazer:** adicionar `www.futuroagora.tech` (principal) e `futuroagora.tech` ao projeto na Netlify **antes** do único deploy de produção.
   - **Efeito no site atual:** isso **não muda o DNS**. Os domínios ficam "Awaiting External DNS" e o site continua sendo servido pela Vercel.
   - **Se pular:** o build sai em modo homologação, com noindex.
2. **Proteção do projeto.**
   - **Situação:** o login da equipe Netlify vale para todos os deploys, inclusive o de produção.
   - **Quando trocar:** na implantação pública, imediatamente antes da troca do DNS (Fase 8.7).
   - **Para quê:** passa a valer só para deploys que não sejam de produção (`non-production-projects`). Os previews continuam protegidos e o domínio oficial fica público.
   - **Conferência:** antes e depois da troca do DNS, conferir que o domínio responde 200 sem login.
3. **Forma do deploy.**
   - **Na Fase 8.5:** sem o Git ligado, o deploy é feito pelo envio do código já mesclado na `main`, como na homologação: 15 créditos.
   - **Ligação ao GitHub depois, se você quiser:**
     - fica para depois da migração, com Deploy Previews e Branch deploys desligados antes;
     - cada push na `main` passaria a custar 15 créditos;
     - a ligação em si dispara um build.
4. **Senha compartilhada com a Vercel.**
   - **Situação:** a `DATABASE_URL` usa a role `neondb_owner`, a mesma da Vercel. Se alguém redefinir essa senha, os dois sites caem juntos.
   - **Alternativa mais isolada:** uma role própria da Netlify. Isso exige gravar no banco de produção (criar a role e conceder permissões) e uma autorização sua. Pode ser feito depois da migração.
5. **Latência.**
   - **Situação:** as funções da Netlify rodam, por padrão, fora do Brasil, e o banco está em São Paulo. A homologação funciona assim; as páginas em cache não sentem isso.
   - **Se o seu plano permitir:** Project configuration → Build & deploy → Functions → **Functions region** → São Paulo. Mudar a região exige um novo deploy.
6. **Créditos.** Criar o projeto e configurá-lo não consome créditos; não houve nenhum deploy. Confirme em app.netlify.com → equipe → **Billing → Usage**. A recarga automática continua **desligada** (nada foi alterado no faturamento).

## 7. Checklist de prontidão para a Fase 8.4 (migrações)

| # | Item | Situação |
|---|---|---|
| 1 | Backup verificado e restaurável (Fase 8.2) | ✅ |
| 2 | Branch `backup-pre-netlify-20261222` preservado | ✅ |
| 3 | Projeto `futuroagora-tech` criado, protegido, sem Git e sem deploy | ✅ |
| 4 | As 5 variáveis cadastradas só em Production | ⏳ **Você** (seção 4.3). Depois eu confiro, sem ver os valores |
| 5 | Cópia independente do backup guardada | ⏳ **Você** (seção 5.2). Recomendado antes da 8.4 |
| 6 | Os 4 arquivos de migração só criam objetos novos (sem `ALTER`, `DROP`, `UPDATE` ou `DELETE` em tabelas existentes) | ✅ Conferido na Fase 8.1 |
| 7 | Execução pelo conector do Neon direto no branch `main`, sem senha na conversa, arquivo por arquivo, em transação, parando no primeiro erro | Pronto, aguarda autorização |
| 8 | Compatibilidade com o site atual da Vercel (o código antigo ignora as tabelas novas) | ✅ Demonstrado no ensaio da Fase 7.1 |
| 9 | Validação depois: 4 tabelas, índices e gatilhos; 69 artigos com a mesma impressão; 2 mídias; visualizações maiores ou iguais às da Fase 8.2 | Pronto |
| 10 | Plano de volta: os objetos novos podem ser removidos sem tocar nos dados existentes, e o branch de backup cobre o resto | Pronto |
