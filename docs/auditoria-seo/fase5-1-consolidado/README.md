# Fase 5.1: entrega consolidada (lotes 01 a 07)

> **Nenhuma alteração foi feita em produção.** Em produção foram executados apenas comandos SELECT. Nenhum artigo foi despublicado. Slugs, categorias, autores e datas foram preservados, e as 65 datas desconhecidas continuam desconhecidas. A aplicação de qualquer lote depende de autorização expressa.

| Documento | Conteúdo |
|---|---|
| [relatorio-69-artigos.md](relatorio-69-artigos.md) | Relatório consolidado: recomendação, classe da capa, fontes e pendências de cada um dos 69 artigos, com link para a proposta completa (os 15 itens) |
| Planos `fase5-1-lote-01` a `fase5-1-lote-07` | Os 7 planos no formato `futuroagora/correcoes@3`, prontos para o relatório de simulação (`--report`) |
| [inventario-imagens-capas.md](inventario-imagens-capas.md) e [.json](inventario-imagens-capas.json) | Inventário das 69 capas: origem, classe (6 categorias), proposta, crédito e texto alternativo, além da limitação de acesso às fontes |
| [informacoes-nao-verificadas.md](informacoes-nao-verificadas.md) | 51 informações não confirmadas em fonte primária |
| [recomendacoes-despublicacao.md](recomendacoes-despublicacao.md) | 1 sugestão de despublicação (artigo 38), com versão reescrita alternativa, e os 6 artigos com recomendação de reescrita |
| [comparativo-antes-depois.md](comparativo-antes-depois.md) | Indicadores e títulos antes e depois da proposta |
| [resultados-testes.md](resultados-testes.md) | TypeScript, testes unitários, build, painel, compatibilidade com o esquema de produção, correções, datas, SEO, auditoria e validação dos planos |
| [validacao.json](validacao.json) | Saída da validação dos 7 planos (26 de 26 verificações aprovadas) |
| [commits.md](commits.md) | Commits da branch `melhorias/indexacao-seo` |
| [riscos-remanescentes.md](riscos-remanescentes.md) | Riscos ainda abertos, com destaque para o tamanho dos textos propostos e as licenças das imagens |
| [../fase6-plano.md](../fase6-plano.md) | Plano da Fase 6, sem implantação |

Os relatórios são regenerados com:

```
node docs/auditoria-seo/fase5-1-consolidar.mjs
```

O script não acessa nenhum banco de dados. O retrato de produção usado no comparativo está em `../fase5-1-producao-antes.json` e foi obtido somente com SELECT.

## Resumo

| Item | Quantidade |
|---|---|
| Artigos revisados | 69 de 69 |
| Recomendação: corrigir | 62 |
| Recomendação: reescrever | 6 |
| Recomendação: sugerir despublicação | 1 (nenhum despublicado) |
| Capas com licença comprovada | 0 (origens inacessíveis nesta sessão) |
| Capas com substituição recomendada | 25 |
| Capas com licença não verificada | 39 |
| Capas identificadas como imagem ilustrativa sintética | 5 |
| Créditos "CC0" incorretos removidos nas propostas | 102 |
