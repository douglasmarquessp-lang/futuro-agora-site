# Fase 7.3: otimização de custos, desempenho e segurança (22/12/2026)

> Nada foi alterado em produção.
>
> Ficaram intocados:
> - a `main`;
> - o domínio e o DNS;
> - a Vercel;
> - o Neon de produção (só SELECT, último em 22/12: 69 artigos, 2 mídias, última alteração em 19/12 14:36:41, endpoint `ep-lively-voice-ac29t8q2`);
> - o FuturoAgora.com.br;
> - o AdSense e o MailerLite.
>
> Nenhum serviço foi contratado e a recarga automática não foi ligada. O projeto de homologação na Netlify voltou ao modo privado.

## 1. Otimizações implementadas

| Otimização | Como | Arquivos |
|---|---|---|
| **Páginas públicas em cache (ISR)**, invalidadas pelo painel | Os seguintes conteúdos saíram de `force-dynamic` para ISR: home, página 1 das categorias, `/noticias` e artigos. O painel já chamava `revalidatePath` e `updateTag` ao salvar, publicar, despublicar e excluir. O tempo de revalidação é só rede de segurança: 1 h nas listagens e 1 dia nos artigos | `src/app/page.tsx`, `categoria/[slug]/page.tsx`, `noticias/page.tsx`, `artigo/[slug]/page.tsx` |
| **Variações com query em rotas dinâmicas próprias** | `?page=N` e `?cat=` são reescritos (`rewrites` no `next.config.mjs`) para `/categoria/[slug]/pagina`, `/noticias/pagina` e `/inicio-legado`, com as mesmas regras de antes: 308 para URLs antigas e 404 para valores inválidos | `next.config.mjs`, `src/app/**/pagina/page.tsx`, `src/app/inicio-legado/page.tsx` |
| **Chave do cache da Netlify** | O adaptador só variava o cache por `_rsc`, então `/categoria/x?page=2` recebia a página 1 guardada na CDN (achado e corrigido nesta fase). Agora o build da Netlify envia `Netlify-Vary: query=page\|cat` | `next.config.mjs` |
| **Contador de visualizações fora da renderização** | O artigo chamava um `UPDATE` a cada renderização, o que impedia o cache. Agora o navegador chama `POST /api/visualizacao`, que tem checagem de origem, resposta `private, no-store` e só conta matérias publicadas. O número exibido é atualizado na tela | `src/app/api/visualizacao/route.ts`, `src/components/article-views.tsx` |
| **Pré-busca seletiva** | `prefetch={false}` nos links públicos: menu, faixa de categorias, rodapé, migalhas, etiquetas que levam à pesquisa e paginação. Antes, cada página aberta disparava cerca de 13 pré-buscas dinâmicas. A navegação continua no cliente ao clicar | todos os `<Link>` fora do painel |
| **Menos chamadas ao Neon** | Com o cache, as consultas só rodam na regeneração. Os caches de dados (`unstable_cache`) da home, do letreiro e das categorias passaram de 20–60 s para 1 h e 1 dia, e o painel continua invalidando pela etiqueta | `src/lib/article-list.ts`, `src/lib/category-data.ts` |
| **Build sem banco** | Os previews da Vercel não têm `DATABASE_URL`. Neles, a home e `/noticias` passam a ser renderizadas sob demanda, em vez de congelar uma página vazia | `src/lib/build-sem-banco.ts` |
| **Imagens** | Já estavam em cache durável e imutável desde a Fase 7.2. Conferido de novo: `"Netlify Edge"; hit` | — |

**O que não vai para cache público:**

- painel (`/admin`): `private, no-cache, no-store`, verificado na Netlify;
- sessões e login;
- `/api/visualizacao`: `private, no-store`;
- pesquisa e as rotas `/…/pagina`, que são dinâmicas e `no-store`;
- rascunhos: o 404 de um rascunho não fica no cache, e a publicação o substitui na hora.

A despublicação tira o artigo do cache e das listagens imediatamente. Os dois casos foram testados na Netlify (seção 4).

**Mudança de comportamento, de propósito.** `?page=1`, `?page=` vazio e `/?cat=` vazio deixam de redirecionar e respondem 200 com canonical na URL limpa. O motivo: a Netlify reanexa a query original a todo redirecionamento cujo destino não tenha query própria, e `/?page=1 → /` virava `/?page=1 → /?page=1`, um laço observado no deploy desta fase. A Netlify não oferece como desligar isso ([fórum da Netlify](https://answers.netlify.com/t/disable-netlify-passing-query-params-on-302-redirect/71289), [documentação de redirects](https://docs.netlify.com/manage/routing/redirects/redirect-options/)). Para SEO o efeito é o mesmo, porque o canonical consolida a URL.

Resta uma peculiaridade, sem laço: na Netlify, `/?cat=Tecnologia` leva a `/categoria/tecnologia?cat=Tecnologia`, que mostra a categoria com canonical limpo.

## 2. Comparativo de consumo, antes e depois

Usei uma amostra padronizada (`tests/amostra-consumo.mjs`):

- 3 visitantes em navegador real, com a pré-busca ativa;
- 8 páginas cada (home, 2 categorias, 2 artigos, notícias e sobre), ou seja, 24 navegações;
- a mesma amostra, no mesmo projeto, antes e depois do deploy.

A medição "depois" é a segunda passada, com o cache já aquecido. Dados da observabilidade da Netlify:

| Métrica (24 navegações) | Antes (código da 7.2) | Depois (7.3) | Redução |
|---|---|---|---|
| Requisições ao site | 617 | 312 | **−49%** |
| Execuções de função (`___netlify-server-handler`) | 336 | 6 (só o contador) | **−98%** |
| Pré-buscas dinâmicas (RSC) | 310 | 0 | −100% |
| Documentos servidos pela função | 24 de 24 | 0 de 24 (todos da CDN) | −100% |
| Banda das funções | 1,03 MB | 6,4 kB | −99% |
| Consultas ao Neon (estimativa) | cerca de 6 por resposta dinâmica, ou seja, cerca de 2.000 | 6 `UPDATE` do contador e a regeneração ocasional | cerca de −99% |

Na primeira passada depois do deploy, com o cache frio, foram 4 documentos gerados sob demanda e 6 chamadas ao contador. Arquivos: `amostra-antes-fase7-2.txt` e `amostra-depois-fase7-3.txt`.

## 3. Lighthouse (Netlify, mediana de 3 execuções, mesmas páginas e método da 7.2)

| Página | Desempenho (celular) | Desempenho (desktop) | CLS desktop | TTFB (celular) |
|---|---|---|---|---|
| home | 90 → 90 | 100 → 100 | 0 → 0 | 0,21 → 0,14 s |
| categoria | 97 → 96 | 100 → 100 | 0 → 0 | 1,27 → **0,12 s** |
| **artigo piloto** | 97 → 91¹ | **79 → 100** | **0,47 → 0** | 1,79 → **0,11 s** |
| artigo 69 | 79 → 79 | 88 → 89 | 0,09 → 0 | 2,02 → **0,13 s** |
| pesquisa (dinâmica) | 97 → 97 | 100 → 99 | 0 → 0 | 1,39 → 1,07 s |
| sobre | 96 → 86¹ | 100 → 100 | 0 → 0 | 0,16 → 0,14 s |
| contato | 94 → 94 | 100 → 100 | 0 → 0 | 0,19 → 0,17 s |

- Acessibilidade 100 em todas.
- Boas práticas 96–100, como antes.
- SEO 58–61, só por `is-crawlable` e `robots-txt`: a homologação exige login e `noindex`, como esperado.

¹ **Variação da máquina de medição, não do código.** A queda veio do TBT (tempo de bloqueio), não do LCP nem do CLS. Para checar, rodei o Lighthouse local, na mesma máquina e com as execuções intercaladas, comparando o build da 7.2 (08aec7d) com o da 7.3. O código da 7.3 ficou igual ou melhor: TBT de 161–194 ms contra 172–238 ms, desempenho de 93–96 contra 92–94 (`lighthouse-local-sobre-celular.txt`).

O LCP do artigo 69 no celular (4,5 s) é a capa externa, servida por um host de imagens de terceiros. Dá para resolver hospedando as capas em `/media`, item que já está no inventário de imagens.

**CLS de 0,47: causa e correção.**

- **Causa.** As reservas ajustadas do `next/font` usam só `local("Arial")` e `local("Times New Roman")`, que não existem no Android nem no Linux, onde roda o Lighthouse. Nesses sistemas o texto aparecia na fonte padrão, mais larga e sem ajuste. O título do piloto ocupava 3 linhas (158 px) e passava a 2 linhas (106 px) quando a Bebas Neue carregava, e toda a página pulava.
- **Correção.**
  - Faces "Reserva" com as mesmas métricas calculadas pelo `next/font` sobre fontes equivalentes: Arimo, Liberation e Roboto para a Arial; Tinos e Liberation Serif para a Times. A Noto Serif, do Android, tem métricas próprias, calculadas com a mesma fórmula;
  - espaço reservado para a capa: proporção 16:9 até a imagem chegar, depois a proporção real.
- **Design.** Inalterado depois que as fontes carregam.
- **Teste de estresse** (fontes atrasadas 1,5 s de propósito): piloto 0,459 → 0,007 (desktop) e 0,009 (celular); artigo 69 0,126 → 0,001; home e categorias ≤ 0,005.

## 4. Regressão

| Suíte | Resultado |
|---|---|
| `tsc --noEmit` | ok |
| Unitários (`npm test`) | 86/86. Inclui os testes novos do modo homologação: contexto da Netlify, domínio oficial por engano e Edge Function |
| `test:admin` | 13/13 |
| `test:admin-legacy` | 6/6 |
| `test:dates` | 6/6 |
| `test:corrections` | 9/9 |
| `test:migration` | 5/5 |
| `test:rehearsal` | 12/12 |
| `test:migration-script` | 4/4 |
| `seo:categories` / `seo:preview` / `seo:editorial` | 3/3 · 2/2 · 6/6 |
| Build sem banco (como no preview da Vercel) | ok: home e notícias caem para renderização sob demanda |
| **`test:homologacao` local** (pendente desde a 7.2), no banco real de homologação pela ponte | **ok**, completo |
| `test:homologacao` contra o deploy da Netlify | **ok**, 14 etapas, com as etapas novas: cache, invalidação na publicação, contador privado e despublicação imediata |

Depois dos testes, a homologação ficou com 69 artigos, 0 artigos de teste e 0 sessões abertas.

Os últimos ajustes nos tempos de revalidação (1 h e 1 dia) foram conferidos com `tsc`, testes unitários e build. **Ainda não estão publicados** na homologação, porque o próximo deploy depende das credenciais novas (seção 6).

## 5. Capacidade estimada dos 1.000 créditos (plano Personal, compartilhado com o FuturoAgora.com.br)

**Premissas:**

- preços atuais da Netlify: requisições 2 créditos por 10 mil; banda 20 por GB; computação 10 por GB-hora; deploy 15;
- função de 1 GB;
- duração média de cerca de 0,45 s antes e 0,3 s depois;
- cerca de 350 kB por visualização para um visitante novo. É o caso pior, porque visitantes que voltam usam o cache do navegador.

| Por 10 mil visualizações | Antes | Depois |
|---|---|---|
| Requisições (26 → 13 por visualização) | cerca de 51 | cerca de 26 |
| Banda (cerca de 3,5 GB; antes, mais cerca de 0,4 GB de pré-buscas) | cerca de 78 | cerca de 70 |
| Computação (14 → 0,25 execuções por visualização) | cerca de 175 | cerca de 2 |
| **Total** | **cerca de 300** | **cerca de 100** |

**Custos fixos por mês:**

- deploys: 4 deploys = 60 créditos;
- regeneração do cache: no pior caso, com todo o acervo visitado continuamente, cerca de 9 mil regenerações, ou cerca de 16 créditos.

Resultado: **cerca de 90 mil visualizações por mês** no total dos dois portais, contra cerca de 30 mil com o código da 7.2. Com a banda dominando o custo, o ganho seguinte viria de imagens mais leves.

Consumo desta fase: 2 deploys (30 créditos) e tráfego de testes (menos de 1 crédito).

## 6. Situação das credenciais

| Credencial | Situação |
|---|---|
| Senha do papel `homologacao_app` (Neon, branch `homologacao-fase7`) | **Renovada.** Feita por `ALTER ROLE` a partir de um arquivo privado, sem passar pela conversa. A nova autentica no endpoint de homologação e a antiga é recusada |
| Sessões do painel na homologação | **Encerradas** (`AdminSession` apagada) |
| `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `HOMOLOGACAO_ACESSO`, `DATABASE_URL` (com a senha nova), na Netlify | **Novos valores gerados**, ainda **não cadastrados**: a única ferramenta disponível para cadastrar variáveis exigiria passar os valores pela conversa. **Precisa da sua intervenção manual** (abaixo) |
| Arquivos locais com os valores antigos | Apagados |

**Enquanto você não cadastrar os valores novos**, o deploy atual da homologação não acessa o banco, porque a senha antiga foi revogada. As páginas já em cache continuam aparecendo, mas o painel não funciona. O projeto segue privado.

**Como cadastrar:**

1. Abra o arquivo `/tmp/claude-0/s/729664536324/scratchpad/rotacao/NOVAS-CREDENCIAIS-NETLIFY.txt` no app do Claude (a pasta temporária da sessão).
2. Na Netlify: `futuroagora-tech-homologacao` → Project configuration → Environment variables.
3. Edite as quatro variáveis. Em cada uma: valor secreto, contexto Production, escopos Builds, Functions e Runtime.
4. Me avise. Faço então um deploy (15 créditos) e repito o teste do painel com as credenciais novas.

## 7. Plano definitivo de migração

Está em `plano-migracao-definitiva.md`, com:

- deploy automático da Vercel desligado antes do merge;
- HSTS de 2 anos;
- checagem de CAA;
- gatilho de volta em 30 minutos;
- rollback de código, DNS e banco preservando os dados posteriores ao backup.

Nada foi executado.

**Proteções de ambiente desta fase:**

- o build da Netlify só desliga o modo homologação com `CONTEXT=production` **e** `URL` oficial. Os deploy previews do futuro projeto de produção ficam em homologação, sem anúncios e sem envio ao MailerLite;
- `FUTURO_AGORA_HOMOLOGACAO=1` mantém o modo homologação e o login da Edge Function mesmo com o domínio oficial ligado por engano;
- os previews não têm `DATABASE_URL` de produção: na Vercel, a de Preview não existe; na Netlify, ela fica restrita ao contexto Production.

## 8. Riscos restantes

1. **Emissão do certificado na Netlify durante a troca de DNS**, por causa do HSTS. Mitigado pela janela de baixo tráfego, pelo TTL de 300 s e pelo gatilho de volta em 30 min.
2. **Registros da raiz, CAA, MX e TXT** não puderam ser lidos desta sessão. Precisam ser anotados na Hostinger antes da troca.
3. **Banda** passou a ser o maior custo. As capas externas também pesam no LCP do celular (artigo 69).
4. **Contagem de visualizações** agora exige JavaScript. Robôs sem JS deixam de contar, o que torna o número mais fiel, porém menor.
5. **`/?cat=` na Netlify** chega ao destino com a query antiga (canonical limpo, sem laço).
6. **Credenciais da homologação** dependem do cadastro manual (seção 6).
