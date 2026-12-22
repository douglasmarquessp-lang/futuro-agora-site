# Fase 8.5: merge e implantação definitiva na Netlify (22/12/2026)

> Executado com a sua autorização da Fase 8.5.
>
> **Situação do domínio:** o domínio público continua na Vercel. O DNS e a Hostinger não foram alterados.
>
> **Não foram feitos:** mudanças nos artigos, nas mídias, no AdSense, no MailerLite ou no FuturoAgora.com.br; aplicação dos lotes editoriais; transferência do artigo GPT-Ada.
>
> Nenhum valor secreto aparece neste documento.

## 1. Verificações antes da implantação

| Verificação | Resultado |
|---|---|
| Banco depois das migrações | ✅ 69 artigos com a mesma impressão editorial (`1e236317…`) e dos ids (`96e9aaad…`); 2 mídias; 4 tabelas novas, vazias. O artigo GPT-Ada **não** está na produção |
| Backup | ✅ Branch `backup-pre-netlify-20261222` presente. Sua cópia independente foi confirmada na Fase 8.4 |
| Git | ✅ `main` em `98cece3`, ancestral da branch (77 commits à frente). PR #4 `mergeable_state: clean`, sem conflitos |
| Correções incluídas | ✅ Commits das Fases 7.5 (capas e `/media`) e 8.1 a 8.4 presentes. São 19 commits de segurança, SEO, cache, painel e imagens |
| Testes | ✅ `npm test` 95/95; `tsc --noEmit` sem erros. O projeto não tem script de lint |
| Vulnerabilidades | ✅ `npm audit`: 0, tanto em produção quanto no total |
| Credenciais e backups no repositório | ✅ Nenhum arquivo de dump, chave ou `.env`, e nenhuma string de conexão ou chave privada no conteúdo |
| Vercel | ✅ Ignored Build Step funcionando (previews cancelados). Deploy em produção registrado para volta: `dpl_F2e1jiFo77TX2wcmGEppLqmfAY2B` (`main` 98cece3) |
| Créditos | O conector não lê o saldo. Segundo a documentação, "Failed deploys … does not consume credits" |

## 2. Domínios na Netlify

- **Cadastro:** você adicionou `futuroagora.tech` e `www.futuroagora.tech` ao projeto `futuroagora-tech`. DNS, nameservers e Hostinger ficaram intactos.
- **Principal na raiz:** a tela "Add domain" converte `www.futuroagora.tech` em `futuroagora.tech`, então o principal ficou sendo a raiz. A troca para o `www` ("Set as primary domain") está bloqueada enquanto a Netlify tenta emitir o certificado.
- **O deploy não depende disso.** Executei o `next.config.mjs` com `URL=https://futuroagora.tech`: o build sai em modo de produção. O endereço principal só decide esse modo, e os links canônicos usam o endereço fixo do código (`https://www.futuroagora.tech`). A troca do principal depois **não exige novo deploy**.
- **Condição obrigatória para a Fase 8.7:** o `www` precisa virar o principal antes da troca do DNS. Com a raiz como principal, a Netlify redirecionaria o `www` para a raiz, contra o canonical do site. Se o bloqueio persistir até lá, a troca é feita logo depois da emissão do certificado (seção 6).

### Requisitos atuais do certificado HTTPS (documentação da Netlify)

- **DNS primeiro:** "you'll need to configure the DNS for the custom domain before Netlify can issue a certificate … this step cannot be completed until the DNS records for your custom domain are pointing to our servers" ([troubleshooting](https://docs.netlify.com/manage/domains/troubleshooting-tips)).
- **TTL:** os registros antigos precisam expirar (TTL) antes da validação.
- **`www` e raiz:** os dois precisam apontar para a Netlify, porque o certificado cobre os dois.
- **Registros para DNS externo** ([configure external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns)):
  - `www`: CNAME para `futuroagora-tech.netlify.app`;
  - raiz: A `75.2.60.5`, ou ALIAS/ANAME para `apex-loadbalancer.netlify.com`, se a Hostinger oferecer;
  - a propagação pode levar até 24 h.
- **Recomendação da Netlify:** com DNS externo, ela recomenda o `www` como principal.
- **CAA:** opcional. Se existir um registro CAA, ele precisa permitir o Let's Encrypt da Netlify.
- **Emissão antecipada:** não é possível com o certificado gerenciado. Um certificado próprio também exige o DNS apontado para a Netlify.
- **Conclusão:** **não existe como garantir HTTPS no minuto exato da troca.** Haverá uma janela, de minutos a algumas horas, até a emissão.

## 3. Merge e deploy

| Item | Resultado |
|---|---|
| Merge do PR #4 | ✅ Commit **`c873f4f39ffbc32df2c42a4c53ae5282cfd837cb`** na `main` (merge commit, histórico preservado) |
| Vercel depois do merge | ✅ Deploy de produção `dpl_VrSjEEf9kMKYEW5jCgYDhprJkV18` **cancelado** ("Canceled by Ignored Build Step"). O site continua em `dpl_F2e1…` |
| 1ª tentativa de deploy na Netlify | ❌ `6b2ad07c4b08c11a7ca3d027` falhou na etapa "preparing repo", antes do build. A cópia enviada (`git worktree`) tinha um `.git` que aponta para uma pasta desta máquina. Nada foi publicado e não houve consumo de créditos. Diagnóstico apresentado e novo envio autorizado por você |
| Deploy de produção | ✅ **`6b2ad0fe7fd76a0a74fdfa40`**, contexto `production`, publicado às 19:36 UTC. Build de 53 s |
| Código enviado | Cópia independente do commit `c873f4f`: os 466 arquivos versionados, sem credenciais, backups ou dados temporários. A varredura de segredos da Netlify encontrou 0 ocorrências em 466 arquivos |
| Execução | Next.js com `@netlify/plugin-nextjs` 5.16.13; 1 função (`nodejs24.x`, região us-east-2) e a Edge Function `acesso-homologacao` |
| GitHub | Continua **sem ligação** com o projeto: nenhum push dispara deploy |
| Consumo | 15 créditos (um único deploy de produção bem-sucedido) |

**Endereços** (todos exigem o login da equipe Netlify):
- Painel do deploy: https://app.netlify.com/projects/futuroagora-tech/deploys/6b2ad0fe7fd76a0a74fdfa40
- Endereço técnico: `https://futuroagora-tech.netlify.app`
- Link permanente: `https://6b2ad0fe7fd76a0a74fdfa40--futuroagora-tech.netlify.app`

## 4. Validação inicial (sem credenciais)

| Teste | Resultado |
|---|---|
| Proteção do endereço técnico e do link permanente | ✅ Home, artigo, `/admin`, `/sitemap.xml` e `/robots.txt` respondem **401 com a tela de login da equipe Netlify**. O link permanente leva `x-robots-tag: noindex` |
| Redirecionamento indevido | ✅ Nenhum, nem para a raiz nem para a Vercel. A Netlify confirma que "the Netlify subdomain URLs will always work even if you set up a custom domain" |
| Registros do novo projeto | ✅ 17 requisições, todas 401; nenhuma execução de função e nenhum erro |
| Credenciais em previews | ✅ As 5 variáveis só têm valor em Production. O projeto não tem Git, então não há previews nem branch deploys |
| Domínio oficial | ✅ Continua na Vercel (`server: Vercel`, HSTS mantido). Home, `/noticias`, `/?cat=`, artigo, sitemap, RSS e robots respondem 200. Nenhum erro de execução na Vercel na última hora |

**O que só pode ser conferido por dentro:** páginas, banco, painel, metadados e cache. Isso exige passar pelo login da equipe e pela credencial `HOMOLOGACAO_ACESSO` do endereço técnico. Está no checklist da seção 7.

**Como o modo de produção é garantido:**
- o contexto do deploy é `production`;
- o endereço principal é um domínio oficial (regra testada no `next.config.mjs`).

A confirmação visual é o item 7.2: a faixa "Ambiente de homologação" não pode aparecer.

## 5. Proteção e SEO

- **Endereço técnico:** fica protegido e não indexável de forma permanente:
  - hoje, pelo login da equipe Netlify;
  - depois da Fase 8.7, pela Edge Function (login HTTP Basic com `HOMOLOGACAO_ACESSO`) e pelo `X-Robots-Tag: noindex` em qualquer host que não seja o oficial.
- **Domínio oficial:** está preparado para indexação. Sem `FUTURO_AGORA_HOMOLOGACAO`, a Edge Function deixa o domínio passar direto, e o build de produção não acrescenta noindex. Só `/admin` e `/pesquisa` levam noindex.
- **Canonical, Open Graph e JSON-LD:** usam `https://www.futuroagora.tech` (`src/lib/site-seo.ts`).
- **Liberação pública:** **não foi feita.** Na Fase 8.7, imediatamente antes da troca do DNS, a proteção do projeto muda para "Previews only" (`non-production-projects`).

## 6. Pendências e riscos

1. **Domínio principal:** trocar para `www.futuroagora.tech` antes da Fase 8.7.
   - **Agora:** Domain management → na linha `www.futuroagora.tech`, ⋯ → **Set as primary domain**. Tente de novo mais tarde, quando a Netlify encerrar a tentativa de certificado.
   - **Se continuar bloqueado:** fazer a troca logo depois da emissão do certificado na 8.7, aceitando alguns minutos de redirecionamento do `www` para a raiz.
2. **Janela de HTTPS na troca do DNS.** Durante ela, quem cair na Netlify antes do certificado verá erro de certificado; o HSTS do domínio impede seguir sem HTTPS. Para reduzir o risco, baixe o TTL dos registros na Hostinger com antecedência e faça a troca num horário de pouco tráfego.
3. **Validação por dentro, pendente** (seção 7). Até ela ser feita, a conexão da Netlify com o banco de produção não foi exercitada.
4. **`main` com o código novo e a Vercel parada.** Se o Ignored Build Step for desligado por engano, a Vercel publicaria o código novo no domínio atual. Isso funcionaria, porque o banco já está migrado, mas não foi planejado. A volta é o Instant Rollback (seção 8).
5. **Documentação:** este arquivo está na branch `melhorias/indexacao-seo`, à frente da `main`. Integrar na `main` depende da sua autorização: é só documentação, e a Vercel e a Netlify não publicam nada com isso.
6. **Créditos:** confirme em Billing → Usage que o consumo foi de 15 créditos.

## 7. Checklist manual para a Fase 8.6 (celular Android)

Use o Chrome. Tenha à mão, no Bitwarden, o usuário e a senha de `HOMOLOGACAO_ACESSO` e a senha nova do painel.

**Cuidados:**
- **Não crie, edite, publique nem exclua nada.**
- Abrir artigos soma algumas visualizações reais. Isso é aceitável, mas evite recarregar as páginas várias vezes.

### 7.1 Acesso

- [ ] Abra `https://futuroagora-tech.netlify.app` → entre com a conta Netlify ("Log in") → em seguida o navegador pede usuário e senha (HTTP Basic): use os de `HOMOLOGACAO_ACESSO`.
- [ ] O endereço continua sendo `futuroagora-tech.netlify.app`, sem pular para `futuroagora.tech` nem para a Vercel.

### 7.2 Modo de produção

- [ ] **Não** aparece a faixa "Ambiente de homologação: não indexado, sem anúncios…" no topo.

### 7.3 Páginas

- [ ] Home com destaques, lista e capas (inclusive verticais e quadradas).
- [ ] `/noticias` e `/noticias?page=2`.
- [ ] `/categoria/inteligencia-artificial`, `/categoria/games`, `/categoria/brasil` e a página 2 de uma delas (`?page=2`).
- [ ] `/pesquisa?q=samsung` traz resultados.
- [ ] Um artigo antigo (ex.: `/artigo/5-funcoes-samsung`) e o mais recente: texto, imagem de capa e imagens internas carregam.
- [ ] Endereço antigo `/?cat=Games` leva à categoria nova.
- [ ] Institucionais: `/sobre-nos`, `/politica-editorial`, `/politica-de-correcoes`, `/politica-de-privacidade`, `/contato`.

### 7.4 `/media` e arquivos públicos

- [ ] Abra `/media/baefe65880d7c1dded159de2664fb80276a94949cf311e4a381e38398f60ebad`: a imagem aparece.
- [ ] `/sitemap.xml`, `/news-sitemap.xml`, `/rss.xml`, `/robots.txt` e `/ads.txt` abrem. Os links internos devem começar com `https://www.futuroagora.tech`.

### 7.5 Painel (só login e leitura)

- [ ] `/admin` → entre com a **senha nova** do painel → a lista mostra os 69 artigos.
- [ ] Não salve nada. Toque em **Sair**.
- [ ] Teste uma senha errada uma única vez: o painel recusa.

### 7.6 Metadados (opcional, pelo computador)

No código-fonte de um artigo, confira:
- `<link rel="canonical" href="https://www.futuroagora.tech/artigo/...">`;
- `og:url` com `www`;
- `application/ld+json` com `NewsArticle`.

### 7.7 Depois dos testes

Me avise. Eu leio os registros da Netlify (erros 5xx, falhas de função e de conexão com o banco) e confiro no banco:
- que nada foi gravado além das visualizações;
- que a impressão editorial continua a mesma.

## 8. Procedimento de volta

| Situação | Ação |
|---|---|
| Problema no deploy da Netlify antes da troca do DNS | Nenhum impacto público: o site oficial continua na Vercel. Corrigir e fazer novo deploy, com autorização (15 créditos) |
| A Vercel publicar a `main` por engano | Vercel → projeto `futuro-agora-site` → Deployments → `dpl_F2e1jiFo77TX2wcmGEppLqmfAY2B` → **Instant Rollback** |
| Desfazer o merge no GitHub | `git revert -m 1 c873f4f` num PR novo, com autorização. O ponto anterior da `main` é `98cece3` |
| Banco | As migrações são removíveis enquanto as tabelas novas estiverem vazias (`migracoes-producao.md`, seção 4). Os dados antigos estão cobertos pelo branch de backup, pelo dump da Fase 8.2 e pela sua cópia |
| Depois da troca do DNS (Fase 8.7) | Voltar os registros na Hostinger para A `216.198.79.1` e CNAME `www` → `53bce4bd9b8875ba.vercel-dns-017.com`. A Vercel continua com o deploy `dpl_F2e1…` pronto |

## 9. Fase 8.6: testes manuais aprovados (22/12/2026)

### 9.1 Resultado informado por você

| Item | Resultado |
|---|---|
| Página inicial | ✅ OK |
| Notícias | ✅ OK |
| Categoria Games | ✅ OK |
| Categoria Inteligência Artificial | ✅ OK |
| Pesquisa por "GTA 6" | ✅ OK |
| Artigo com imagem | ✅ OK |
| Sitemap | ✅ OK |
| RSS | ✅ OK |
| robots.txt | ✅ OK |
| ads.txt | ✅ OK |
| Painel administrativo | ✅ OK |

**Os testes manuais da Fase 8.6 estão aprovados.**

### 9.2 Conferência pelos registros da Netlify

Janela: 19:25 a 19:58 UTC. Seus testes aconteceram entre 19:42 e 19:46 UTC.

| Verificação | Resultado |
|---|---|
| Requisições | 75: 50 respostas 200, 24 respostas 401 e 1 resposta 204. As 401 são a tela de login da equipe, incluindo as minhas checagens de proteção. **Nenhum 5xx e nenhum 404** |
| Função do Next.js | 19 execuções, todas com resposta 200 |
| `/media` | As duas mídias (`a08e85ee…` e `baefe658…`) responderam 200 com os tamanhos corretos (19 KB e 224 KB) |
| Pesquisa, categorias, notícias, artigo, sitemap, RSS, robots, ads.txt e painel | 200 |
| Registro de visualização (`/api/visualizacao`) | 1 chamada, 200 |
| Cache | Arquivos estáticos (`/_next/static`, fontes): `hit` (11). Páginas dinâmicas: `miss` no primeiro acesso, como esperado. Cada endereço foi aberto uma vez e com parâmetros diferentes (`utm_source`, `_rsc`) |
| Conexão com o Neon de produção | ✅ As páginas com dados do banco (home, listas, pesquisa, artigo, `/media`, painel) responderam 200 |
| Aviso nos registros | Às 19:57 a Prisma registrou `Error in PostgreSQL connection: Error { kind: Closed }` com gravidade INFO, fora de qualquer requisição. A causa provável é o Neon suspender o computador ocioso e fechar a conexão parada da função; a Prisma reabre a conexão na requisição seguinte. Nenhuma requisição falhou. Vale observar se o aviso se repete com erro na Fase 8.7 |

### 9.3 Integridade dos dados (Neon de produção, 19:57 UTC)

| Verificação | Antes (Fase 8.4/8.5) | Agora | Resultado |
|---|---|---|---|
| Artigos e impressão de ids/slugs | 69, `96e9aaad…` | 69, `96e9aaad…` | ✅ |
| Impressão editorial (texto, datas, capa, flags, sem visualizações) | `1e236317…` | `1e236317…` | ✅ |
| Publicados | 69 | 69 | ✅ |
| Datas de criação | 2026-07-02 09:49:04.715 a 2026-12-19 14:36:41.405 | iguais | ✅ |
| Última alteração editorial | 2026-12-19 14:36:41.405 | igual | ✅ |
| Mídias (sha256 = id) | 2, 18.138 e 222.686 bytes | iguais, hash conferido | ✅ |
| Tabelas novas | 0 linhas | 0 linhas | ✅ |
| Artigo GPT-Ada na produção | 0 | 0 | ✅ |
| Visualizações | 9.074 | 9.079 | Esperado: tráfego real da Vercel e 1 visualização do teste |
| Painel | — | 1 sessão (expira às 21:46 UTC) e 1 tentativa de login registrada | Esperado. O "Sair" não foi registrado e a sessão expira sozinha. O teste com senha errada não aparece no contador |

### 9.4 Recursos

| Recurso | Situação |
|---|---|
| Créditos Netlify | O conector não informa o saldo. Previsão: 15 créditos (1 deploy bem-sucedido; o que falhou não consome). Confirme em **Billing → Usage** |
| Neon (plano gratuito, dezembro) | Cerca de 31,7 CU-hora de computação e cerca de 500 MB de transferência no mês; a computação está limitada a 0,25 CU |
| Recarga automática e serviços extras | Nada foi ativado ou contratado |
