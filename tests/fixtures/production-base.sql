-- Tabela Article como existe no Neon de produção antes dos SQL de prisma/sql (somente para bancos descartáveis de teste).

CREATE TABLE "Article" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "emoji" TEXT NOT NULL DEFAULT '⚡',
    "imageUrl" TEXT,
    "authorName" TEXT DEFAULT 'Douglas Marques',
    "published" BOOLEAN NOT NULL DEFAULT true,
    "metaDescription" TEXT,
    "views" INTEGER NOT NULL DEFAULT 0,
    "shares" INTEGER NOT NULL DEFAULT 0,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "isTrending" BOOLEAN NOT NULL DEFAULT false,
    "readTime" TEXT NOT NULL DEFAULT '3 min',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Article_pkey" PRIMARY KEY ("id")
);


CREATE UNIQUE INDEX "Article_slug_key" ON "Article"("slug");
