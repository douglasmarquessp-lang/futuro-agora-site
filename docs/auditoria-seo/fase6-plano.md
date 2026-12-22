# Fase 6 — Plano (sem implantação)

> Documento de planejamento. **Nada aqui foi executado em produção.** Cada etapa com efeito em produção depende de autorização expressa do responsável, Douglas Marques.

## 0. Pré-requisitos e ordem segura de implantação

| Ordem | Etapa | Responsável | Como verificar | Como reverter |
|---|---|---|---|---|
| 1 | Autorização expressa por escrito para implantar | Douglas Marques | mensagem registrada | — |
| 2 | Snapshot manual do Neon (branch de produção) e cópia lógica com `pg_dump` guardada fora do Neon | operador | snapshot listado; arquivo `pg_dump` restaurado em banco descartável | restaurar o snapshot |
| 3 | Ensaio completo em um branch do Neon criado a partir do snapshot: migrações, deploy de preview apontando para o branch, testes e1–e5 abaixo | operador | testes verdes no branch | descartar o branch |
| 4 | Scripts SQL aditivos de `prisma/sql` em produção, nesta ordem: `20261222_article_date_audit`, `20261223_article_editorial_review`, `20261224_article_correction_audit`, `20261225_article_correction_note` (nunca `prisma db push`) | operador | tabelas criadas; `npm run test:admin-legacy` deixa de ser o cenário de produção; consultas de leitura inalteradas | as migrações só criam tabelas e índices: reverter = `DROP` das tabelas novas, após confirmar que estão vazias, ou restaurar o snapshot |
| 5 | Merge da PR #4 na `main` e deploy na Vercel | Douglas Marques | build verde; verificação pós-deploy (seção 9) | "Promote" do deploy anterior na Vercel (instantâneo) |
| 6 | Aplicação dos lotes editoriais, um por vez, com `--report`, backup e `--apply --plan-hash` | operador, com aprovação por lote | relatório sem conflitos; auditoria gravada; página revisada no ar | `--rollback` com o backup do lote |

Os testes e1–e5 do ensaio são:

- e1: `npm run test:admin`;
- e2: os testes de datas e de correções;
- e3: os testes de SEO;
- e4: o dry-run de cada lote (`--report`);
- e5: a aplicação e a reversão de um lote no branch de ensaio.

Regras durante toda a fase:

- nenhuma data inventada (as 65 desconhecidas continuam desconhecidas, e a data provável do BMW M4 não é gravada);
- nenhum slug alterado;
- nenhum artigo despublicado sem autorização;
- AdSense não submetido até autorização.

## 1. Desempenho: Lighthouse e Core Web Vitals

- Medir, em produção e no preview, a home, uma categoria, um artigo com capa e as páginas institucionais. Rodar o Lighthouse em mobile (emulação Moto G Power, 4G lento) e desktop, 3 execuções, e registrar a mediana.
- Metas: LCP < 2,5 s, INP < 200 ms, CLS < 0,1 (dados de campo do CrUX ou do Search Console quando houver volume) e Lighthouse ≥ 90 em desempenho, acessibilidade, boas práticas e SEO.
- Verificar o impacto do script do AdSense no LCP e no INP: carregamento `afterInteractive` e reserva de espaço dos blocos para evitar CLS.

## 2. Otimização de imagens

- Servir as capas pela otimização do Next.js com `sizes` corretos, AVIF/WebP e largura de origem de 1200 px ou mais. Nunca ampliar artificialmente.
- Eliminar a dependência do Postimages: as imagens aprovadas passam a ser hospedadas pelo próprio site (rota `/media`) ou servidas da origem com licença registrada no painel (autor, licença, URL de origem, crédito).
- Executar o inventário de capas (`fase5-1-consolidado/inventario-imagens-capas.md`) com verificação manual de cada licença. As 25 capas marcadas "Substituição recomendada" vêm primeiro.
- Converter capas em GIF para imagem estática e garantir `og:image` de 1200×630 px ou mais.

## 3. Acessibilidade

- Revisão automática (axe pelo Playwright) e manual: contraste, foco visível, navegação por teclado no menu e no painel, `alt` descritivo das capas e hierarquia de títulos (um `h1` por página, `h2` nas seções).
- Checar os rótulos dos formulários de newsletter e de contato e as mensagens de erro.

## 4. Segurança e dependências

- `npm audit` e atualização de dependências com correções de segurança, no branch e com testes completos.
- Conferir os cabeçalhos: CSP compatível com AdSense, HSTS, X-Content-Type-Options, Referrer-Policy e Permissions-Policy.
- Revisar os segredos na Vercel e no Neon: nenhuma credencial no repositório; rotação das credenciais usadas durante a auditoria, se houver.
- Manter a cota de login, a sessão assinada e a confirmação no servidor (já testadas).

## 5. Páginas institucionais

- Conferir "Sobre", "Contato", "Política editorial", "Política de correções", "Privacidade", "Cookies" e "Publicidade" no ar após o deploy.
- Responsável legal e editorial: Douglas Marques, pessoa física, sem qualificações não comprovadas, sem CPF e sem endereço residencial.
- Sem página específica sobre IA e sem declaração genérica de uso de IA. Imagens sintéticas são identificadas individualmente como "Imagem ilustrativa gerada por IA".
- Canal de contato funcionando, com prazo de resposta para correções.

## 6. AdSense (sem submissão)

- Ainda **não submeter** o site.
- Antes de pedir autorização para submeter:
  - aplicar os lotes editoriais, ou ao menos os metadados;
  - resolver as capas sem licença;
  - confirmar que `ads.txt` está correto;
  - conferir que não há anúncios nas páginas institucionais e que o aviso de cookies atende às exigências para o Brasil e o Espaço Econômico Europeu.
- Usar o checklist `fase5-1-checklist-adsense.md` como roteiro.

## 7. Google News e Discover

- Google News: as fontes são incluídas automaticamente pelo Google (não há inscrição obrigatória). Manter as páginas de transparência, a autoria visível, as datas corretas e as notas de correção públicas, sem rótulos ou selos que sugiram parceria com o Google.
- Discover: capas de 1200 px ou mais com `max-image-preview:large`, títulos sem sensacionalismo (já revisados nas propostas) e conteúdo com valor próprio. Ver o risco 1 dos riscos remanescentes.

## 8. Sitemap, sitemap de notícias e RSS

- Validar `sitemap.xml` e o sitemap de notícias: o sitemap de notícias só traz artigos com data de publicação comprovada nos últimos 2 dias, nunca datas inventadas, e o `lastmod` só muda com alteração real (a aplicação de um lote é alteração real e atualiza o `editedAt`).
- RSS: `pubDate` apenas com data comprovada (comportamento já testado).
- Após a aplicação de cada lote, conferir que as URLs revisadas aparecem com `lastmod` atualizado.

## 9. Canonical, robots e noindex

Após o deploy:

- canonical absoluto no domínio oficial;
- 308 de `www` e `http` para a forma canônica;
- `robots.txt` liberando o site e bloqueando o painel;
- previews e hosts não oficiais com `X-Robots-Tag: noindex, nofollow`;
- 404 real para slugs inexistentes;
- paginação estrita.

Rodar `npm run seo:audit -- --origin https://www.futuroagora.tech` (somente leitura) e comparar com a linha de base.

## 10. Dados estruturados

- Validar NewsArticle, Organization, Person e BreadcrumbList no Teste de Resultados Ricos e no Validador do Schema.org em 5 URLs de amostra.
- `datePublished` só com data comprovada; `dateModified` com o `editedAt`.
- Correções públicas refletidas no JSON-LD (já implementado); autor ligado à página do responsável.

## 11. Estratégia para o Search Console

- Confirmar a propriedade de domínio. Enviar `sitemap.xml` e o sitemap de notícias.
- Depois de cada lote aplicado:
  - solicitar indexação das URLs revisadas, dentro da cota diária;
  - acompanhar Cobertura, Experiência na página e Discover por 2 a 4 semanas.
- Monitorar as páginas cujo texto foi reduzido (risco 1) e comparar impressões e cliques antes e depois.

## 12. Backup e ensaio de recuperação

- Antes de cada etapa: snapshot do Neon e `pg_dump`.
- Ensaio: restaurar o `pg_dump` em banco descartável, subir o build local contra ele e rodar os testes. Registrar o tempo total de recuperação.
- Para os lotes editoriais, o backup selado do mecanismo é verificado antes da gravação, e a reversão é testada no branch de ensaio.

## 13. Implantação gradual e reversão

1. Deploy de preview, com noindex automático, apontando para o branch de ensaio do Neon.
2. Deploy em produção sem alterar conteúdo: apenas código e migrações. Observar por 48 h os erros na Vercel, as respostas 5xx e o Search Console.
3. Lote editorial piloto, o lote 01, já decidido em parte. Observar por 1 a 2 semanas.
4. Lotes seguintes, um por vez, com aprovação individual.

Reversão:

- código: promover o deploy anterior na Vercel;
- conteúdo: `--rollback` do lote, que preserva edições posteriores e envia conflitos para revisão manual;
- banco: snapshot.

Critérios de parada: aumento de erros 5xx; queda acentuada de cliques ou impressões nas URLs alteradas; qualquer falha nas verificações pós-deploy.
