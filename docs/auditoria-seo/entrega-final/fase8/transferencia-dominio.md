# Fase 8.7: plano de transferência do domínio para a Netlify

> **Situação: preparado e NÃO executado.** Aguarda sua aprovação expressa.
>
> Nada foi alterado no DNS, na Hostinger, na proteção do projeto Netlify ou na Vercel.
>
> Fontes:
> - documentação oficial da Netlify (consultada em 22/12/2026): [external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns), [apex e www](https://docs.netlify.com/manage/domains/manage-domains/manage-multiple-domains), [HTTPS](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl), [problemas com certificado](https://docs.netlify.com/manage/domains/troubleshooting/troubleshoot-ssl-and-https) e [dicas](https://docs.netlify.com/manage/domains/troubleshooting-tips);
> - DNS público consultado em 22/12/2026 às 20:00 UTC;
> - configuração de domínios da Vercel.

## 1. Situação atual do domínio

### 1.1 Zona DNS (Hostinger)

Os nameservers são da Hostinger: `lunar.dns-parking.com` e `solar.dns-parking.com`. O domínio **não tem DNSSEC** (nenhum registro DS), então não há conflito com a Netlify.

| Nome | Tipo | Valor | TTL | Na transferência |
|---|---|---|---|---|
| `@` | A | `216.198.79.1` (Vercel) | 300 | **Alterar** |
| `www` | CNAME | `53bce4bd9b8875ba.vercel-dns-017.com` (Vercel) | 300 | **Alterar** |
| `@` | AAAA | não existe | — | Não criar (a Netlify não atende IPv6 no balanceador) |
| `@` | CAA | não existe | — | Não criar. Sem CAA, qualquer autoridade certificadora pode emitir, inclusive o Let's Encrypt |
| `@` | MX | `5 mx1.hostinger.com`, `10 mx2.hostinger.com` | 14400 | Manter |
| `@` | TXT | `google-site-verification=…` (Search Console) | 14400 | **Manter** |
| `@` | TXT | `v=spf1 include:_spf.mail.hostinger.com ~all` | 14400 | Manter |
| `_dmarc` | TXT | `v=DMARC1; p=none` | 3600 | Manter |
| `hostingermail-a/b/c._domainkey` | CNAME | `hostingermail-a/b/c.dkim.mail.hostinger.com` | 300 | Manter |
| `autodiscover`, `autoconfig` | CNAME | `autodiscover/autoconfig.mail.hostinger.com` | 300 | Manter |

Não é possível listar uma zona inteira pelo DNS público. **Antes da execução, envie um print da lista completa de registros da Hostinger** para que eu confirme que não há outros registros a preservar.

### 1.2 Comportamento atual na Vercel

- A raiz `futuroagora.tech` redireciona para `https://www.futuroagora.tech` com **308 permanente**.
- O `www` responde com `strict-transport-security: max-age=63072000` (HSTS de 2 anos, sem `includeSubDomains` e sem `preload`).
- O `http://` redireciona para `https://` com 308.

### 1.3 Projeto Netlify `futuroagora-tech`

| Item | Situação |
|---|---|
| Deploy de produção | `6b2ad0fe7fd76a0a74fdfa40`, aprovado na Fase 8.6 |
| Domínios | `futuroagora.tech` **(principal)** e `www.futuroagora.tech` |
| Proteção | Login da equipe em todos os deploys |
| Certificado | Tentativas de emissão em andamento. Elas falham enquanto o DNS aponta para a Vercel |

## 2. Bloqueio do domínio principal: diagnóstico e solução

### 2.1 Por que o `www` precisa ser o principal ANTES do DNS (condição obrigatória)

- **Redirecionamento automático da Netlify:** com a raiz como principal, a Netlify redireciona `www` → raiz com 301.
- **Laço de redirecionamento para visitantes antigos:**
  - hoje, a Vercel manda a raiz → `www` com **308 permanente**, e os navegadores guardam esse redirecionamento em cache;
  - um visitante que já tenha esse 308 guardado e chegue à Netlify iria `www` → raiz (Netlify) → `www` (cache do navegador) → raiz…;
  - o resultado é o erro **ERR_TOO_MANY_REDIRECTS**, que não se resolve pelo servidor.
- **Conflito de SEO:** os canonicals, o sitemap e o Search Console apontam para `www`, e um 301 `www` → raiz contradiria todos eles.
- **Recomendação da Netlify:** com DNS externo, ela "strongly recommend[s] setting the `www` subdomain … as your primary domain".

**Portanto, a troca do DNS fica bloqueada até que a Netlify mostre `www.futuroagora.tech` como principal.** Eu confirmo isso pela API antes de qualquer passo seguinte.

### 2.2 Causa do bloqueio

- **Tentativas de certificado:** pela documentação, quando um domínio é adicionado, a Netlify tenta emitir o certificado e, se falhar, "retry[s] every 10 minutes for the first 24 hours, then once every hour for the following two days".
- **Por que falham:** o DNS ainda aponta para a Vercel, então as tentativas falham, e o painel recusa trocar o principal enquanto uma delas está em curso.
- **Tela de cadastro:** a tela "Add your existing custom domain" transforma `www.futuroagora.tech` em `futuroagora.tech` (seus prints), por isso a raiz acabou como principal.

### 2.3 Solução, em ordem de preferência (nenhuma altera DNS)

**Opção A, preferida: tentar de novo pelo painel.** O bloqueio costuma valer só durante cada tentativa.
1. Netlify → projeto **futuroagora-tech** → **Domain management** → **Production domains**.
2. Na linha **www.futuroagora.tech**, toque em **⋯ (Options)** → **Set as primary domain**.
3. Se aparecer o aviso de provisionamento, espere 10 a 15 minutos e tente de novo, algumas vezes ao longo do dia.
4. **Não use** "Renew certificate" nem "Provision certificate" agora: elas só disparam novas tentativas, que vão falhar.

**Opção B: definir o principal pela API da Netlify (Termux).** Ela não passa pela tela de cadastro. Você executa; o token fica só no seu celular.

Prepare o token:
1. Netlify → avatar → **User settings** → **Applications** → **Personal access tokens** → **New access token**.
2. Dê o nome `troca-dominio` e uma expiração de **1 dia**, e copie o token.

No Termux, execute:
```sh
read -rs NETLIFY_TOKEN   # cole o token e tecle Enter; nada aparece na tela
curl -sS -X PATCH \
  -H "Authorization: Bearer $NETLIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"custom_domain":"www.futuroagora.tech"}' \
  https://api.netlify.com/api/v1/sites/9b18c1d7-606c-433a-a7c8-32983cfe25f5 \
  | grep -o '"custom_domain":"[^"]*"'
unset NETLIFY_TOKEN
```

Depois:
- O resultado esperado é `"custom_domain":"www.futuroagora.tech"`.
- **Revogue o token** em seguida, na mesma tela de tokens.
- Eu confiro o resultado pela API: o principal deve aparecer como `www` e a raiz deve continuar listada, como redirecionamento.
- Se a raiz sumir da lista, ela é adicionada de volta pelo painel ("Add domain alias"), antes do DNS.

**Opção C: esperar.** As tentativas automáticas terminam em cerca de 3 dias depois do cadastro dos domínios, e então a opção A deve funcionar.

**Não recomendado:** remover os dois domínios e cadastrar de novo. A tela de cadastro converte o `www` em raiz outra vez.

### 2.4 O que muda no site com a troca do principal

**Nada que exija deploy:**
- os canonicals já usam `https://www.futuroagora.tech`, que está fixo no código;
- o build atual já está em modo de produção, porque a regra do `next.config.mjs` aceita tanto a raiz quanto o `www`.

## 3. HSTS e indisponibilidade: o que é possível e o que não é

### 3.1 O limite técnico

- **Emissão do certificado:** a Netlify só emite o certificado Let's Encrypt **depois** que o DNS do `www` e da raiz aponta para ela. Até lá, o servidor dela apresenta o certificado `*.netlify.app`, que não vale para `futuroagora.tech`.
- **Efeito do HSTS:** quem já visitou o site tem o HSTS de 2 anos da Vercel guardado. Para esse visitante, o erro de certificado **não oferece "continuar mesmo assim"**: a página fica indisponível até o certificado sair. Visitantes novos veem um aviso de segurança.
- **Certificado próprio emitido antes:** não resolve. A documentação diz que, para um certificado próprio, a Netlify "validates … that the DNS record for the domain is pointed at Netlify".

**Conclusão: haverá uma janela de indisponibilidade por erro de certificado entre a propagação do DNS e a emissão.** Ela costuma durar minutos, mas não é possível garantir a duração.

### 3.2 Como reduzir a janela

1. **TTL:** os dois registros que mudam já estão com TTL 300 (5 minutos). Não é preciso baixar nada antes. Confirme no painel da Hostinger que o TTL aparece como 300.
2. **Trocar os dois registros juntos**, um em seguida do outro. O certificado cobre a raiz e o `www` numa emissão só.
3. **Disparar a emissão manualmente** assim que o DNS público mostrar os valores novos. Assim não é preciso esperar o ciclo de 10 minutos da Netlify (passo E5).
4. **Sem obstáculos conhecidos:** não há AAAA, nem DNSSEC, nem CAA restritivo, nem registros A duplicados.
5. **Horário de pouco tráfego:** de madrugada, entre 02:00 e 05:00 (Brasília), com você disponível por cerca de 1 hora.
6. **Volta rápida:** com TTL 300, a volta para a Vercel também se propaga em minutos (seção 6).

### 3.3 HSTS depois da migração

- O código novo não envia o cabeçalho HSTS, e a Netlify só o acrescenta nos endereços `*.netlify.app`.
- Os navegadores mantêm a política de 2 anos que já guardaram, então a segurança não cai de imediato.
- **Recomendação para depois da migração:** incluir no código `Strict-Transport-Security: max-age=63072000`, o mesmo valor de hoje, sem `includeSubDomains` e sem `preload`.
- Isso exige um deploy (15 créditos) e a sua autorização. Pode ir junto com a próxima atualização do site.

## 4. Valores exatos exigidos pela Netlify

| Registro na Hostinger | Valor atual (Vercel) | Valor novo (Netlify) | TTL |
|---|---|---|---|
| A, nome `@` | `216.198.79.1` | **`75.2.60.5`** | 300 |
| CNAME, nome `www` | `53bce4bd9b8875ba.vercel-dns-017.com` | **`futuroagora-tech.netlify.app`** | 300 |

- **Por que A e não ALIAS:** a Netlify aceita ALIAS para `apex-loadbalancer.netlify.com`, mas o painel da Hostinger usa registros A para a raiz. Usar A é a alternativa oficial e mais simples.
- **Editar, não adicionar:** edite o registro existente. **Não pode sobrar outro registro A na raiz**; a documentação diz que "multiple A records on the apex domain will cause certificate failures".
- **Os demais registros** (MX, TXT, CNAME de e-mail, DMARC) **não são tocados**. Nenhum tem necessidade técnica de mudar.

## 5. Procedimento da Fase 8.7 (depois da sua aprovação)

### Pré-requisitos (podem ser feitos em dias anteriores)

- [ ] **P1.** `www.futuroagora.tech` como principal na Netlify (seção 2.3), confirmado por mim pela API.
- [ ] **P2.** Print da zona completa da Hostinger enviado e conferido por mim.
- [ ] **P3.** Saldo de créditos da Netlify conferido. A troca de DNS não consome créditos.
- [ ] **P4.** Horário combinado (madrugada).
- [ ] **P5.** Na hora, eu registro a referência: impressões do banco, deploy da Vercel `dpl_F2e1…` e status das páginas.

### Execução

| Passo | Quem | Ação | Verificação |
|---|---|---|---|
| E1 | Eu, com autorização | Mudar a proteção do projeto para **"Previews only"** (só deploys que não são de produção) | O endereço técnico continua exigindo a senha HTTP Basic de `HOMOLOGACAO_ACESSO` e `noindex` (Edge Function). O domínio oficial ainda está na Vercel |
| E2 | Você, na Hostinger | Editar **A `@`** para `75.2.60.5` (TTL 300) | — |
| E3 | Você, na Hostinger | Editar **CNAME `www`** para `futuroagora-tech.netlify.app` (TTL 300) | — |
| E4 | Eu | Acompanhar a propagação no DNS público | Raiz = `75.2.60.5`; `www` → `futuroagora-tech.netlify.app` |
| E5 | Você, na Netlify | Domain management → **HTTPS** → **Verify DNS configuration** → **Provision certificate** (ou **Renew certificate**, se esse for o botão mostrado) | Certificado "Let's Encrypt" cobrindo `futuroagora.tech` e `www.futuroagora.tech` |
| E6 | Eu | Validar o domínio oficial | Ver a lista abaixo |
| E7 | Eu | Ler os registros da Netlify e conferir a integridade do banco | Nenhum 5xx persistente; impressões do banco iguais |

**Validação do passo E6:**
- `server: Netlify` em `www` e na raiz;
- `https://futuroagora.tech` → 301 para `https://www.futuroagora.tech/`, e `http://` → `https://`;
- home, notícias, categorias, pesquisa, artigo, `/media`, sitemap, news-sitemap, RSS, robots e ads.txt respondendo 200;
- **sem** `noindex` e **sem** pedido de senha no domínio oficial;
- canonical com `www`.

Vou precisar liberar a raiz `futuroagora.tech` na rede desta sessão; o pedido aparece como um cartão de aprovação para você.

**Depois, na Fase 8.8 (com autorização separada):** reenviar os sitemaps no Search Console e acompanhar a indexação por alguns dias.

## 6. Critérios objetivos de rollback

Volte para a Vercel se **qualquer** uma destas condições ocorrer:

| # | Critério | Limite |
|---|---|---|
| R1 | Certificado não emitido | Mais de **60 minutos** depois de o DNS público mostrar os valores novos, mesmo com Verify e Provision disparados |
| R2 | Redirecionamento errado | `www` → raiz, laço de redirecionamento, ou redirecionamento para `vercel.app` ou `netlify.app` |
| R3 | Erros do servidor | 5xx em home, artigo ou sitemap por mais de **10 minutos**, ou mais de **2%** das requisições em 10 minutos |
| R4 | Banco de dados | Erros repetidos de conexão com o Neon que derrubem páginas (o aviso `kind: Closed` isolado e sem falha de requisição não conta) |
| R5 | Indexação bloqueada | O domínio oficial respondendo com `noindex`, 401 ou pedido de senha, sem correção possível em até 15 minutos |
| R6 | Dados | Qualquer diferença na impressão editorial ou dos ids dos artigos que não seja causada pelo uso normal |

### 6.1 Como voltar

1. **Na Hostinger** (mesmos registros, TTL 300):
   - A `@` → **`216.198.79.1`**;
   - CNAME `www` → **`53bce4bd9b8875ba.vercel-dns-017.com`**.
2. **Vercel:**
   - o projeto continua com os dois domínios cadastrados e o deploy `dpl_F2e1jiFo77TX2wcmGEppLqmfAY2B` ativo; **não remova os domínios da Vercel durante a migração**;
   - o certificado que a Vercel já tem continua valendo até o vencimento, e ela o renova sozinha quando o DNS volta a apontar para ela.
3. **Banco:** nada a fazer. A Vercel usa o mesmo banco, e as migrações são aditivas.
4. **Netlify:** pode voltar a proteção para "todos os deploys". Não é obrigatório.
5. **Tempo esperado da volta:** cerca de 5 a 15 minutos, por causa do TTL 300 e do cache dos provedores de internet.

## 7. Preservação e restrições

- **Registros da Hostinger:** só A `@` e CNAME `www` mudam. MX, TXT (Search Console, SPF), DMARC, DKIM, `autodiscover` e `autoconfig` ficam como estão.
- **Proteção e pontos que não são tocados:**
  - a proteção do projeto Netlify só muda no passo E1, com a sua autorização;
  - a integração do Neon com a Vercel, o projeto Vercel e o FuturoAgora.com.br não são tocados;
  - os lotes editoriais não são aplicados.
- **Sem deploy:** a Fase 8.7 não precisa de deploy.
