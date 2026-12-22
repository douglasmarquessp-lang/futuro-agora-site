# Fase 7.4: pendências finais e validação da homologação (22/12/2026)

> Nada foi alterado em produção.
>
> Ficaram intocados:
> - a `main` (último commit: merge do PR #3, em 16/12);
> - o PR #4, que segue em rascunho e sem merge;
> - DNS, Hostinger e Vercel;
> - o Neon de produção (só leitura: 69 artigos, 2 mídias, última alteração em 19/12/2026 14:36);
> - o FuturoAgora.com.br, o AdSense e o MailerLite.

## 1. Código desta fase (commits `5ffcb2f` e seguinte)

| Item | O que mudou |
|---|---|
| Contador de visualizações (`/api/visualizacao`) | Mesma matéria conta uma vez por visitante a cada 30 min, com marca na aba (sessionStorage, sem cookie) e no servidor. Robôs declarados não contam. Limite de 30 chamadas por visitante a cada 10 min (429). Recusa outra origem, pedido entre sites, tipo diferente de JSON e corpo acima de 256 bytes. Repetições e robôs **não tocam no banco**. O visitante é um hash com sal aleatório, só em memória, nunca gravado nem registrado |
| Revalidação editorial (`/api/revalidar`) | Invalida artigos, home, categorias, notícias, sitemaps e RSS. Exige HMAC com `REVALIDACAO_SEGREDO`, válido por 5 min e de uso único. Desligada (404) sem o segredo |
| Script de correções | Depois de aplicar ou reverter um lote, chama a revalidação. `--revalidar` repete a chamada. Se a revalidação falhar, o banco já está gravado e o script sai com código 3, de forma visível |
| Resposta 401 da Edge Function | Ganhou `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e CSP `default-src 'none'`. **Está no código, mas não foi publicada**, porque esta fase autorizou um único deploy, feito antes da mudança |

## 2. Credenciais e variáveis (valores não revelados)

| Variável | Secreta | Contexto | Escopos | Situação |
|---|---|---|---|---|
| `DATABASE_URL` | sim | Production | Builds, Functions, Runtime | trocada por você; aponta para `homologacao-fase7` |
| `ADMIN_PASSWORD` | sim | Production | idem | trocada por você |
| `ADMIN_SESSION_SECRET` | sim | Production | idem | trocada por você |
| `HOMOLOGACAO_ACESSO` | sim | Production | idem | trocada por você às 15:22 |
| `REVALIDACAO_SEGREDO` | sim | Production | idem | criada por você |
| `FUTURO_AGORA_HOMOLOGACAO` | não | todos | todos | `1` |

**Ocorrido:** `FUTURO_AGORA_HOMOLOGACAO` chegou a guardar, por engano, um valor no formato `usuario:senha`, sem marcação de segredo. Ao ler as variáveis, a ferramenta exibiu esse valor na conversa.

**Correção:** a variável voltou a `1`, e `HOMOLOGACAO_ACESSO` recebeu uma credencial nova. Esse login exposto não deve ser reutilizado.

A senha do papel `homologacao_app` no Neon (renovada na 7.3) continua valendo. O arquivo local com valores gerados não foi usado e foi apagado antes do deploy.

## 3. Deploy

- **Um único deploy:** `6b2a966c0b41de6a77a454dd`, commit `5ffcb2f`, contexto production, 15 créditos.
- **Resultado:** build sem erros, 1 função e 1 Edge Function.
- **Verificação de segredos da Netlify:** 446 arquivos, nenhuma ocorrência.

## 4. Testes executados por mim (sem credenciais)

| Teste | Resultado |
|---|---|
| Isolamento do banco, antes de qualquer escrita | Homologação: `ep-silent-salad-ac1t7pzh`, papel `homologacao_app`, 69 artigos, 0 artigos de teste, 0 sessões. Produção: `ep-lively-voice-ac29t8q2`, sem alteração desde 19/12; o papel de homologação nem existe no branch de produção |
| Proteção de acesso, 19 rotas (home, categorias, paginação, pesquisa, artigo, sitemaps, RSS, robots, ads.txt, institucionais, painel, mídia, as duas APIs e arquivos estáticos) | **19/19 com 401**, `X-Robots-Tag: noindex`, pedido de login Basic, `no-store` e corpo de 30 bytes sem conteúdo do site, sem anúncio e sem MailerLite |
| Credencial errada, malformada ou Bearer | 3/3 com 401 |
| Cabeçalhos da resposta 401 | HSTS presente; os demais adicionados no código (seção 1), a publicar no próximo deploy |
| Projeto privado | Restaurado e conferido: sem login da Netlify, aparece a página "Login Redirect" da Netlify, antes do site |
| Regressão local | Unitários 92/92, painel 13/13, as demais 9 suítes, cache × correções × contador e o teste completo da homologação contra o banco real de homologação: todos aprovados |

A proteção de equipe ficou desligada por cerca de 3 minutos, só durante os testes de acesso. Nesse intervalo, o site continuou exigindo o login Basic.

## 5. Testes manuais (com credenciais)

Estão em `checklist-manual-celular.md` e cobrem:
- acesso;
- modo homologação, sem anúncios e com newsletter desativada;
- páginas, paginação, pesquisa, sitemap e RSS;
- login, upload, rascunho, publicação, contador, edição propagada, despublicação, exclusão e logout;
- revalidação remota pelo script (opcional).

Resultado: **aguardando você**.

## 6. Consumo de créditos

| Fase | Deploys | Créditos |
|---|---|---|
| 7.3 | 2 | 30 |
| 7.4 | 1 | 15 |

O tráfego de teste desta fase foi de cerca de 30 requisições, menos de 0,01 crédito. A estimativa de capacidade da 7.3 continua valendo: cerca de 90 mil visualizações por mês. O contador agora grava menos no banco.

## 7. Checklist de prontidão para a migração definitiva

| # | Item | Situação |
|---|---|---|
| 1 | Código compatível com Vercel e Netlify, regressão completa | ✅ |
| 2 | Cache público com invalidação pelo painel e pelo script de correções | ✅ testado localmente com o banco real de homologação; ⏳ no deploy, pelo checklist manual |
| 3 | Contador protegido contra abuso | ✅ local; ⏳ no deploy (item 7 do checklist) |
| 4 | Proteção de acesso e noindex fora do domínio oficial | ✅ no deploy |
| 5 | Previews e homologação sem banco de produção, sem anúncios e sem MailerLite | ✅ |
| 6 | Credenciais da homologação renovadas, sem o login exposto | ✅ |
| 7 | Painel no deploy: publicação, edição, upload, despublicação | ⏳ checklist manual |
| 8 | Cabeçalhos de segurança na resposta 401 | ✅ código; publica no próximo deploy (o primeiro do projeto de produção) |
| 9 | Plano de migração e rollback | ✅ `fase7-3/plano-migracao-definitiva.md` |
| 10 | Registros DNS atuais anotados (raiz, `www`, MX, TXT, CAA) na Hostinger | ⏳ você |
| 11 | `REVALIDACAO_SEGREDO` de produção (novo, diferente do da homologação) | ⏳ na criação do projeto de produção |
| 12 | Backup do banco de produção antes das migrações | ⏳ etapa A.1 do plano |

**Conclusão:** do lado técnico está pronto. Faltam o checklist manual (itens 2, 3 e 7) e as tarefas operacionais 10 a 12, que fazem parte da própria migração.
