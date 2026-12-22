# Fase 5.2 — Aprimoramento editorial dos 69 artigos

Base: as propostas da Fase 5.1 (`../fase5-1-lote-XX/`), preservadas sem alteração. Cada artigo recebeu um aprimoramento em `aprimoramento-XX.mjs`, aplicado pelo gerador comum:

```
node docs/auditoria-seo/fase5-2/gerar.mjs
```

O gerador:

- aplica o aprimoramento sobre o texto 5.1 (edições pontuais ou texto novo) e acumula fontes e evidências;
- valida cada proposta: todo link externo do texto precisa estar nas fontes; links internos (`/artigo/<slug>`) precisam apontar para artigos existentes; cada texto da 5.2 precisa de pelo menos um link interno;
- gera `lote-XX/` (propostas em Markdown, README e `lote-XX.plano.json`, no formato `futuroagora/correcoes@4`, com os hashes de produção `estado@4` lidos por SELECT);
- valida cada plano com o mesmo validador do mecanismo de aplicação (consistência entre texto, título, resumo, SEO, fontes e nota; tempo de leitura recalculado na aplicação);
- gera os relatórios consolidados em `consolidado/`.

Nada foi aplicado em produção. Os planos só podem ser aplicados com autorização expressa do responsável, conforme `../correcoes-operacao.md`.

## Relatórios

- `consolidado/relatorio-69-artigos.md` — o que mudou em cada artigo, com contagem de palavras e links.
- `consolidado/comparativo-5-1-5-2.md` — comparativo por lote.
- `consolidado/reconferencia-pendencias.md` — reconferência das pendências da 5.1 e das previsões antigas, e as pendências que restam.
- `consolidado/validacao.json` — números da validação.

## Critérios editoriais

- Sem meta de palavras: notícias simples continuaram curtas.
- Fatos com fonte; análises marcadas como tal; previsões antigas conferidas com o que aconteceu.
- Números de empresas são atribuídos a elas e, quando há, acompanhados de estimativas independentes.
- Informações não confirmadas continuam fora do texto e aparecem nas pendências.
- Artigo 38 (`corrida-alucinante-7-novos-modelos-ia-uma-semana`): mantida a URL, com reportagem reescrita sobre os lançamentos confirmados entre junho e agosto de 2026, sem a tese dos "sete lançamentos em uma semana".
- GTA 6 (artigo 21): reescrito com o comunicado de lançamento da Rockstar de 19/11/2026 (distribuído pela Business Wire) e o comunicado de vendas da Take-Two.
