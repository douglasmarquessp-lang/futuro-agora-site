-- Fase 5.1: notas públicas de correção editorial ("Correção em dd/mm/aaaa: ...").
-- Migração aditiva: cria uma tabela nova e não altera dados existentes.
-- Não aplicar em produção sem autorização explícita.
-- Enquanto a tabela não existir, a página do artigo simplesmente não exibe notas
-- e o painel recusa uma nota nova, sem impedir o salvamento normal do artigo.
--
-- origin = 'painel': nota registrada pelo responsável editorial ao salvar o artigo;
-- origin = 'script': nota de um plano aprovado (scripts/editorial-corrections/apply.mjs),
-- identificada pelo hash do plano para que a reversão remova só a nota daquele plano.
BEGIN;

CREATE TABLE "ArticleCorrectionNote" (
  "id" BIGSERIAL PRIMARY KEY,
  "articleId" TEXT NOT NULL,
  "note" TEXT NOT NULL,
  "correctedAt" TIMESTAMP(3) NOT NULL DEFAULT (statement_timestamp() AT TIME ZONE 'UTC'),
  "origin" TEXT NOT NULL,
  "planHash" TEXT,
  CONSTRAINT "ArticleCorrectionNote_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "ArticleCorrectionNote_note_check" CHECK (char_length(btrim("note")) BETWEEN 10 AND 2000),
  CONSTRAINT "ArticleCorrectionNote_origin_check" CHECK (
    ("origin" = 'painel' AND "planHash" IS NULL)
    OR ("origin" = 'script' AND "planHash" ~ '^[a-f0-9]{64}$')
  )
);

CREATE INDEX "ArticleCorrectionNote_articleId_correctedAt_idx" ON "ArticleCorrectionNote" ("articleId", "correctedAt");

COMMIT;
