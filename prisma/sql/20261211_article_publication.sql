BEGIN;

CREATE TABLE "ArticlePublication" (
  "articleId" TEXT PRIMARY KEY,
  "publishedAt" TIMESTAMP(3),
  CONSTRAINT "ArticlePublication_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "ArticlePublication_publishedAt_idx" ON "ArticlePublication" ("publishedAt");

CREATE FUNCTION record_article_publication() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO "ArticlePublication" ("articleId", "publishedAt")
    VALUES (NEW."id", CASE WHEN NEW."published" THEN statement_timestamp() AT TIME ZONE 'UTC' END);
  ELSIF NEW."published" AND NOT OLD."published" THEN
    -- Registra somente artigos acompanhados desde a criação ou verificados editorialmente.
    UPDATE "ArticlePublication"
    SET "publishedAt" = statement_timestamp() AT TIME ZONE 'UTC'
    WHERE "articleId" = NEW."id" AND "publishedAt" IS NULL;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER article_publication_timestamp
AFTER INSERT OR UPDATE OF "published" ON "Article"
FOR EACH ROW EXECUTE FUNCTION record_article_publication();

COMMIT;
