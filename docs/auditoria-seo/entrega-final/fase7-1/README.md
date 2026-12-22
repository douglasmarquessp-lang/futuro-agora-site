# Fase 7.1 — Homologação real em ambiente isolado (22/12/2026)

> **Produção intacta.** No branch `main` do Neon só houve SELECT. O resumo de estado dos 69 artigos ainda é `ee64885f…`, idêntico ao lido antes da fase e aos `hashAntes` dos sete planos. Não há tabelas novas nem artigos de teste, e nenhuma configuração de Production foi alterada. Não houve merge nem deploy.

## 1. Ajustes finais (autorizados)

| Ajuste | O que mudou |
|---|---|
| Node | `package.json` passou a ter `"engines": { "node": "24.x" }`, igual ao painel da Vercel. Build e todos os testes rodaram no Node 24.24.0 |
| Contraste do rodapé e das informações secundárias | Os textos claros sobre a tinta subiram de 20–38% para 50% de opacidade, com contraste de 4,9:1. Isso vale para: descrição e títulos das colunas do rodapé, linha de direitos, selos, data/tempo de leitura do destaque, visualizações em "Em alta" e placeholder da newsletter. O selo de tempo de leitura passou a `#636379` (4,6:1). O botão do WhatsApp em /contato passou a `#008659` (4,6:1 com texto branco) |
| Espaçamento das fontes | Os itens da lista de fontes do artigo ficaram com 8 px entre si, e os links ganharam 4 px acima e abaixo. Os alvos de toque têm de 25 a 47 px |
| Elementos decorativos | Os números grandes "01, 02…" da home passaram a ser desenhados pelo CSS (`content: attr(data-num)`), com `aria-hidden`: o visual é idêntico e eles ficam fora da leitura e da medição de contraste |
| Títulos e formulários | Os níveis de título foram corrigidos em /pesquisa, /noticias, /contato e /anuncie-aqui (mesmo estilo, só a tag). Os campos do formulário de /contato ganharam rótulos associados (`for`/`id`). Na caixa do autor, os links ficam inteiros no celular: antes "TWITTER / X" quebrava no meio da palavra; isso já acontecia na `main` |

## 2. Modo homologação no código

`src/lib/homologacao.ts` liga o modo quando `VERCEL_ENV=preview`, o caso dos deploys de Preview, ou `FUTURO_AGORA_HOMOLOGACAO=1`, nos testes locais. Em produção (`VERCEL_ENV=production`) nada muda, e o teste unitário cobre os três casos.

No modo homologação:
- uma faixa avisa "Ambiente de homologação: não indexado, sem anúncios e sem inscrições reais na newsletter";
- todas as páginas recebem `robots: noindex, nofollow`, além do `X-Robots-Tag` por host;
- **o script do AdSense não é carregado**, para não gerar impressões nem cliques reais;
- **a newsletter não envia nada ao MailerLite**: o formulário da home fica sem `action` e desabilitado, e o botão "Newsletter" não abre o MailerLite.

O formulário de /contato só abre o programa de e-mail de quem o usa (`mailto:`) e não envia nada sozinho. O WhatsApp é um link comum.

## 3. Recursos criados

| Recurso | Identificação | Observação |
|---|---|---|
| Branch Neon | `homologacao-fase7` (`br-autumn-dawn-acum8a66`), filho de `main`, criado em 22/12 às 08:28 UTC | Cópia completa e isolada dos dados (cópia sob demanda; só o que muda ocupa espaço) |
| Compute do branch | `ep-silent-salad-ac1t7pzh`, 0,25 CU, suspensão automática do plano gratuito | Diferente do de produção (`ep-lively-voice-ac29t8q2`) |
| Papel exclusivo | `homologacao_app`, só no branch de homologação: leitura e escrita nas tabelas, criação no esquema `public` | A senha **não** foi exposta. Ela não vale em produção, porque papéis criados num branch não existem no pai |
| Ambiente da sessão do Claude | "futuro-agora-site" (pessoal), com acesso de rede **apenas** ao host do branch de homologação | O host de produção continua bloqueado para a sessão |

**Confirmação da identidade antes de gravar.** Endpoint `ep-silent-salad-ac1t7pzh` e timeline `fd72afee…`, contra `ep-lively-voice-ac29t8q2` e timeline `4ae2aafe…` em produção (mesmo tenant do projeto). Os relatórios do mecanismo também registram a timeline de homologação.

## 4. Custos e consumo

- **Plano:** Neon `free_v3`, sem cobrança. Branches: 2 de 10. Limite lógico: 1 GB por branch. O branch de homologação ocupa cerca de 33 MB lógicos, mas o que conta no armazenamento é só a diferença para o pai, que é mínima.
- **Computação** (cota gratuita de 100 CU-h por projeto e por mês):
  - produção usou cerca de 28,8 CU-h em dezembro até agora;
  - a homologação usou cerca de 0,05 CU-h (10 minutos ativos).
  - Estimativa até o fim da homologação: menos de 2 CU-h.
  - **Atenção:** a cota é do projeto inteiro. Se ela se esgotasse, o Neon suspenderia as computações, inclusive a de produção. Por isso a homologação deve ser excluída quando terminar.
- **Vercel:** os previews já são gerados a cada push no plano atual. Nada foi contratado.

## 5. Migrações e testes no banco real de homologação

Todos os comandos rodaram contra o branch de homologação, pelo papel `homologacao_app`, através de uma ponte local. A ponte leva o protocolo do Postgres pelo WebSocket do Neon e aceita somente o host de homologação.

| Etapa | Resultado |
|---|---|
| `scripts/deploy/aplicar-migracoes.sh` | As 4 migrações aplicadas, cada uma na sua transação; uma segunda execução pulou as 4 |
| Tabelas, índices e gatilhos | `ArticleDateAudit` (3 índices, 2 gatilhos), `ArticleEditorialReview` (1), `ArticleCorrectionAudit` (3 índices, 2 gatilhos), `ArticleCorrectionNote` (2) |
| Dry-run dos 7 lotes (planos reais, sem ajuste) | 69 a aplicar e **0 conflitos**. Hashes dos relatórios em `dry-run-homologacao.json` |
| Lote piloto 01 | 10 artigos aplicados com backup selado: 10 notas públicas e 10 registros de auditoria |
| Reversão com artigo editado depois | Interrompida sem alterar nada; `bmw-m4-alto-desempenho` foi encaminhado para revisão manual |
| Reversão | Os 10 artigos voltaram exatamente ao texto de produção (md5 idêntico ao de produção), e as notas foram removidas |
| Reaplicação do piloto | O mesmo conteúdo foi reaplicado, com hashes recalculados depois da reversão, para você conferir fontes e notas no preview |
| Painel (`tests/homologacao-painel.e2e.mjs`) | Confere a identidade do banco. Depois testa: modo homologação; 13 páginas com o acervo real; login; upload de imagem de teste (WebP, `/media`, `CDN-Cache-Control`); rascunho invisível; edição; publicação; nota de correção. No fim, remove o artigo e a imagem de teste |
| Produção depois de tudo | 69 artigos, 2 imagens, nenhuma tabela nova e nenhum artigo de teste. Resumo de estado `ee64885f…` sem mudança |

O banco de homologação ficou com: o piloto aplicado; as 4 tabelas novas; nenhum artigo ou imagem de teste; contadores de login zerados.

## 6. Validação (com as limitações reais)

**Limitações deste ambiente:**
- `*.vercel.app` não é acessível daqui, então não consegui abrir o preview publicado;
- os testes de página rodaram na mesma build, em modo homologação e com o banco de homologação, servida localmente;
- imagens externas (Unsplash, ESA, ESO, NASA, postimg) são bloqueadas pela rede;
- `/media` vem do Neon pela ponte, o que deixa o LCP do celular pior que o real.

**Lighthouse** (mediana de 3 execuções, `lighthouse-homologacao.json`):

| Página | Celular (desempenho / acessibilidade / práticas) | Computador |
|---|---|---|
| Início | 83 / 100 / 96 | 99 / 100 / 96 |
| Categoria IA | 95 / 100 / 96 | 100 / 100 / 96 |
| Artigo do piloto (com fontes e nota) | 92 / 100 / 96 | 100 / 100 / 96 |
| Artigo 69 (texto atual de produção) | 88 / 100 / 96 | 99 / 100 / 96 |
| Pesquisa | 95 / 100 / 96 | 100 / 100 / 96 |
| Sobre nós | 92 / 100 / 100 | 100 / 100 / 100 |
| Contato | 94 / 100 / 100 | 100 / 100 / 100 |

- **SEO de 66 a 69:** o único item reprovado é `is-crawlable`, porque o `noindex` está ativo. É a confirmação de que a proteção contra indexação funciona.
- **Desempenho de 83 na home no celular:** a capa do destaque vem de `/media`, ou seja, do Neon pela ponte.
- **Acessibilidade:** 100 em todas as **17 páginas** verificadas. Entram as institucionais (políticas, termos, LGPD, anuncie, contato), /noticias e /admin.
- **Responsividade:** 15 páginas em 320, 360, 390, 768 e 1280 px. Não há rolagem horizontal, cada página tem um único `h1`, não há salto de título e o botão Newsletter fica visível.

**Capturas** em `capturas/`:
- home no celular e no computador;
- categoria;
- artigo do piloto;
- fontes e notas;
- pesquisa.

## 7. Preview na Vercel — passos manuais (não tenho acesso à Vercel)

O preview da branch já é gerado automaticamente a cada push. Hoje ele **não tem `DATABASE_URL`**, porque a sua só vale para Production e a de Preview é exclusiva de `melhorias/cms-seo-profissional`. Por isso ele não consegue abrir banco nenhum. Para ligá-lo à homologação:

1. **Copiar a conexão de homologação.** No console do Neon: projeto → **Branches** → `homologacao-fase7` → **Connect**. Escolha o papel **`homologacao_app`** e o banco `neondb`. Copie a string **sem pooler**, com `sslmode=require`. **Não use `neondb_owner`**: o branch herdou a senha desse papel da produção.
2. **Vercel → projeto `futuro-agora-site` → Settings → Environment Variables → Add.** Para cada variável abaixo, marque **somente Preview** e, em "Git branch", digite **`melhorias/indexacao-seo`**:

   | Nome | Valor |
   |---|---|
   | `DATABASE_URL` | a string do passo 1 |
   | `ADMIN_PASSWORD` | uma senha nova, só da homologação (gerenciador de senhas) |
   | `ADMIN_SESSION_SECRET` | um segredo novo de 32 bytes ou mais, por exemplo a saída de `openssl rand -base64 48` |
   | `FUTURO_AGORA_HOMOLOGACAO` | `1` (redundante com `VERCEL_ENV=preview`, mas deixa o modo explícito) |
3. **Variáveis herdadas da integração Neon** (`POSTGRES_URL`, `PGHOST`, `PGPASSWORD`, `DATABASE_URL_UNPOOLED` etc., marcadas para Preview):
   - o código e o build só leem `DATABASE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `NODE_ENV`, `VERCEL`, `VERCEL_ENV` e `FUTURO_AGORA_HOMOLOGACAO`;
   - o Prisma usa só `DATABASE_URL`.
   - Para que nenhuma credencial de produção fique sequer disponível no preview, crie para cada uma delas uma variável **com o mesmo nome, só Preview, branch `melhorias/indexacao-seo`**, com o valor `desativada-na-homologacao`. O valor específico da branch tem precedência sobre o valor geral de Preview.
   - Não altere as variáveis de Production nem as da branch `melhorias/cms-seo-profissional`.
4. **Proteção de acesso.** Settings → **Deployment Protection** → **Vercel Authentication**: ativada, escopo **Standard Protection** (protege previews e URLs de deploy; o domínio de produção continua público). Está incluída no plano Hobby ([documentação](https://vercel.com/docs/plans/hobby)). O `noindex` é só uma camada extra contra indexação, não autenticação. O painel `/admin` também exige a senha de homologação.
5. **Novo deploy.** Deployments → último deploy da branch `melhorias/indexacao-seo` → **Redeploy**, sem cache de build. Isso é necessário para ler as variáveis novas.
6. **Conferência:**
   - abrir o preview, que deve pedir login na Vercel;
   - ver a faixa amarela de homologação;
   - abrir `/admin` com a senha de homologação;
   - abrir `/artigo/bmw-m4-alto-desempenho`, que deve mostrar a nota de correção e as fontes;
   - o botão Newsletter não deve abrir o MailerLite;
   - não deve haver anúncios.

**URL.** O deploy do último commit enviado (`7066f9a`) está em `https://futuro-agora-site-cc19oeayq-fa15.vercel.app`, segundo o status que a Vercel registrou no GitHub. Cada push gera uma URL nova. A URL fixa da branch aparece no painel da Vercel, em Deployments → branch `melhorias/indexacao-seo` → "Domains". O endereço do deploy deste commit está no relatório da entrega.

## 8. Hospedagem e monetização

- **Regra da Vercel:** as [diretrizes de uso justo](https://vercel.com/docs/limits/fair-use-guidelines) dizem que o plano **Hobby é restrito a uso pessoal e não comercial** e que todo uso comercial exige Pro ou Enterprise. Em [respostas da comunidade da Vercel](https://community.vercel.com/t/fair-use-of-the-hobby-plan/2725), o uso comercial aparece definido como qualquer deploy usado para ganho financeiro de alguém envolvido. A documentação não cita anúncios expressamente. Ainda assim, **um site com AdSense tende a ser enquadrado como comercial**. Antes de ativar anúncios, confirme com o suporte da Vercel.
- **Alternativas com custo mínimo:**

| Opção | Custo | Observações |
|---|---|---|
| Vercel Pro | US$ 20/mês por membro | Sem migração e com o mesmo fluxo de hoje. É o caminho mais simples se a receita de anúncios justificar |
| Netlify Free | US$ 0 | O [anúncio do plano Free](https://www.netlify.com/blog/introducing-netlify-free-plan) permite projetos comerciais. Há [300 créditos por mês](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/): o site pausa até o próximo ciclo se eles acabarem. Next.js 16 com Prisma e `sharp` exigiria um teste de compatibilidade e de consumo |
| Cloudflare Workers Free (OpenNext) | US$ 0 | [100 mil requisições por dia e 10 ms de CPU por requisição](https://developers.cloudflare.com/workers/platform/limits). Prisma e `sharp` precisariam de adaptação, e o limite de CPU é apertado para renderização no servidor. Exigiria a maior adaptação |
| Manter Hobby sem anúncios | US$ 0 | Possível enquanto o site não for monetizado |

- **Recomendação:** manter o Hobby enquanto não houver anúncios. Antes de enviar ao AdSense, decidir entre o Vercel Pro (sem esforço técnico) e um teste no Netlify Free numa branch separada (custo zero, com risco de pausa por limite).
- O banco (Neon free) é independente dessa escolha.
- Nada foi contratado nem alterado, e o AdSense continua sem envio.

## 9. Preservação de outros projetos

O FuturoAgora.com.br não foi tocado. Nenhum comando, configuração ou documento desta fase o envolve.
