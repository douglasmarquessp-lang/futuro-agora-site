-- Execute cada comando fora de um bloco BEGIN/COMMIT.
CREATE INDEX CONCURRENTLY "Article_published_createdAt_id_idx" ON "Article" ("published", "createdAt" DESC, "id");
