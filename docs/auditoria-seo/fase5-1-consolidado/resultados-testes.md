# Resultados da validação consolidada (22/12/2026)

> Todos os testes que gravam dados rodaram em bancos PostgreSQL 16 **descartáveis e locais**, com dados sintéticos. Em produção (Neon) foram executados **somente SELECT**.

## Código e testes automatizados

| Verificação | Comando | Resultado |
|---|---|---|
| TypeScript | `npx tsc --noEmit -p .` | sem erros |
| Testes unitários | `npm test` | 83 de 83 aprovados |
| Build local | `npm run build` (banco descartável) | concluído, código 0 |
| Regressão do painel administrativo | `npm run test:admin` (Chromium, banco descartável) | 13 de 13 aprovados |
| Compatibilidade com o esquema atual de produção | `npm run test:admin-legacy` (banco com o esquema de produção, sem as tabelas novas) | 6 de 6 aprovados |
| Mecanismo de correções (aplicação e reversão) | `node tests/editorial-corrections.e2e.mjs` | 9 de 9 etapas aprovadas |
| Datas editoriais | `npm run test:dates` | 6 de 6 aprovados |
| Categorias e URLs antigas | `npm run seo:categories` | aprovado |
| Previews e noindex | `npm run seo:preview` | aprovado |
| SEO editorial | `npm run seo:editorial` | aprovado |
| Auditoria de indexação | `npm run seo:audit` (87 URLs sintéticas) | 1 erro esperado, 45 avisos, 36 informativos |

O único erro da auditoria é a matéria sintética `seo-audit-resumo-vazio`, criada de propósito para provar que o verificador detecta resumo ausente. Os avisos são os mesmos das rodadas anteriores (dados sintéticos sem imagem, títulos longos de propósito etc.).

### O que o teste do mecanismo de correções cobre

1. Validação do formato do plano.
2. Codificação canônica sem colisões.
3. Artigos de teste: alvo, editado depois, fonte do editor, limpo, em conflito, com falha de integridade, excluído e tabela ausente.
4. Paridade do hash entre SQL e JavaScript, nos esquemas completo e de produção.
5. Detecção de 18 tipos de alteração, mais a identidade do artigo.
6. Garantias da aplicação:
   - backup obrigatório;
   - recusa sem a tabela de auditoria;
   - conflito rejeita o lote inteiro;
   - hash independente do horário;
   - exclusão exige novo hash;
   - falha de disco no backup;
   - backup já existente.
7. Gatilho de integridade.
8. Reversão:
   - interrompida quando há revisão manual pendente;
   - preserva edições posteriores, fontes do editor e notas;
   - registra auditoria;
   - é idempotente.

## Validação dos planos editoriais

Comando: `node docs/auditoria-seo/fase5-1-consolidar.mjs`. Resultado: **26 de 26 verificações aprovadas** (detalhe em `validacao.json`).

| Verificação | Resultado |
|---|---|
| 7 planos no formato `futuroagora/correcoes@3`, todos válidos | aprovado |
| `hashAntes` de cada entrada igual ao retrato estado@3 de produção | aprovado (7 lotes) |
| Nenhum slug duplicado entre os planos | aprovado (69 únicos) |
| Cobertura dos 69 artigos de produção | 69 de 69 |
| Propostas na ordem de produção | aprovado |
| Recomendação e classe de capa válidas em todas as propostas | aprovado |
| Nenhum crédito "CC0" | aprovado |
| Meta description com até 160 caracteres e título SEO com até 70 | aprovado |
| Toda proposta com fonte | aprovado |
| Nenhum marcador "a preencher" no texto ou na nota | aprovado |
| Nenhum plano altera slug, categoria, autor ou datas | aprovado |

## Produção sem alteração

Em 22/12/2026 os 69 hashes estado@3 foram recalculados em produção com uma consulta somente leitura (`STATE_HASH_SQL_LEGADO`). O resumo MD5 da lista (`18a192c8dd9e7502ac5f447a4b2f7689`) é idêntico ao do arquivo `estado-producao-estado3.json`. Ou seja, nenhum artigo mudou desde o retrato, e os planos continuam aplicáveis sem conflito.

## Não executado

- **Dry-run dos planos contra o banco de produção pelo script.** A sessão não tem a string de conexão de produção, de propósito. A conferência equivalente foi feita pela consulta de hash acima.
- **Lighthouse e Core Web Vitals.** Ficam para a Fase 6.
