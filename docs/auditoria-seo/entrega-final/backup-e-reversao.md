# Backup e reversão

O procedimento foi ensaiado em banco descartável (`tests/deploy-rehearsal.e2e.mjs`). O ensaio passou pelas etapas abaixo:

1. Backup com `pg_dump -Fc`.
2. Restauração em outro banco, com os 69 hashes idênticos.
3. Aplicação do piloto, tentativa de reversão com um artigo editado depois (interrompida sem alteração) e reversão com retorno ao estado anterior.
4. Aplicação dos sete lotes.
5. Recuperação total a partir do `pg_dump` inicial.

## Antes de qualquer mudança em produção

- **B1. Snapshot do Neon** (console do Neon → Branches → `main` → snapshot manual). Anotar o nome e o horário.
- **B2. Cópia lógica fora do Neon.**
  ```
  pg_dump -Fc --no-owner -f futuroagora-AAAAMMDD-HHMM.dump "$DATABASE_URL"
  ```
  Guardar o arquivo em local seguro, fora do repositório. Ele contém dados do site, mas não credenciais.
- **B3. Conferir o backup.** Restaurar em um banco descartável e comparar.
  ```
  createdb restauracao_teste
  pg_restore --no-owner -d restauracao_teste futuroagora-AAAAMMDD-HHMM.dump
  psql restauracao_teste -Atc 'select count(*), count(distinct slug) from "Article"'
  ```
  O resultado deve ser igual ao de produção.

## Reversões, da mais leve para a mais ampla

| Situação | Ação | Efeito |
|---|---|---|
| Um lote aplicado com problema | `EDITORIAL_CORRECTIONS_CONFIRM=aplicar-correcoes-aprovadas EDITORIAL_CORRECTIONS_TARGET=producao-autorizada npm run editorial:apply -- --rollback backup-lote-XX.json` | Restaura título, resumo, meta, texto, tags, fontes e notas do lote. Antes de gravar, o mecanismo confere todos os artigos: se algum foi editado no painel depois da aplicação (ou teve o slug alterado), **a reversão para sem alterar nada** e lista esses artigos para revisão manual. Só com `--aceitar-revisao-manual` os demais artigos são revertidos; os artigos em conflito ficam exatamente como estão, para revisão manual. Nunca há reversão parcial de um artigo. A auditoria registra a reversão |
| Deploy com problema | Vercel → Deployments → deploy anterior → "Promote to Production" | Volta o código em segundos; o banco não muda. O código antigo funciona com as tabelas novas, como testado |
| Migração com problema | `DROP TABLE` da tabela nova, depois de confirmar que está vazia. Ou restaurar o snapshot B1 | As migrações só criam tabelas, índices e gatilhos novos; não alteram dados existentes |
| Perda ou corrupção de dados | Restaurar o snapshot B1 (Neon, "Restore"). Ou criar um banco novo e rodar `pg_restore` do arquivo B2 | Volta ao estado do backup. Alterações feitas depois dele se perdem e precisam ser refeitas |

## Garantias do mecanismo (testadas)

- **Antes de gravar:**
  - o dry-run não grava nada;
  - a aplicação exige o hash do dry-run, uma confirmação explícita e a confirmação de banco remoto;
  - o backup é gravado em arquivo novo e conferido antes da escrita no banco.
- **Durante a gravação:**
  - a transação é serializável: tudo ou nada por lote;
  - o hash de estado por artigo é conferido;
  - um plano já aplicado é recusado.
- **Depois da gravação:**
  - a reversão restaura o estado anterior dos artigos que não foram editados depois e remove as notas criadas pelo lote;
  - artigos editados depois da aplicação vão para revisão manual: sem `--aceitar-revisao-manual` nada é alterado; com ele, esses artigos ficam intactos e só os demais são revertidos (testado em `test:corrections`, `test:migration` e `test:rehearsal`).

## Migrações

Comando único: `scripts/deploy/aplicar-migracoes.sh` (ver o plano de implantação, etapa 3). Cada arquivo SQL roda na própria transação, com `ON_ERROR_STOP=1`. Se um arquivo falhar, ele é revertido por inteiro e os seguintes não rodam. Repetir o comando retoma de onde parou. Testado em `npm run test:migration-script`.
