BEGIN;

CREATE TABLE "ArticleEditorialEdit" (
  "articleId" TEXT PRIMARY KEY,
  "editedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ArticleEditorialEdit_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE FUNCTION record_article_editorial_edit() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF ROW(NEW."title", NEW."slug", NEW."excerpt", NEW."content", NEW."category", NEW."emoji",
         NEW."imageUrl", NEW."authorName", NEW."metaDescription", NEW."readTime")
     IS DISTINCT FROM
     ROW(OLD."title", OLD."slug", OLD."excerpt", OLD."content", OLD."category", OLD."emoji",
         OLD."imageUrl", OLD."authorName", OLD."metaDescription", OLD."readTime") THEN
    INSERT INTO "ArticleEditorialEdit" ("articleId", "editedAt")
    VALUES (NEW."id", statement_timestamp() AT TIME ZONE 'UTC')
    ON CONFLICT ("articleId") DO UPDATE SET
      "editedAt" = GREATEST("ArticleEditorialEdit"."editedAt", EXCLUDED."editedAt");
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER article_editorial_edit_timestamp
AFTER UPDATE OF "title", "slug", "excerpt", "content", "category", "emoji",
  "imageUrl", "authorName", "metaDescription", "readTime" ON "Article"
FOR EACH ROW EXECUTE FUNCTION record_article_editorial_edit();

COMMIT;
