# Fase 7.2 — Homologação e compatibilidade com a Netlify (22/12/2026)

> **Nada mudou em produção:** domínio, DNS e Hostinger, projeto da Vercel, banco de produção, FuturoAgora.com.br (projeto `futuroagora-br`), AdSense e MailerLite.
> **Banco de produção** (conferido no fim, só com SELECT): 69 artigos, 2 imagens, última alteração em 19/12/2026 14:36, nenhuma tabela nova e nenhum artigo de teste.

## 1. Ambiente criado

| Recurso | Situação |
|---|---|
| Projeto Netlify | `futuroagora-tech-homologacao` (id `22193d3b-…`), na equipe já existente. É independente do `futuroagora-br` |
| Endereço | https://futuroagora-tech-homologacao.netlify.app. Não há domínio próprio ligado |
| Proteção | **Duas camadas.** (1) Projeto **privado**: só abre com login na equipe Netlify. (2) Edge Function `acesso-homologacao`: exige login HTTP Basic e responde 401 com `noindex` a qualquer pedido sem credencial, inclusive imagens, sitemap, RSS e arquivos estáticos |
| Banco | Branch Neon `homologacao-fase7`, papel `homologacao_app`, endpoint `ep-silent-salad-ac1t7pzh`. Não foi criado outro banco, e o lote piloto foi preservado (10 notas) |
| Variáveis | Todas no gerenciador da Netlify, **nenhuma no GitHub**. São secretas `DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` e `HOMOLOGACAO_ACESSO`, só no contexto Production. `FUTURO_AGORA_HOMOLOGACAO=1` vale em todos os contextos |
| Deploy | Envio direto do código à Netlify, que compila no próprio sistema dela. O projeto **não** está ligado ao GitHub, para que cada push não gere uma publicação de produção paga em créditos |

O contexto Production também é protegido: o modo homologação é decidido **no build**. A regra é: se o endereço principal do projeto na Netlify (`URL`) não é `futuroagora.tech`, a homologação fica ligada. Isso vale qualquer que seja o nome do contexto. Previews e branch deploys não recebem os segredos: a Edge Function responde 503 (falha fechada) e o site fica sem banco.

## 2. Adaptações no código (mínimas, compatíveis com a Vercel)

| Item | Adaptação | Efeito na Vercel |
|---|---|---|
| Prisma | `binaryTargets = ["native", "rhel-openssl-3.0.x"]`. As funções da Netlify rodam em Amazon Linux 2023 | Nenhum: o motor nativo continua sendo usado |
| Build e Node | `netlify.toml`: `npm run build`, publicação de `.next`, `NODE_VERSION=24`, adaptador `@netlify/plugin-nextjs`, sem versão fixa | Ignorado |
| Proteção | `netlify/edge-functions/acesso-homologacao.js`. Exige login fora do domínio oficial e acrescenta `X-Robots-Tag: noindex, nofollow, noarchive`. No domínio oficial não faz nada | Ignorado |
| Modo homologação | `next.config.mjs` calcula o modo no build e o fixa no código. Ele também acrescenta um `noindex` final, válido em qualquer host, quando o modo está ligado | Mesmo resultado de antes: Preview liga, Production não |
| Limite de tentativas do painel | O IP do cliente vem de `x-nf-client-connection-ip` na Netlify. Na Vercel continua vindo de `x-vercel-forwarded-for`; o cabeçalho de cada plataforma é sobrescrito por ela | Igual |
| Cache das imagens | `/media` envia também `Netlify-CDN-Cache-Control: durable`. A imagem fica no cache compartilhado da Netlify e não chama a função de novo | Ignorado |
| Teste | `npm run test:homologacao` passa a aceitar `HOMOLOGACAO_ORIGEM` (deploy publicado) e `HOMOLOGACAO_ACESSO` | — |

Não foi preciso mudar a arquitetura, as páginas nem as Server Actions. O `sharp` funcionou sem ajuste.

## 3. Compatibilidade verificada no ambiente real

| Recurso | Resultado na Netlify |
|---|---|
| Next.js 16.5.1 | Adaptador `@netlify/plugin-nextjs` 5.16.13. As páginas dinâmicas rodam na função `___netlify-server-handler`; as estáticas saem do cache |
| Node 24 | Build e funções em `nodejs24.x` |
| React 19 e Server Actions | Login, logout, criação, edição, publicação e notas de correção feitos pelo painel real |
| Prisma e Neon | Leitura e gravação no branch de homologação. O teste confirma que o rascunho criado pelo site aparece no banco `ep-silent-salad-…` |
| Sharp e upload | PNG enviado e convertido em WebP. O upload aceita até 3,5 MB, abaixo do limite de 6 MB da função (4,5 MB para corpo binário) |
| Entrega e cache de imagens | `/media`: primeira leitura com `Netlify Durable; stored`, as seguintes com `hit` (0,26 s), sem chamar a função |
| SSR, ISR e cache | Páginas institucionais pré-renderizadas com `Next.js; hit` e `Netlify Durable; hit`. As páginas com `force-dynamic` (home, categorias, artigos) chamam a função a cada visita, como na Vercel |
| Cabeçalhos de segurança | CSP, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy e HSTS (este acrescentado pela Netlify, com preload). `/admin` com `Cache-Control: private, no-store` |
| Sitemap e RSS | `sitemap.xml` com 86 URLs, RSS e `robots.txt` corretos, sempre com o domínio oficial nos endereços. `news-sitemap.xml` vazio, como hoje: não há artigos das últimas 48 h |
| Redirecionamentos | 3 regras geradas pelo adaptador, processadas sem erro |
| Páginas | **As 86 URLs do sitemap responderam 200.** Média de 0,78 s e máxima de 1,56 s |
| SEO e dados estruturados | Mesmo HTML gerado pelo código. Em homologação, todo o site leva `noindex` |
| Indexação | Sem credencial: 401 com `noindex` em todas as rotas. Com credencial: `meta robots noindex, nofollow` e `X-Robots-Tag: noindex, nofollow, noarchive` em tudo |
| Anúncios e newsletter | Sem script do AdSense. O formulário não envia ao MailerLite e o botão de inscrição fica desativado |

## 4. Testes reais (todos aprovados)

`tests/homologacao-painel.e2e.mjs` rodou contra a Netlify, com o projeto temporariamente público e protegido só pela Edge Function. Depois o projeto voltou a ser privado, o que foi conferido.

- Identidade do banco conferida antes de gravar: `ep-silent-salad-ac1t7pzh`.
- Sem credencial: 401 com `noindex` em `/`, `/admin`, `/media/…`, `/sitemap.xml`, `/rss.xml` e `/robots.txt`.
- Modo homologação: faixa de aviso, `noindex`, sem anúncios, newsletter sem envio.
- 13 páginas com o acervo real devolveram 200, com um `h1` cada e sem rolagem horizontal. O artigo piloto mostra fontes e nota de correção.
- No painel:
  - login;
  - upload de imagem (WebP, cache durável);
  - rascunho invisível ao público e gravado no banco de homologação;
  - edição e publicação;
  - nota de correção;
  - logout.
- Limpeza: 1 artigo e 1 imagem de teste removidos. A homologação ficou com 69 artigos, 2 imagens e o piloto intacto.

**Lighthouse** (mediana de 3 execuções, `lighthouse-netlify.json`):

| Página | Celular: desempenho / acessibilidade / práticas | Computador | TTFB |
|---|---|---|---|
| Início | 90 / 100 / 96 | 100 / 100 / 96 | 0,2 s |
| Categoria IA | 97 / 100 / 96 | 100 / 100 / 96 | 1,1–1,3 s |
| Artigo piloto | 97 / 100 / 96 | 79 / 100 / 96 (CLS 0,47, ver abaixo) | 1,8 s |
| Artigo 69 | 79 / 100 / 100 | 88 / 100 / 100 | 1,1–2,0 s |
| Pesquisa | 97 / 100 / 96 | 100 / 100 / 96 | 1,0–1,4 s |
| Sobre nós | 96 / 100 / 100 | 100 / 100 / 100 | 0,15 s |
| Contato | 94 / 100 / 100 | 100 / 100 / 100 | 0,15 s |

- **Acessibilidade: 100 nas 17 páginas**, incluindo as institucionais e o painel.
- **SEO entre 58 e 61:** por causa de `is-crawlable` (o `noindex` intencional) e `robots-txt`. O Lighthouse busca o `robots.txt` sem a credencial e recebe 401.
- **CLS de 0,47 no artigo piloto no computador** (2 de 3 execuções): troca das fontes web quando terminam de chegar, por volta de 1,6 s. No teste local da Fase 7.1 foi 0,005. É uma variação de rede, não da Netlify, mas fica como **ponto a acompanhar** nos dados reais do Search Console.
- **Limitações:**
  - imagens externas (Unsplash, ESA, ESO, NASA, postimg) não carregam neste ambiente, o que reduz o peso medido;
  - as medições partem de uma máquina de testes, não do Brasil.
- **Proteção contra robôs da Netlify:** rajadas do navegador automatizado, com cerca de 120 requisições em segundos, recebem um desafio "We are verifying your connection" (403). O teste espaça as navegações e aguarda o desafio. Para visitantes comuns isso não aparece.

## 5. Comparativo Netlify × Vercel

Tempo até o primeiro byte, mesmo momento e mesma máquina, 5 medições. Vercel = produção atual com o código da `main`. Netlify = homologação com o código desta branch.

| Página | Vercel (iad1) | Netlify (us-east-2) |
|---|---|---|
| `/` | 0,27–0,39 s (1.ª: 0,59) | 0,30–0,34 s (1.ª, a frio: 2,9) |
| Artigo | 0,65–1,0 s | 0,87–1,27 s |
| Categoria | 0,19–0,29 s | 1,05–1,21 s |
| Sobre nós | 0,17–0,31 s | 0,18–0,28 s |

| Critério | Vercel (Hobby, atual) | Netlify (Free hoje; Personal no futuro) |
|---|---|---|
| Desempenho | Um pouco melhor nas páginas dinâmicas. Funções em Washington (iad1) | Equivalente nas páginas estáticas e na home. Categorias mais lentas no teste, a investigar com tráfego real. Funções em Ohio (us-east-2). O Neon fica em São Paulo nos dois casos |
| Compatibilidade | Nativa | Completa, com as adaptações da seção 2 |
| Segurança | Vercel Authentication nos previews. Cabeçalhos do Next | Projeto privado mais Edge Function. Cabeçalhos do Next mais HSTS com preload. Proteção automática contra robôs |
| Consumo medido | — | 4.167 requisições, cerca de 63 MB e 2.212 execuções de função em cerca de 1 h de testes |
| Custo | US$ 0, mas o Hobby **proíbe uso comercial** (anúncios). Pro: US$ 20/mês | Free: US$ 0 com 300 créditos. Personal: US$ 9/mês com 1.000 créditos. O uso comercial é **permitido** já no Free |
| Limitações | Nenhuma nova | Créditos compartilhados entre os projetos. Cada publicação em produção custa 15 créditos. Funções de 6 MB por requisição. Senha simples para visitantes só no Pro; nos planos Free e Personal o caminho é "privado" mais a Edge Function |
| Manutenção | Integração com GitHub e previews automáticos | Igual se ligado ao GitHub. Precisa acompanhar o uso de créditos |
| AdSense | Exige o Pro (US$ 20/mês) | Permitido no Free e no Personal |

## 6. Créditos

**Usados nesta fase:**
- 3 publicações de produção × 15 = **45 créditos**. A primeira saiu sem as funções do Next, porque o adaptador ainda não estava declarado.
- Tráfego dos testes: cerca de 63 MB × 20/GB = cerca de **1,3**.
- Requisições: 4.167 × 2/10 mil = cerca de **0,8**.
- Computação: 2.212 execuções × cerca de 0,4 s × 1 GB = cerca de 0,25 GB-h × 10 = cerca de **2,5**.
- **Total estimado: cerca de 50 créditos.** O saldo exato só aparece no painel: Team → Billing → Usage. A API disponível aqui não mostra o saldo.

**Estimativa de produção** do FuturoAgora.tech, por 1.000 páginas vistas:
- requisições ao próprio site: 20 a 40 por página, cerca de 6 créditos;
- tráfego: 260 a 500 KB por primeira visita, menos nas seguintes, cerca de 5 a 10 créditos;
- computação: 1 página mais 3 a 6 pré-buscas de links por visita, cerca de 3 a 6 créditos.

Isso dá **cerca de 15 a 20 créditos por 1.000 páginas vistas**, mais 15 por publicação.

**Personal com 1.000 créditos divididos entre os dois portais:**
- 20 publicações por mês somando os dois sites = 300 créditos;
- sobram cerca de 700, o que dá cerca de **35 a 45 mil páginas vistas por mês** para os dois portais juntos.

Acima disso há duas saídas:
- ativar a recarga automática, pacotes de US$ 5 (**a recarga vem desligada; não a ativei**);
- o site fica pausado até o ciclo seguinte. Confirme no painel o comportamento exato do Personal sem recarga.

**Recomendações para economizar** (não implementadas, porque mudam comportamento):
1. Desativar a pré-busca automática dos links de categoria no menu (`prefetch={false}`). Hoje cada visita dispara várias execuções de função; foram centenas para `/categoria/*` nos testes.
2. Guardar home, categorias e artigos no cache da CDN por alguns minutos. O painel já invalida com `revalidatePath`. Isso reduziria muito a computação na Netlify e também na Vercel.
3. Juntar pequenos commits antes de publicar: cada publicação custa 15 créditos.

## 7. Credenciais da homologação

Estão só no gerenciador da Netlify e num arquivo de acesso exclusivo desta sessão de trabalho, fora do repositório: `/tmp/claude-0/s/729664536324/scratchpad/segredo/ACESSO-HOMOLOGACAO-NETLIFY.txt`. Esse arquivo é temporário e some quando o ambiente for reciclado.

Ao fim da homologação:
- excluir o projeto;
- excluir o branch Neon `homologacao-fase7`;
- remover os hosts liberados para esta sessão.

Os valores secretos não aparecem no GitHub. Para descartá-los antes disso, basta trocar os quatro valores no painel da Netlify e publicar de novo.

## 8. Plano de transferência do domínio e rollback

Ver `transferencia-dominio-e-rollback.md`. Nada foi executado.
