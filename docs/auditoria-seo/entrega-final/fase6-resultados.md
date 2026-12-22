# Fase 6 — Resultados dos testes em ambiente isolado (22/12/2026)

Os testes rodaram em um contêiner de testes, com PostgreSQL 16 local e descartável. Nada foi executado contra produção:

- nenhuma escrita no Neon;
- nenhum deploy;
- nenhuma requisição ao domínio real que altere contadores.

O servidor testado foi a build de produção da branch `melhorias/indexacao-seo` (`next build` + `next start`). Os bancos usados foram:

- **ensaio:** réplica local dos 69 artigos, depois dos sete lotes aplicados;
- **fixture `seo_e2e`:** acervo sintético dos testes de SEO.

**Limitação de rede:** o proxy do ambiente bloqueia `i.postimg.cc`, `images.unsplash.com`, `nasa.gov`, `eso.org`, `esa.int`, Rockstar e `pagead2.googlesyndication.com`. Por isso as capas externas e o script do AdSense **não carregaram** nas medições. Os números abaixo são de laboratório e não incluem o custo dessas imagens nem do AdSense. O INP não foi medido: só existe com dados reais de campo (CrUX/Search Console).

## 1. Suítes automatizadas

| Suíte | Banco | Resultado |
|---|---|---|
| `npx tsc --noEmit` | — | ok |
| `npm test` (unitários) | — | 83/83 |
| `test:admin` (painel, sessão, cota de login, anúncios fora do painel) | `admin_e2e` (esquema completo) | 13/13 |
| `test:admin-legacy` (painel no esquema atual de produção) | `legacy_e2e` | 6/6 |
| `test:corrections` (mecanismo de correções) | `corr_e2e` | 9/9 |
| `test:dates` | `dates_e2e` | 6/6 |
| `test:migration` (plano antes/depois das migrações) | `migracao_e2e_*` (cria e apaga) | 5/5 |
| **`test:rehearsal` (ensaio de implantação, novo)** | `ensaio_e2e_*` (cria e apaga) | **12/12** (inclui a reversão com artigo editado depois da aplicação) |
| **`test:migration-script` (homologação)** | `migscript_e2e_*` (cria e apaga) | **4/4** |
| `seo:categories` / `seo:preview` / `seo:editorial` | `seo_e2e` | 3/3 · 2/2 · 6/6 |
| `seo:audit` (fixture) | `seo_e2e` | 87 URLs · 1 erro esperado da fixture (`seo-audit-resumo-vazio`, criado de propósito) · 45 avisos |
| **`seo:audit` (acervo revisado da Fase 5.2)** | ensaio | **356 URLs · 0 erros** · 67 avisos (66 NewsArticle sem `datePublished` e RSS sem `pubDate` = datas desconhecidas preservadas de propósito; 1 título com 112 caracteres) · todos os links internos novos resolvem |
| `npm audit` (com e sem dependências de desenvolvimento) | — | 0 vulnerabilidades |

## 2. Lighthouse 12 (mediana de 3 execuções, laboratório)

| Página | Modo | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Home | mobile | 95 | 96 | 96 | 100 | 2,80 s | 0 | 75 ms |
| Home | desktop | 100 | 96 | 96 | 100 | 0,60 s | 0 | 0 ms |
| Artigo (GTA 6) | mobile | 96 | 94 | 96 | 100 | 2,76 s | 0,018 | 120 ms |
| Artigo (GTA 6) | desktop | 100 | 94 | 96 | 100 | 0,62 s | 0,005 | 0 ms |
| Categoria | mobile | 96 | 96 | 96 | 100 | 2,73 s | 0 | 82 ms |
| Categoria | desktop | 100 | 96 | 96 | 100 | 0,58 s | 0 | 0 ms |
| Sobre nós | mobile | 95 | 96 | 100 | 100 | 2,65 s | 0 | 131 ms |
| Sobre nós | desktop | 100 | 96 | 100 | 100 | 0,55 s | 0 | 0 ms |

No mobile, o LCP de laboratório (Moto G Power, 4G lento simulado) ficou entre 2,65 e 2,80 s, um pouco acima da meta de 2,5 s. O elemento de LCP é texto (o resumo da manchete na home e um parágrafo no artigo), não a imagem. CLS e TBT estão dentro das metas.

Em boas práticas, os 96 pontos se devem apenas aos erros de console das imagens bloqueadas pelo proxy (`ERR_TUNNEL_CONNECTION_FAILED`). Isso é um efeito do ambiente de teste.

O resumo numérico está em `docs/auditoria-seo/fase5-2/lh-resumo.json`.

### Achados de acessibilidade (não corrigidos, para preservar o layout aprovado)

1. **Contraste insuficiente**, por margem pequena, em texto de 11,8 px. São os rótulos de categoria do menu: `#72728a` sobre `#faf8f4` = 4,4:1, e o "Em alta" em `#e8230a` = 4,23:1. O botão "Newsletter" tem branco sobre `#e8230a` = 4,49:1. O mínimo WCAG AA é 4,5:1.
   - **Correção sugerida:** escurecer os tons para cerca de `#66667c` e `#d41f08`. A mudança visual é imperceptível.
2. **Ordem de títulos:** o nome do autor no quadro de autoria do artigo é um `h4` sem `h3` antes dele.
   - **Correção sugerida:** trocar por `h3` ou por `p` estilizado.
3. **Responsividade:** a 360 px de largura, o cabeçalho (`.nav-right`, botão Newsletter) ultrapassa a tela e gera rolagem horizontal. **O problema já existe na `main` em produção**, conforme testado com o mesmo banco. A 768 px e 1280 px não há estouro. Todas as páginas testadas têm um único `h1`.
   - **Correção sugerida:** encolher ou ocultar o texto do botão abaixo de 400 px.

**Atualização da homologação (22/12/2026):** as três correções foram aplicadas com sua autorização, sem mudar o layout. Os resultados estão em `homologacao.md`, seção 1.

## 3. Segurança

- Cabeçalhos em todas as respostas:
  - `X-Content-Type-Options: nosniff`;
  - `X-Frame-Options: DENY`;
  - `Referrer-Policy: strict-origin-when-cross-origin`;
  - `Permissions-Policy` (câmera, microfone e geolocalização desligados);
  - CSP com `base-uri 'self'`, `object-src 'none'`, `frame-ancestors 'none'` e `form-action` restrito ao site e ao MailerLite.
- **HSTS:** não é definido pela aplicação; em domínios próprios, a Vercel envia `Strict-Transport-Security`. **Conferir no domínio real** com `curl -sI https://www.futuroagora.tech`, um teste só de leitura.
- A CSP não restringe `script-src`. Fazer isso exigiria liberar AdSense, Google e MailerLite com cuidado; fica como melhoria opcional, com teste em preview.
- **Painel `/admin`:**
  - `X-Robots-Tag: noindex, nofollow` e `Cache-Control: no-store`;
  - sessão assinada e cota persistente de login (10 tentativas) confirmadas por `test:admin`;
  - alterações sem sessão recusadas pelo servidor;
  - painel funcionando no esquema atual de produção (`test:admin-legacy`) e no esquema novo (`test:admin`).
- `npm audit`: 0 vulnerabilidades.
- Nenhuma credencial no repositório. Os testes usam senha e segredo sintéticos.
- Observação: o botão "Newsletter" aponta para uma URL `preview.mailerlite.io/.../share`. Convém confirmar no MailerLite se é o link definitivo do formulário. Nada foi alterado.

## 4. SEO técnico (fixture e acervo revisado)

Confirmados pelas suítes `seo:*` e pela auditoria:

- Canonical em `https://www.futuroagora.tech`.
- robots.txt.
- noindex intencional nos previews da Vercel. Não é falha de produção.
- Redirecionamentos 308 de slugs antigos.
- 404 real para páginas inexistentes.
- Paginação de categorias.
- sitemap com os 69 artigos e sitemap de notícias (só artigos com data comprovada e recente, sem datas inventadas).
- RSS.
- Open Graph e Twitter.
- JSON-LD `NewsArticle`, `Organization`, `Person` e `BreadcrumbList`.
- Notas de correção públicas.

Os 109 links internos acrescentados na Fase 5.2 apontam para artigos existentes: o gerador os valida, e a auditoria HTTP não encontrou link quebrado.

## 5. Código antigo com esquema novo

A build da `main` (commit `98cece3`, a que está em produção) foi iniciada contra a réplica:

- depois das quatro migrações aditivas;
- depois da aplicação dos sete lotes (com notas, auditoria e revisão gravadas).

Resultado nos dois casos:

- 69 artigos com HTTP 200;
- home, notícias, sitemap, sitemap de notícias, RSS, robots e `/admin` com 200;
- página inexistente com 404;
- nenhum erro no log do servidor.

`/categoria/...` e `/politica-de-correcoes` retornam 404 na `main` porque só existem na nova versão, o que é esperado. Conclusão: as migrações podem ser aplicadas antes do deploy sem quebrar o site atual.
