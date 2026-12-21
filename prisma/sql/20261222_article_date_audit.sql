-- Fase 3: trilha de auditoria das correções manuais de datas editoriais.
-- Migração aditiva: cria uma tabela nova e não altera dados existentes.
-- Não aplicar em produção sem autorização explícita.
BEGIN;

CREATE TABLE "ArticleDateAudit" (
  "id" BIGSERIAL PRIMARY KEY,
  "articleId" TEXT NOT NULL,
  "field" TEXT NOT NULL,
  "previousValue" TIMESTAMP(3),
  "newValue" TIMESTAMP(3),
  "evidence" TEXT NOT NULL,
  "source" TEXT NOT NULL,
  "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT (statement_timestamp() AT TIME ZONE 'UTC'),
  CONSTRAINT "ArticleDateAudit_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "ArticleDateAudit_field_check" CHECK ("field" IN ('publishedAt', 'editedAt')),
  CONSTRAINT "ArticleDateAudit_source_check" CHECK ("source" IN ('painel', 'script', 'reversao')),
  CONSTRAINT "ArticleDateAudit_evidence_check" CHECK (char_length(btrim("evidence")) >= 10)
);

CREATE INDEX "ArticleDateAudit_articleId_recordedAt_idx" ON "ArticleDateAudit" ("articleId", "recordedAt" DESC);

COMMIT;
