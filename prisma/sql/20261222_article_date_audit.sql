-- Fase 3: trilha de auditoria das correções manuais de datas editoriais.
-- Migração aditiva: cria uma tabela nova e não altera dados existentes.
-- Não aplicar em produção sem autorização explícita.
--
-- Política de retenção:
--   * a trilha é somente inserção: UPDATE e TRUNCATE são recusados;
--   * excluir um artigo NÃO apaga a trilha: articleId vira NULL e articleSlug guarda a identificação;
--   * registros só podem ser excluídos depois de 5 anos (DELETE explícito pelo dono do banco);
--   * o campo de evidência não deve conter dados pessoais (cite fontes, links e documentos).
BEGIN;

CREATE TABLE "ArticleDateAudit" (
  "id" BIGSERIAL PRIMARY KEY,
  "articleId" TEXT,
  "articleSlug" TEXT NOT NULL,
  "field" TEXT NOT NULL,
  "previousValue" TIMESTAMP(3),
  "newValue" TIMESTAMP(3),
  "evidence" TEXT NOT NULL,
  "source" TEXT NOT NULL,
  "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT (statement_timestamp() AT TIME ZONE 'UTC'),
  CONSTRAINT "ArticleDateAudit_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE SET NULL ON UPDATE RESTRICT,
  CONSTRAINT "ArticleDateAudit_field_check" CHECK ("field" IN ('publishedAt', 'editedAt')),
  CONSTRAINT "ArticleDateAudit_source_check" CHECK ("source" IN ('painel', 'script', 'reversao')),
  CONSTRAINT "ArticleDateAudit_evidence_check" CHECK (char_length(btrim("evidence")) BETWEEN 10 AND 2000),
  CONSTRAINT "ArticleDateAudit_slug_check" CHECK (char_length("articleSlug") > 0)
);

CREATE INDEX "ArticleDateAudit_articleId_recordedAt_idx" ON "ArticleDateAudit" ("articleId", "recordedAt" DESC);
CREATE INDEX "ArticleDateAudit_recordedAt_idx" ON "ArticleDateAudit" ("recordedAt");

CREATE FUNCTION guard_article_date_audit() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'TRUNCATE' THEN
    RAISE EXCEPTION 'ArticleDateAudit não pode ser truncada';
  ELSIF TG_OP = 'UPDATE' THEN
    -- Única atualização aceita: o ON DELETE SET NULL da exclusão do artigo.
    IF NEW."articleId" IS NULL
       AND ROW(NEW."id", NEW."articleSlug", NEW."field", NEW."previousValue", NEW."newValue", NEW."evidence", NEW."source", NEW."recordedAt")
           IS NOT DISTINCT FROM
           ROW(OLD."id", OLD."articleSlug", OLD."field", OLD."previousValue", OLD."newValue", OLD."evidence", OLD."source", OLD."recordedAt") THEN
      RETURN NEW;
    END IF;
    RAISE EXCEPTION 'ArticleDateAudit é somente inserção';
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD."recordedAt" < (statement_timestamp() AT TIME ZONE 'UTC') - INTERVAL '5 years' THEN
      RETURN OLD;
    END IF;
    RAISE EXCEPTION 'Registros de ArticleDateAudit só podem ser excluídos após 5 anos';
  END IF;
  RETURN NULL;
END;
$$;

CREATE TRIGGER article_date_audit_guard_rows
BEFORE UPDATE OR DELETE ON "ArticleDateAudit"
FOR EACH ROW EXECUTE FUNCTION guard_article_date_audit();

CREATE TRIGGER article_date_audit_guard_truncate
BEFORE TRUNCATE ON "ArticleDateAudit"
FOR EACH STATEMENT EXECUTE FUNCTION guard_article_date_audit();

COMMIT;
