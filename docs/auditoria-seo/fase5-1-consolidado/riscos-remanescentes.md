# Riscos remanescentes

> Situação em 22/12/2026. Nada foi aplicado em produção.

## 1. Textos propostos bem mais curtos que os originais (risco alto)

As versões revisadas têm, em média, de 200 a 360 palavras por lote (de 153 a 623 por artigo). Os originais têm cerca de 1.100 palavras. No total, são 18.089 palavras propostas contra 86.170 em produção.

A redução vem da regra de não manter nenhuma afirmação sem fonte verificada: saíram números, citações, seções especulativas e comparações não conferidas. O efeito colateral é que muitos textos ficaram com cara de nota curta.

Para AdSense, Google News e Discover, conteúdo curto e sem análise própria pode ser avaliado como de pouco valor, e a mudança pode reduzir o tráfego orgânico das páginas que já ranqueiam.

**Recomendação:** tratar o texto proposto como base verificada, não como versão final. Antes de aplicar cada lote:

- o responsável editorial expande os artigos com contexto e análise próprios, sempre com fontes;
- ou aplica apenas título, resumo, meta description, título SEO, tags e nota, deixando o corpo para uma revisão posterior.

Hoje o mecanismo aplica os seis campos juntos. Separar a aplicação do corpo exige uma pequena mudança no gerador do plano, que não foi feita sem autorização.

## 2. Licenças de imagem não comprovadas (risco alto)

Nenhuma das 69 capas tem licença comprovada nesta sessão; as origens estavam inacessíveis pela rede.

| Classe | Capas |
|---|---|
| Substituição recomendada | 25 |
| Licença não verificada | 39 |
| Imagem ilustrativa sintética | 5 |

Hoje, 29 capas e vários créditos dependem do Postimages, que é só hospedagem. Até a verificação manual, as capas atuais continuam no ar com créditos incorretos. A proposta retira as imagens do corpo (128 imagens com créditos "CC0" ou de hospedagem) quando o lote for aplicado.

## 3. Informações que dependem de confirmação (risco médio)

São 51 itens registrados em `informacoes-nao-verificadas.md`. Os mais sensíveis:

- o desfecho da sessão da Câmara de 21/12 sobre o marco legal da IA (artigo 69);
- o faturamento de lançamento de GTA 6 (artigo 67);
- o CVE da falha da Apple (artigo 55).

Antes de aplicar, conferir de novo essas pendências e qualquer fato recente.

## 4. Fontes não abertas nesta sessão (risco médio)

As URLs vieram dos arquivos de checagem da Fase 5 e dos próprios artigos. Não foram reabertas nesta etapa.

No artigo 67, quatro fontes citadas pelo texto original estão marcadas como "não conferidas nesta revisão". Links podem ter mudado ou exigir assinatura.

## 5. Sugestão de despublicação (risco baixo)

Um artigo tem essa sugestão: o 38, `corrida-alucinante-7-novos-modelos-ia-uma-semana`. Nada foi despublicado. A versão reescrita alternativa está no plano.

## 6. Ordem de implantação (risco operacional)

O mecanismo de correções exige quatro tabelas que ainda não existem em produção: ArticleEditorialReview, ArticleCorrectionNote, ArticleCorrectionAudit e ArticleDateAudit. Ele recusa gravar sem elas. Antes de qualquer aplicação é preciso:

1. snapshot do Neon;
2. os scripts SQL aditivos de `prisma/sql` (20261222 a 20261225);
3. o deploy da branch;
4. autorização expressa.

O roteiro está em `correcoes-operacao.md` e no plano da Fase 6.

## 7. Planos expiram com qualquer edição no painel (comportamento esperado)

Cada entrada guarda o hash do artigo. Qualquer edição feita no painel antes da aplicação gera conflito, e o lote inteiro é rejeitado, sem aplicação parcial. Nesse caso é preciso regenerar o plano do lote. Isso protege as edições do responsável editorial.

## 8. Itens fora do alcance desta etapa

- Lighthouse e Core Web Vitals não medidos.
- Search Console sem acesso.
- AdSense não submetido, por instrução.
- Nenhum teste em produção.
