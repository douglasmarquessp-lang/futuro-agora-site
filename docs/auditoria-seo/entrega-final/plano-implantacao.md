# Plano de implantação (aguarda autorização expressa)

> Checklist por grupos (técnico, editorial, imagens, produção): `homologacao.md`, seção 9.
>
> **Nada deste plano foi executado em produção.** Cada etapa só começa com autorização escrita de Douglas Marques. O ensaio completo foi feito em banco descartável: `npm run test:rehearsal` (12/12), `npm run test:migration-script` (4/4) e o código da `main` rodando sobre o esquema novo (ver `fase6-resultados.md`, seção 5).

| # | Etapa | Comando / ação | Verificação | Reversão |
|---|---|---|---|---|
| 0 | Autorização | Mensagem do responsável autorizando a etapa | Registrada | — |
| 1 | Backup | Ver `backup-e-reversao.md`, passos B1 a B3: snapshot do Neon e `pg_dump` guardado fora do Neon | Snapshot listado; `pg_dump` restaurado em banco descartável com o mesmo número de artigos | — |
| 2 | Homologação no Neon (recomendado) | Criar o branch `homologacao-fase7` e o preview, conforme `homologacao.md`, seção 5. No branch, rodar: as 4 migrações com o script da etapa 3; o dry-run (`--report`) dos 7 planos, que deve dar **0 conflitos**; a aplicação e a reversão do lote 01 | Planos sem conflito no branch, prova de que o estado de produção não mudou desde 22/12 | Excluir o branch |
| 3 | Migrações aditivas em produção | `DATABASE_URL=<produção> MIGRACOES_CONFIRM=aplicar-migracoes-aditivas MIGRACOES_TARGET=producao-autorizada bash scripts/deploy/aplicar-migracoes.sh`. O script aplica 20261222, 20261223, 20261224 e 20261225 nesta ordem, cada arquivo na sua própria transação (sem `psql -1`), com `ON_ERROR_STOP=1`, e pula o que já existir (nunca `prisma db push`) | Saída termina com "Migrações aditivas concluídas."; 4 tabelas criadas; site atual (`main`) segue respondendo (testado no ensaio). Se parar com erro: o arquivo com erro foi revertido por inteiro e os seguintes não rodaram; corrigir a causa e rodar o mesmo comando de novo | `DROP TABLE` das tabelas novas, se vazias, ou restauração do snapshot |
| 3a | Conferência | Conferir os hashes: o dry-run do lote 01 em produção deve dar 0 conflitos | 0 conflitos | — |
| 4 | Deploy | Merge da PR #4 na `main` (por você) e deploy automático na Vercel | Build verde; verificação pós-deploy (abaixo) | "Promote" do deploy anterior na Vercel (instantâneo); as tabelas novas não atrapalham o código antigo |
| 5 | Lote piloto | `npm run editorial:apply -- --plan docs/auditoria-seo/fase5-2/lote-01/lote-01.plano.json --report rel.json`. Depois: `EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas EDITORIAL_CORRECTIONS_TARGET=producao-autorizada npm run editorial:apply -- --plan … --apply --plan-hash <hash do dry-run> --backup backup-lote-01.json` | Dry-run com 0 conflitos; as 10 páginas revisadas no ar; nota de correção visível; `/politica-de-correcoes` atualizada | `--rollback backup-lote-01.json` (mesmas variáveis) |
| 6 | Lotes 02 a 07 | Mesmo procedimento, um lote por vez, cada um com aprovação e backup próprio | Idem | `--rollback` do lote |
| 7 | Imagens | Trocar as capas pelo painel (`/media`) **somente** depois de confirmar a licença de cada uma (`fase5-2/imagens/`) | Crédito e licença registrados no painel | Voltar a URL anterior no painel |
| 8 | Pós-implantação | Search Console: inspeção de URL de alguns artigos e reenvio do sitemap. Conferir HSTS e cabeçalhos com `curl -sI` | Sem erros de cobertura novos | — |

## Pontos de atenção

- **Hashes de produção.** Os planos foram gerados com os hashes de produção lidos em 22/12/2026 (`estado@4`). Se algum artigo for editado no painel antes da aplicação, o lote inteiro é recusado com conflito. Isso é proposital. Nesse caso, a proposta daquele artigo deve ser regenerada.
- **Artigo 69 (marco legal da IA).** Proposta atualizada em 22/12/2026: votação adiada para o início de fevereiro de 2027, segundo a Agência Câmara, sem afirmar aprovação. Se a votação ocorrer antes da aplicação do lote 07, a proposta deve ser atualizada de novo.
- **Node.js.** A faixa `>=22.18.0` faz a Vercel usar a maior versão disponível (hoje a 26). Build e testes passaram nas versões 24 e 26, mas a recomendação é fixar `24.x` (ver `homologacao.md`, seção 4).
- **Banco dos previews.** Antes de qualquer preview com banco, conferir que a `DATABASE_URL` de produção está marcada só para Production na Vercel.
- **Ordem dos lotes.** Os lotes podem ser aplicados em qualquer ordem: os links internos usam slugs, que não mudam.
- **O que nunca muda.** Os planos não alteram:
  - slug, autor, categoria e as datas de criação e de publicação;
  - publicação, visualizações e capa.

  O validador recusa esses campos, e o ensaio confirmou que nenhum deles mudou.
- **AdSense.** Não enviar o site para avaliação antes da sua autorização. Ver o checklist.
