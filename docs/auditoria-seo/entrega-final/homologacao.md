# Homologação — ajustes finais e preparação do ambiente (22/12/2026)

> **Atualização (Fase 7.1):** o Node foi fixado em `24.x`, o contraste restante foi corrigido, e o branch `homologacao-fase7` foi criado e testado. Ver `fase7-1/README.md`, que substitui as seções 5 e 9 deste documento quanto ao ambiente e ao checklist.

> **Nada foi alterado em produção.** No banco real foram feitos apenas SELECTs. Não houve merge, deploy, migração no Neon de produção, mudança em artigo ou imagem real, nem mudança em DNS, AdSense ou MailerLite. Nenhum recurso externo foi criado: a seção 5 é uma proposta que aguarda sua autorização.

## 1. Acessibilidade e responsividade

| Problema | Correção | Resultado medido |
|---|---|---|
| Contraste dos rótulos de categoria e do botão Newsletter | `--red` de `#e8230a` para `#d9200a` e `--muted` de `#72728a` para `#69697f` (`src/app/globals.css`). São os mesmos tons, um pouco mais escuros | Branco sobre vermelho: 5,05:1. Vermelho sobre o fundo creme: 4,76:1; sobre o papel: 4,55:1. Cinza sobre creme: 5,04:1. Todos atendem ao AA (4,5:1). Os rótulos e o botão saíram da lista de falhas do Lighthouse |
| Hierarquia de títulos na caixa do autor | O nome do autor passou de `<h4>` para `<p>` com o mesmo estilo. O título "Dados do Artigo" da lateral passou de `<h4>` para `<h2>`, também com o mesmo estilo (`src/app/artigo/[slug]/page.tsx`) | Nenhum salto de nível nas 8 páginas testadas, em 5 larguras; `heading-order` não aparece mais no Lighthouse |
| Rolagem horizontal a 360 px | Duas regras de cabeçalho para telas de até 480 px e abaixo de 360 px: menos espaçamento, logotipo e botão um pouco menores. Nada é escondido | Largura do documento igual à da tela em 320, 360, 390, 768 e 1280 px (antes: 401 px em telas de 320 a 390). O botão Newsletter fica visível e clicável em todas: em 320 px ocupa de 223 a 310 px, com 25 px de altura |

Páginas testadas: início, dois artigos, o artigo 69, categoria, Sobre nós, política de correções e painel. A faixa de categorias continua rolando dentro dela mesma, como antes: isso não gera rolagem da página.

**Lighthouse** (mediana de 3 execuções, sobre o acervo revisado da réplica de ensaio; dados em `lh-homologacao.json`):

| Página | Celular: desempenho / acessibilidade / práticas / SEO | Computador |
|---|---|---|
| Início | 94 / 96 / 96 / 100 | 100 / 96 / 96 / 100 |
| Artigo (GTA 6) | 93 / 96 / 96 / 100 | 100 / 96 / 96 / 100 |
| Artigo 69 | 94 / 96 / 96 / 100 | 100 / 92 / 96 / 100 |
| Categoria | 95 / 96 / 96 / 100 | 100 / 96 / 96 / 100 |
| Sobre nós | 95 / 96 / 100 / 100 | 100 / 96 / 100 / 100 |

Na Fase 6, a acessibilidade dos artigos era 94.

**Falhas que permanecem.** Todas já existiam e não foram tocadas, para preservar a identidade visual:

- **Textos cinza em fundo escuro.** São textos com transparência, que o design usa de propósito:
  - descrição do rodapé: 3,2:1;
  - títulos das colunas do rodapé: 2,3:1;
  - linha de direitos e selos do rodapé: 1,7 a 1,8:1;
  - data e tempo de leitura do destaque da home: 2,9:1;
  - visualizações em "Em alta": 2,3:1.

  Para chegar a 4,5:1, basta subir a opacidade desses textos para cerca de 0,6. A mudança é pequena, mas visível no rodapé. Aplico se você autorizar.
- **Números decorativos.** Os números grandes do "Em alta" e da lateral da home são decorativos. Podem receber `aria-hidden="true"`, sem mudança visual.
- **Links das fontes no artigo 69 (computador).** Com 17 px de altura, ficam abaixo dos 24 px recomendados para alvos de toque. É um alerta do Lighthouse, não uma falha de contraste. Pode ser resolvido com mais espaço entre as linhas da lista de fontes.

## 2. Artigo 69 — marco legal da IA

A proposta do lote 07 foi atualizada. A fonte primária é a página da Agência Câmara indicada por você:

<https://www.camara.leg.br/noticias/1331837-votacao-do-projeto-da-lei-geral-de-inteligencia-artificial-fica-para-fevereiro-acompanhe>

Esse endereço não abre neste ambiente (rede bloqueada). Por isso, o conteúdo foi corroborado por reportagens de 21/12, também citadas como fontes:

- Startups.com.br;
- Brasil de Fato;
- Convergência Digital.

Detalhes que só aparecem nessas reportagens são atribuídos a elas no texto.

**Campos atualizados:**
- **Título:** "Marco legal da IA: votação na Câmara fica para fevereiro de 2027".
- **Título SEO:** "Marco legal da IA: votação na Câmara fica para fevereiro".
- **Resumo e meta descrição:** reescritos (meta com 151 caracteres).
- **Texto:**
  - abre com o adiamento;
  - informa que o projeto **não foi votado nem aprovado** pela Câmara;
  - registra que a data exata em fevereiro ainda não foi definida;
  - recapitula a urgência aprovada em 16/12 (298 a 154), a retirada de pauta em 17/12 e a tramitação de volta ao Senado em caso de mudanças.
- **Fontes:** 7.
- **Nota pública de correção:** "Atualização em 22 de dezembro de 2026: a votação prevista para 21 de dezembro foi adiada para o início de fevereiro de 2027, segundo a Agência Câmara. Atualizamos o título, o resumo e o texto, e incluímos a aprovação da urgência, o relator e o link para a tramitação oficial."

**O que não muda:**
- slug: `brasil-pode-votar-marco-legal-da-inteligencia-artificial-nesta-segunda-feira-21`;
- data original de publicação: o validador recusa a alteração desses campos;
- o aviso "será atualizado", que já tinha saído da proposta.

**Lote 07:**
- 9 propostas, plano regenerado e validado;
- hash do plano registrado no relatório do lote.

**Consolidado dos 69 artigos:**
- 23.092 palavras;
- 109 links internos;
- 41 pendências;
- 84 itens reconferidos.

## 3. Migrações: procedimento revisto e testado

**Problema.** Os quatro arquivos SQL têm `BEGIN`/`COMMIT` próprios. Executá-los com `psql -1` criava uma transação externa redundante, com avisos de transação aninhada.

**Novo procedimento.** O script `scripts/deploy/aplicar-migracoes.sh` é o comando exato da implantação:

- usa `psql -X -q -v ON_ERROR_STOP=1`, **sem `-1`**: cada arquivo roda na sua própria transação;
- aplica os arquivos na ordem 20261222, 20261223, 20261224 e 20261225;
- pula o arquivo cuja tabela já existe, o que permite retomar depois de uma falha;
- para no primeiro erro, e o arquivo com erro é revertido por inteiro pelo próprio `BEGIN`/`COMMIT`;
- exige `MIGRACOES_CONFIRM=aplicar-migracoes-aditivas`;
- para qualquer banco fora do loopback, exige também `MIGRACOES_TARGET=producao-autorizada`;
- nunca usa `prisma db push`.

Os testes usam o mesmo script. As fixtures de banco descartável foram alteradas para chamá-lo, de modo que `test:migration`, `test:rehearsal`, `test:admin` e os demais passam pelo comando real.

**`npm run test:migration-script`** (novo, 4 verificações):

1. Sem a confirmação, ou com banco remoto sem autorização, nada é gravado.
2. Com erro forçado no 3º arquivo:
   - o 1º e o 2º ficam aplicados;
   - o 3º é revertido por inteiro;
   - o 4º não roda;
   - não há avisos de transação.
3. Na retomada, os arquivos já aplicados são pulados e os demais aplicados.
4. Uma nova execução não muda nada, e os artigos ficam idênticos.

**Reversão com artigos editados depois da aplicação.** A documentação foi corrigida. O mecanismo decide todos os artigos antes de gravar:

- Se algum artigo do lote foi editado no painel depois da aplicação, ou teve o slug alterado, **a reversão para inteira sem alterar nada** e lista esses artigos para revisão manual.
- Só com `--aceitar-revisao-manual` os demais artigos são revertidos. Os artigos em conflito ficam como estão e são listados.
- Nunca há reversão parcial de um mesmo artigo.

O ensaio (`test:rehearsal`, agora com 12 verificações) cobre exatamente esse caso.

## 4. Verificações de ambiente

| Item | Situação |
|---|---|
| **Versão do Node** | `package.json` pede `"node": ">=22.18.0"`. Segundo a [documentação da Vercel](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) e o [anúncio do Node 26](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel), a Vercel usa a maior versão que a faixa permite, hoje o **Node 26**, e ignora a versão escolhida no painel. Testei com Node 24.24.0 e 26.15.1 baixados do nodejs.org: `npm ci`, build de produção, 83/83 testes unitários e o servidor respondendo com banco descartável. Tudo passou nas duas. **Recomendação:** fixar `"node": "24.x"`, como a própria Vercel recomenda no [aviso do Node 20](https://vercel.com/changelog/node-js-20-is-being-deprecated), para que uma nova versão principal não entre sozinha num deploy. Não alterei esse campo porque ele muda o ambiente de produção: depende da sua autorização (grupo 4) |
| **Sem `prisma db push` no build** | `build` = `prisma generate && next build --webpack`; `postinstall` = `prisma generate`. O log do build não contém `db push` nem `migrate` |
| **Deploy anterior com o esquema migrado** | Testado na Fase 6: o código da `main` sobre o banco migrado respondeu 200 nos 69 artigos. As migrações só criam tabelas novas |
| **Variáveis de ambiente** | O código lê só `DATABASE_URL` (Prisma), `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `NODE_ENV` e `VERCEL`. Nenhum segredo está no repositório (`.env*` no `.gitignore`) |
| **Previews fora do índice** | `next.config.mjs` envia `X-Robots-Tag: noindex, nofollow` para qualquer host que não seja `futuroagora.tech` ou `www.futuroagora.tech`. Isso inclui os endereços `*.vercel.app`. Teste `seo:preview`: 2/2 |
| **Isolamento do banco de produção** | **Precisa ser conferido por você no painel da Vercel** (não tenho acesso). O projeto Neon tem um único branch, `main`, marcado pela integração como "vercel production branch". Se `DATABASE_URL` estiver marcada para Production **e** Preview, os previews já usam o banco real. Ver a seção 5 |
| **Cache das imagens `/media`** | Acrescentei `CDN-Cache-Control` à rota (seção 6), para a CDN da Vercel guardar as imagens e o banco ser lido só na primeira requisição |

## 5. Proposta de ambiente de homologação (aguarda autorização — nada foi criado)

### Recursos

| Recurso | Nome proposto | Finalidade |
|---|---|---|
| Branch do Neon | `homologacao-fase7` (filho de `main`, criado do estado atual) | Cópia do banco real para: as 4 migrações com o script; o dry-run dos 7 planos (0 conflitos esperado); a aplicação dos lotes; a conferência visual |
| Preview da Vercel | deploy da branch Git `melhorias/indexacao-seo` (a Vercel já cria automaticamente para cada push) | Ver o site revisado com o banco de homologação, em endereço `*.vercel.app` com `noindex` |

### Uso estimado e limites gratuitos

**Neon.** O plano do projeto é `free_v3`. Pela API, os limites são:
- 10 branches por projeto, com 1 em uso;
- 1 GB lógico por branch.

O branch `main` ocupa cerca de 33 MB lógicos (o banco tem 9,3 MB). Um branch filho compartilha os dados do pai e só consome espaço com o que mudar: os 69 textos revisados somam menos de 1 MB.

O [FAQ de limites do Neon](https://neon.com/faqs/free-plan-limits-and-quotas) (atualizado em 03/11/2026) lista 100 CU-horas de computação por projeto. O compute do projeto é de 0,25 CU, então 100 CU-horas dão cerca de 400 horas ativas. A homologação deve usar poucas horas, porque o compute hiberna sem uso.

**Vercel.** Previews fazem parte do plano gratuito. A [documentação do plano Hobby](https://vercel.com/docs/plans/hobby) indica que ele é para uso pessoal e não comercial. Vale conferir se o plano da conta atende ao uso com anúncios; isso não muda nada nesta homologação.

**Custo:** nenhum, dentro desses limites.

### Criação (só depois da sua autorização)

1. **Branch.** Criar o branch `homologacao-fase7` a partir de `main`, pelo console do Neon (Branches → New branch) ou por mim via ferramenta do Neon. Anotar a URL de conexão do branch, que é diferente da de produção.
2. **Variável do preview.** Na Vercel, em Settings → Environment Variables, criar `DATABASE_URL` **apenas para Preview**, de preferência restrita à branch Git `melhorias/indexacao-seo`, com a URL do branch de homologação. Fazer o mesmo com `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` de teste, diferentes dos de produção.
3. **Conferir o escopo.** A `DATABASE_URL` de produção deve estar marcada **só para Production**.

   A integração Neon–Vercel também pode criar um branch por preview automaticamente ([guia do Neon](https://neon.com/docs/guides/vercel-native-integration-previews)). Se essa opção estiver ativa, ela substitui os passos 1 e 2. Nesse caso, confira o nome do branch criado.
4. **Migrações no branch.**
   ```
   DATABASE_URL=<url do branch> MIGRACOES_CONFIRM=aplicar-migracoes-aditivas MIGRACOES_TARGET=producao-autorizada bash scripts/deploy/aplicar-migracoes.sh
   ```
5. **Planos.** Fazer o dry-run dos 7 planos no branch e conferir 0 conflitos. Depois, aplicar os lotes no branch com backup, como no plano de implantação.
6. **Redeploy do preview.** Fazer um novo deploy para que ele leia a nova variável, e conferir as páginas.

### Exclusão

- **Neon:** Branches → `homologacao-fase7` → Delete. O branch `main` não é afetado; a API do Neon mostra que ele é protegido contra exclusão pela integração.
- **Vercel:**
  - remover a `DATABASE_URL` de Preview, ou apontá-la para outro branch descartável;
  - os deploys de preview podem ser apagados em Deployments.

### Garantias de isolamento

- O preview só enxerga o banco cuja URL estiver na variável de Preview. A conferência do passo 3 é obrigatória, e **nenhum preview pode ficar com a URL de produção**.
- As gravações no branch não chegam ao `main`: branches do Neon são cópias com escrita independente.
- Os previews têm `noindex, nofollow` por host (teste `seo:preview`).
- O mecanismo de correções exige `EDITORIAL_CORRECTIONS_TARGET=producao-autorizada` para qualquer banco remoto, inclusive o branch. As migrações exigem `MIGRACOES_TARGET=producao-autorizada`. Assim, nenhum comando grava por engano sem confirmação explícita.

## 6. Imagens e armazenamento `/media`

### Como funciona

1. O painel recebe JPEG, PNG ou WebP de até 3,5 MB.
2. Converte a imagem para WebP (qualidade 82, no máximo 1920 px) com `sharp`.
3. Grava os bytes na tabela `ArticleMedia` do próprio Postgres. O id é o sha256 do arquivo, então a mesma imagem não é gravada duas vezes.
4. A rota `/media/<id>` devolve a imagem.

Há também limites de proteção:
- 20 envios por minuto;
- cota total de 96 MiB no código.

### Uso atual (SELECT em produção, 22/12/2026)

| Item | Valor |
|---|---|
| Tamanho do banco | 9,3 MB (`pg_database_size`) |
| Tamanho lógico do branch | ~33 MB, segundo a API do Neon |
| Imagens em `/media` | 2, com 235 KB no total; a maior tem 217 KB |
| Tabela `ArticleMedia` | 328 KB |
| Capas que usam `/media` | 2 de 69 |
| Limite do branch no plano | 1 GB |

### Estimativa para 69 capas WebP

As duas imagens atuais têm em média 118 KB. Capas de 1200 a 1920 px em WebP costumam ter de 100 a 250 KB. Para 69 capas, a estimativa é de **7 a 17 MB**:
- 2 a 5% do limite de 1 GB do branch;
- dentro da cota de 96 MiB do código.

**Desempenho e cache:**
- O id muda quando a imagem muda, então o cache de um ano (`immutable`) é seguro no navegador.
- Com o `CDN-Cache-Control` acrescentado nesta fase, a CDN da Vercel também guarda a resposta. O banco só é lido na primeira requisição de cada região, o que reduz o tráfego de saída do Neon e o tempo de resposta.
- Se a CDN não guardar a resposta, cada visitante novo leria a imagem do banco. Com 69 capas de ~150 KB, isso consumiria transferência do Neon a cada acesso.

### Substituição progressiva

1. Trocar uma capa por vez pelo painel, **só** depois de confirmar a licença (`../fase5-2/imagens/inventario-imagens-5-2.md`: 5 candidatas com evidência, 59 pendentes).
2. Registrar crédito, licença e URL de origem nos campos do painel.
3. Conferir a página.
4. Para reverter, basta voltar a URL anterior: a imagem antiga continua acessível.

As imagens atuais em produção não foram modificadas, e nenhuma imagem de direito incerto foi adicionada.

## 7. Newsletter e AdSense

**MailerLite.** O botão "Newsletter" abre `https://preview.mailerlite.io/forms/2490045/192095157590426882/share` (`src/app/layout.tsx`). A CSP permite esse domínio e `assets.mailerlite.com`.

Não consegui abrir o endereço daqui: o host `preview.mailerlite.io` não é acessível nesta sessão (falha de DNS no proxy). Não há como confirmar, deste ambiente, se o formulário está ativo.

O subdomínio `preview.` sugere um link de pré-visualização do formulário. Não encontrei documentação do MailerLite que confirme se ele serve para inscrições reais.

**Teste manual sugerido**, sem mudar a conta:
1. Abrir o link num navegador anônimo.
2. Conferir se aparece o formulário com o campo de e-mail.
3. Inscrever um e-mail seu de teste.
4. Ver se a inscrição aparece no painel do MailerLite.

Se o link não for o de compartilhamento definitivo, o MailerLite fornece o link público do formulário nas opções de compartilhamento. Trocar o endereço no site é uma alteração de uma linha, que depende da sua decisão.

**AdSense.** O site continua **sem envio para avaliação**. O passo a passo da mensagem de consentimento do próprio AdSense (EEE, Reino Unido e Suíça) está em `../fase5-1-checklist-adsense.md`, seção 2. Ela não exige mudança de código. A aprovação é decisão exclusiva do Google e não há garantia.

## 8. Validação final (22/12/2026)

| Verificação | Resultado |
|---|---|
| TypeScript (`tsc --noEmit`) | OK |
| Build de produção (Node 22; também Node 24 e 26) | OK |
| Testes unitários | 83/83 (Node 22, 24 e 26) |
| Painel (`test:admin`) | 13/13 |
| Painel sobre esquema legado (`test:admin-legacy`) | 6/6 |
| Correções editoriais (`test:corrections`) | 9/9 |
| Datas (`test:dates`) | 6/6 |
| Migração e mecanismo (`test:migration`) | 5/5 |
| Script de migrações (`test:migration-script`) | 4/4 |
| Ensaio de implantação (`test:rehearsal`) | 12/12 |
| SEO: categorias, preview e editorial | 3/3, 2/2, 6/6 |
| Auditoria SEO (banco de exemplo) | 87 URLs, 1 erro proposital da fixture (resumo vazio) |
| Auditoria SEO (acervo revisado na réplica) | 356 URLs, **0 erros**, 67 avisos |
| Lighthouse e responsividade | Seção 1 |
| Planos: cobertura | Os 7 planos cobrem **exatamente os 69 slugs**, sem repetição (verificado também no ensaio) |
| Planos: estado de produção | O SELECT do hash de estado em produção deu 69 artigos com o mesmo resumo (md5 `ee64885f…`) dos `hashAntes` dos 7 planos. Nenhum artigo mudou desde a leitura: os planos seguem aplicáveis |
| Dependências (`npm audit`) | ver `fase6-resultados.md`, seção atualizada |

## 9. Checklist definitivo de implantação

### Grupo 1 — Pronto para implantação técnica (só falta sua autorização para produção)

- [ ] Código da branch: acessibilidade, cabeçalho, notas de correção, painel, SEO técnico e cache de `/media`. Todos os testes verdes.
- [ ] Script de migrações testado (`scripts/deploy/aplicar-migracoes.sh`).
- [ ] Mecanismo de correções com dry-run, backup, reversão e auditoria.
- [ ] Previews protegidos por `noindex`.

### Grupo 2 — Depende de aprovação editorial

- [ ] Aprovar os 7 lotes da Fase 5.2 (69 artigos), incluindo o artigo 69 atualizado.
- [ ] Decidir as 41 pendências listadas no consolidado (dados que dependem de confirmação futura).
- [ ] Opcional: aprovar o ajuste de opacidade dos textos do rodapé e do destaque (contraste AA completo).

### Grupo 3 — Depende da verificação de imagens

- [ ] Confirmar a licença das 5 candidatas e conferir as 59 capas pendentes (inventário 5.2).
- [ ] Trocar as capas pelo painel, uma a uma, com crédito e licença registrados.

### Grupo 4 — Depende de autorização para mudanças em produção

- [ ] Fixar `"engines": { "node": "24.x" }`, ou outra versão que você escolher.
- [ ] Conferir na Vercel que a `DATABASE_URL` de produção está marcada só para Production.
- [ ] Criar o ambiente de homologação (seção 5).
- [ ] Fazer o backup (snapshot do Neon e `pg_dump`).
- [ ] Rodar as migrações em produção com o script.
- [ ] Fazer o merge da PR #4 e o deploy.
- [ ] Aplicar os lotes (piloto primeiro).
- [ ] Ativar a mensagem de consentimento do AdSense, se decidir.
- [ ] Testar o link do MailerLite e, se for o caso, trocá-lo.
- [ ] Enviar ao AdSense (só com sua autorização).
