-- Fase 5: revisão editorial por artigo (fontes, evidências, direitos da imagem,
-- patrocínio e checklist). Migração aditiva: cria uma tabela nova e não altera
-- dados existentes. Não aplicar em produção sem autorização explícita.
-- Enquanto a tabela não existir, o site e o painel continuam funcionando:
-- a leitura trata a ausência como "sem revisão" e o salvamento do artigo não depende dela.
BEGIN;

CREATE TABLE "ArticleEditorialReview" (
  "articleId" TEXT PRIMARY KEY,
  "sources" TEXT[] NOT NULL DEFAULT '{}',
  "evidenceNotes" TEXT,
  "imageAuthor" TEXT,
  "imageLicense" TEXT,
  "imageSourceUrl" TEXT,
  "imageAiGenerated" BOOLEAN NOT NULL DEFAULT FALSE,
  "sponsored" BOOLEAN NOT NULL DEFAULT FALSE,
  "sponsorName" TEXT,
  "checklist" TEXT[] NOT NULL DEFAULT '{}',
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT (statement_timestamp() AT TIME ZONE 'UTC'),
  CONSTRAINT "ArticleEditorialReview_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "ArticleEditorialReview_sources_check" CHECK (cardinality("sources") <= 30),
  CONSTRAINT "ArticleEditorialReview_checklist_check" CHECK (cardinality("checklist") <= 30),
  CONSTRAINT "ArticleEditorialReview_sponsor_check"
    CHECK (NOT "sponsored" OR char_length(btrim(coalesce("sponsorName", ''))) > 0),
  CONSTRAINT "ArticleEditorialReview_evidence_check"
    CHECK ("evidenceNotes" IS NULL OR char_length("evidenceNotes") <= 5000)
);

COMMIT;
