-- Fase 5.1: trilha de auditoria das correções editoriais aplicadas por script.
-- Migração aditiva: cria uma tabela nova e não altera dados existentes.
-- Não aplicar em produção sem autorização explícita.
--
-- Política:
--   * somente inserção: UPDATE, DELETE e TRUNCATE são recusados
--     (exceto o ON DELETE SET NULL quando um artigo é excluído);
--   * guarda hashes do estado anterior e do novo, o lote, o hash do plano e a nota de correção;
--   * o conteúdo anterior completo fica no arquivo de backup selado gerado pelo script.
BEGIN;

CREATE TABLE "ArticleCorrectionAudit" (
  "id" BIGSERIAL PRIMARY KEY,
  "articleId" TEXT,
  "articleSlug" TEXT NOT NULL,
  "batch" TEXT NOT NULL,
  "planHash" TEXT NOT NULL,
  "fields" TEXT[] NOT NULL,
  "previousHash" TEXT NOT NULL,
  "newHash" TEXT NOT NULL,
  "note" TEXT,
  "source" TEXT NOT NULL,
  "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT (statement_timestamp() AT TIME ZONE 'UTC'),
  CONSTRAINT "ArticleCorrectionAudit_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE SET NULL ON UPDATE RESTRICT,
  CONSTRAINT "ArticleCorrectionAudit_source_check" CHECK ("source" IN ('script', 'reversao')),
  CONSTRAINT "ArticleCorrectionAudit_hash_check" CHECK ("previousHash" ~ '^[a-f0-9]{64}$' AND "newHash" ~ '^[a-f0-9]{64}$' AND "planHash" ~ '^[a-f0-9]{64}$'),
  CONSTRAINT "ArticleCorrectionAudit_fields_check" CHECK (cardinality("fields") BETWEEN 1 AND 20),
  CONSTRAINT "ArticleCorrectionAudit_note_check" CHECK ("note" IS NULL OR char_length("note") <= 2000),
  CONSTRAINT "ArticleCorrectionAudit_slug_check" CHECK (char_length("articleSlug") > 0 AND char_length("batch") BETWEEN 1 AND 40)
);

CREATE INDEX "ArticleCorrectionAudit_articleId_recordedAt_idx" ON "ArticleCorrectionAudit" ("articleId", "recordedAt" DESC);
CREATE INDEX "ArticleCorrectionAudit_planHash_idx" ON "ArticleCorrectionAudit" ("planHash");

CREATE FUNCTION guard_article_correction_audit() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'TRUNCATE' THEN
    RAISE EXCEPTION 'ArticleCorrectionAudit não pode ser truncada';
  ELSIF TG_OP = 'UPDATE' THEN
    IF NEW."articleId" IS NULL
       AND ROW(NEW."id", NEW."articleSlug", NEW."batch", NEW."planHash", NEW."fields", NEW."previousHash", NEW."newHash", NEW."note", NEW."source", NEW."recordedAt")
           IS NOT DISTINCT FROM
           ROW(OLD."id", OLD."articleSlug", OLD."batch", OLD."planHash", OLD."fields", OLD."previousHash", OLD."newHash", OLD."note", OLD."source", OLD."recordedAt") THEN
      RETURN NEW;
    END IF;
    RAISE EXCEPTION 'ArticleCorrectionAudit é somente inserção';
  END IF;
  RAISE EXCEPTION 'ArticleCorrectionAudit é somente inserção';
END;
$$;

CREATE TRIGGER article_correction_audit_guard_rows
BEFORE UPDATE OR DELETE ON "ArticleCorrectionAudit"
FOR EACH ROW EXECUTE FUNCTION guard_article_correction_audit();

CREATE TRIGGER article_correction_audit_guard_truncate
BEFORE TRUNCATE ON "ArticleCorrectionAudit"
FOR EACH STATEMENT EXECUTE FUNCTION guard_article_correction_audit();

COMMIT;
