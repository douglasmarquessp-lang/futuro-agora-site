# Transferência futura do domínio da Vercel para a Netlify e rollback (NÃO executado)

> Nada deste documento foi executado. Cada etapa depende da sua autorização expressa (Fase 7.3 ou equivalente).
> Durante a Fase 7.2 não foram alterados: o domínio `futuroagora.tech`, o DNS na Hostinger, o projeto da Vercel, o banco de produção, o FuturoAgora.com.br, o AdSense e o MailerLite.

## Princípios

- **Um único banco.** A Vercel e a Netlify usam a mesma `DATABASE_URL` de produção durante a troca. Os visitantes veem o mesmo conteúdo, venham de onde vierem.
- **A Vercel continua pronta.** O projeto `futuro-agora-site` na Vercel não é apagado nem pausado até o fim do período de observação. Voltar é só reapontar o DNS.
- **O código já serve às duas plataformas.** `netlify.toml` e `netlify/` são ignorados pela Vercel, e o comportamento na Vercel é o mesmo de antes.
- **Projeto novo para a produção.** A produção na Netlify fica num projeto **novo**, por exemplo `futuroagora-tech`, separado do projeto de homologação. Esse projeto é ligado ao GitHub (branch `main`) e não leva `FUTURO_AGORA_HOMOLOGACAO`.

## Etapa A — Preparação (sem efeito para os visitantes)

1. **Fazer o merge da PR #4 e as migrações.** Seguem o procedimento da Fase 7.1, no arquivo `fase7-1/procedimento-implantacao.md`, com a Vercel ainda servindo o site. Inclui o backup por branch do Neon e por `pg_dump`.
2. **Criar o projeto de produção na Netlify:** Add new project → Import from Git → GitHub → `douglasmarquessp-lang/futuro-agora-site`.
   - Production branch: `main`.
   - Build command e Publish: vêm do `netlify.toml` (`npm run build`, `.next`).
   - Deploy Previews: **desligados**, ou com visibilidade privada.
   - Branch deploys: **nenhum**.
3. **Cadastrar as variáveis** (Project configuration → Environment variables), como secretas, no contexto **Production**:

   | Variável | Valor |
   |---|---|
   | `DATABASE_URL` | a mesma da Vercel. Na Vercel: Settings → Environment Variables → Production → `DATABASE_URL` → Reveal. Copie direto de um painel para o outro, sem salvar em arquivo |
   | `ADMIN_PASSWORD` | a mesma da Vercel |
   | `ADMIN_SESSION_SECRET` | a mesma da Vercel |
   | `HOMOLOGACAO_ACESSO` | um login temporário (`usuario:senha`) para testar o endereço `*.netlify.app` antes da troca |

   **Não** criar `FUTURO_AGORA_HOMOLOGACAO`.
4. **Domínio no projeto de produção** (Domain management → Add a domain):
   - adicionar `www.futuroagora.tech` como **primário** e `futuroagora.tech`;
   - **não** usar a opção de transferir o DNS para a Netlify ("Netlify DNS"); o DNS continua na Hostinger;
   - a Netlify vai mostrar "Awaiting External DNS". Isso é esperado.
5. **Novo deploy (Deploys → Trigger deploy → Clear cache and deploy).** Agora a variável `URL` do build é o domínio oficial. Com isso:
   - o modo homologação fica **desligado**: anúncios, newsletter e páginas indexáveis no domínio oficial;
   - o endereço `*.netlify.app` continua exigindo login e com `noindex`, por causa da Edge Function, o que evita conteúdo duplicado.
6. **Testar pelo endereço `https://futuroagora-tech.netlify.app`**, com o login temporário:
   - home, artigos, categorias, pesquisa, painel (login), RSS e sitemap;
   - o sitemap e os canônicos devem apontar para `https://www.futuroagora.tech`.

   Esse endereço ainda tem `noindex`, como esperado.
7. **Hostinger: baixar o TTL** dos registros `@` e `www` para 300 segundos, com **24 horas de antecedência**. Anotar os valores atuais dos dois registros num lugar seguro, pois são o caminho de volta.

## Etapa B — Troca do DNS (janela de baixo tráfego)

1. **Hostinger → DNS do `futuroagora.tech`:**
   - `www`: CNAME para `futuroagora-tech.netlify.app` (o nome do projeto de produção);
   - `@` (raiz): registro A para o balanceador da Netlify. Use o IP que o painel da Netlify mostrar em Domain management; a documentação atual cita `75.2.60.5`, mas o painel é a fonte certa;
   - não mexer em MX, TXT (verificações do Google e do AdSense) nem em outros registros.
2. **HTTPS.** A Netlify emite o certificado Let's Encrypt automaticamente quando o DNS propaga (Domain management → HTTPS → Verify DNS configuration). Enquanto ele não é emitido, quem ainda resolve para a Vercel continua atendido pela Vercel.
3. **Conferir:**
   ```
   curl -sI https://www.futuroagora.tech/ | grep -iE '^server|x-robots'
   ```
   O esperado é `server: Netlify`, sem `X-Robots-Tag: noindex`. Conferir também `curl -s https://www.futuroagora.tech/ads.txt` e `https://www.futuroagora.tech/robots.txt`.
4. **Retirar o login temporário.** Apagar `HOMOLOGACAO_ACESSO` do projeto de produção e fazer um novo deploy. Sem ela, o `*.netlify.app` responde 503, que é a falha fechada, e o domínio oficial não é afetado.

## Etapa C — Observação (7 a 14 dias)

- **Search Console:** a propriedade é do domínio e não muda.
  - Cobertura: não devem aparecer "Excluída pela tag noindex" nem erros 5xx.
  - Métricas Web principais.
  - Reenviar os dois sitemaps.
- **AdSense e MailerLite:** sem alteração. O domínio e o `ads.txt` são os mesmos.
- **Créditos da Netlify:** acompanhar Billing → Usage todos os dias na primeira semana. Ver o relatório de compatibilidade, seção 6.
- **Só depois da observação:** remover o domínio do projeto na Vercel. O projeto em si pode ficar parado, sem custo, como reserva.

## Rollback

| Situação | Ação | Tempo |
|---|---|---|
| Problema no site na Netlify **antes** da troca do DNS | Nada a fazer para os visitantes, que continuam na Vercel. Corrigir e fazer um novo deploy | — |
| Problema **depois** da troca do DNS | Hostinger: voltar os registros `@` e `www` aos valores anotados na etapa A.7. A Vercel não foi desligada e segue com o domínio e o certificado | 5 a 30 min, com TTL de 300 s |
| Deploy ruim na Netlify | Corrigir com um novo deploy: reverter o commit na `main` e deixar a Netlify publicar de novo. Quando a Netlify oferecer, também dá para publicar o deploy anterior manualmente pelo painel | minutos |
| Erro de dados | Procedimento de recuperação do banco da Fase 7.1, seção 6. Não depende da hospedagem | — |
| Desistir da Netlify | Manter o DNS na Vercel. Apagar o projeto de produção da Netlify. `netlify.toml` e `netlify/` podem ficar no repositório, porque a Vercel os ignora | — |

## Projeto de homologação depois da migração

- Excluir o projeto `futuroagora-tech-homologacao`: Project configuration → General → Delete project.
- Excluir o branch `homologacao-fase7` do Neon.
- Trocar as credenciais da homologação, ou simplesmente descartá-las junto com o projeto.
