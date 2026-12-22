# Plano de implantação (aguarda autorização expressa)

> **Nada deste plano foi executado em produção.** Cada etapa só começa com autorização escrita de Douglas Marques. O ensaio completo foi feito em banco descartável: `npm run test:rehearsal` (11/11) e o código da `main` rodando sobre o esquema novo (ver `fase6-resultados.md`, seção 5).

| # | Etapa | Comando / ação | Verificação | Reversão |
|---|---|---|---|---|
| 0 | Autorização | Mensagem do responsável autorizando a etapa | Registrada | — |
| 1 | Backup | Ver `backup-e-reversao.md`, passos B1 a B3: snapshot do Neon e `pg_dump` guardado fora do Neon | Snapshot listado; `pg_dump` restaurado em banco descartável com o mesmo número de artigos | — |
| 2 | Ensaio no Neon (recomendado) | Criar um branch do Neon a partir do snapshot. No branch, rodar: as 4 migrações; o dry-run (`--report`) dos 7 planos, que deve dar **0 conflitos**; a aplicação e a reversão do lote 01 | Planos sem conflito no branch, prova de que o estado de produção não mudou desde 22/12 | Excluir o branch |
| 3 | Migrações aditivas em produção | `psql "$DATABASE_URL" -1 -f prisma/sql/<arquivo>` para 20261222, 20261223, 20261224 e 20261225, nesta ordem (nunca `prisma db push`) | Tabelas criadas; site atual (`main`) segue respondendo (testado no ensaio) | `DROP TABLE` das 4 tabelas novas, se vazias, ou restauração do snapshot |
| 4 | Deploy | Merge da PR #4 na `main` (por você) e deploy automático na Vercel | Build verde; verificação pós-deploy (abaixo) | "Promote" do deploy anterior na Vercel (instantâneo); as tabelas novas não atrapalham o código antigo |
| 5 | Lote piloto | `npm run editorial:apply -- --plan docs/auditoria-seo/fase5-2/lote-01/lote-01.plano.json --report rel.json`. Depois: `EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas EDITORIAL_CORRECTIONS_TARGET=producao-autorizada npm run editorial:apply -- --plan … --apply --plan-hash <hash do dry-run> --backup backup-lote-01.json` | Dry-run com 0 conflitos; as 10 páginas revisadas no ar; nota de correção visível; `/politica-de-correcoes` atualizada | `--rollback backup-lote-01.json` (mesmas variáveis) |
| 6 | Lotes 02 a 07 | Mesmo procedimento, um lote por vez, cada um com aprovação e backup próprio | Idem | `--rollback` do lote |
| 7 | Imagens | Trocar as capas pelo painel (`/media`) **somente** depois de confirmar a licença de cada uma (`fase5-2/imagens/`) | Crédito e licença registrados no painel | Voltar a URL anterior no painel |
| 8 | Pós-implantação | Search Console: inspeção de URL de alguns artigos e reenvio do sitemap. Conferir HSTS e cabeçalhos com `curl -sI` | Sem erros de cobertura novos | — |

## Pontos de atenção

- **Hashes de produção.** Os planos foram gerados com os hashes de produção lidos em 22/12/2026 (`estado@4`). Se algum artigo for editado no painel antes da aplicação, o lote inteiro é recusado com conflito. Isso é proposital. Nesse caso, a proposta daquele artigo deve ser regenerada.
- **Artigo 69 (marco legal da IA).** Antes de aplicar o lote 07, conferir o resultado da sessão de 21/12/2026 na página oficial da Câmara e atualizar a proposta. Ela mantém um aviso de "será atualizado".
- **Ordem dos lotes.** Os lotes podem ser aplicados em qualquer ordem: os links internos usam slugs, que não mudam.
- **O que nunca muda.** Os planos não alteram:
  - slug, autor, categoria e as datas de criação e de publicação;
  - publicação, visualizações e capa.

  O validador recusa esses campos, e o ensaio confirmou que nenhum deles mudou.
- **AdSense.** Não enviar o site para avaliação antes da sua autorização. Ver o checklist.
