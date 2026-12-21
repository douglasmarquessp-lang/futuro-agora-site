-- Consultas de diagnóstico SOMENTE LEITURA para o administrador.
-- Execute em uma conexão de leitura (ou réplica). Nenhuma consulta altera dados nem
-- incrementa visualizações. Os resultados orientam as Fases 2 a 4.
BEGIN TRANSACTION READ ONLY;

-- 1. Inventário de categorias: grafias distintas, volume e publicação.
SELECT "category" AS categoria,
       count(*) FILTER (WHERE "published") AS publicados,
       count(*) FILTER (WHERE NOT "published") AS rascunhos,
       min("createdAt") AS primeiro_registro,
       max("createdAt") AS ultimo_registro
FROM "Article"
GROUP BY "category"
ORDER BY lower(trim("category")), "category";

-- 2. Variações da mesma categoria (maiúsculas, espaços nas pontas e acentos).
SELECT lower(trim(translate("category",
         'áàâãäéèêëíìîïóòôõöúùûüçÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇ',
         'aaaaaeeeeiiiiooooouuuucAAAAAEEEEIIIIOOOOOUUUUC'))) AS chave,
       array_agg(DISTINCT "category") AS grafias,
       count(*) AS artigos
FROM "Article"
GROUP BY 1
HAVING count(DISTINCT "category") > 1
ORDER BY artigos DESC;

-- 3. Artigos publicados sem data de publicação confirmada (lista para revisão editorial).
--    Não preencha datas sem evidência verificável.
SELECT a."slug", a."title", a."category", a."createdAt" AS registrado_em
FROM "Article" a
LEFT JOIN "ArticlePublication" p ON p."articleId" = a."id"
WHERE a."published" AND p."publishedAt" IS NULL
ORDER BY a."createdAt" DESC;

-- 4. Completude editorial dos artigos publicados.
SELECT a."slug",
       length(trim(a."title")) AS titulo,
       length(trim(a."excerpt")) AS resumo,
       length(coalesce(trim(a."metaDescription"), '')) AS meta_descricao,
       length(regexp_replace(a."content", '<[^>]+>', '', 'g')) AS conteudo_texto,
       a."imageUrl" IS NOT NULL AND a."imageUrl" <> '' AS tem_capa,
       coalesce(c."imageAlt", '') <> '' AS capa_com_alt,
       coalesce(c."credit", '') <> '' AS capa_com_credito
FROM "Article" a
LEFT JOIN "ArticleCms" c ON c."articleId" = a."id"
WHERE a."published"
  AND (length(trim(a."excerpt")) < 70
    OR coalesce(trim(a."metaDescription"), '') = ''
    OR length(regexp_replace(a."content", '<[^>]+>', '', 'g')) < 1500
    OR a."imageUrl" IS NULL OR a."imageUrl" = ''
    OR coalesce(c."imageAlt", '') = '')
ORDER BY a."createdAt" DESC;

-- 5. Títulos duplicados entre artigos publicados.
SELECT "title", array_agg("slug" ORDER BY "createdAt") AS slugs
FROM "Article"
WHERE "published"
GROUP BY "title"
HAVING count(*) > 1;

-- 6. Redirecionamentos de slug: destino precisa estar publicado.
SELECT r."slug" AS slug_antigo, a."slug" AS slug_atual, a."published"
FROM "ArticleSlugRedirect" r
JOIN "Article" a ON a."id" = r."articleId"
ORDER BY a."published", r."slug";

ROLLBACK;
