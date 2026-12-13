BEGIN;
CREATE TABLE "ArticleCms" (
  "articleId" TEXT PRIMARY KEY REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  "seoTitle" TEXT,
  "imageAlt" TEXT,
  "credit" TEXT,
  "caption" TEXT,
  "tags" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[]
);
CREATE INDEX "ArticleCms_tags_idx" ON "ArticleCms" USING GIN ("tags");

CREATE TABLE "ArticleSlugRedirect" (
  "slug" TEXT PRIMARY KEY,
  "articleId" TEXT NOT NULL REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "ArticleSlugRedirect_articleId_idx" ON "ArticleSlugRedirect" ("articleId");

CREATE TABLE "ArticleMedia" (
  "id" TEXT PRIMARY KEY,
  "bytes" BYTEA NOT NULL,
  "size" INTEGER NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "ArticleMedia_createdAt_idx" ON "ArticleMedia" ("createdAt");
COMMIT;
