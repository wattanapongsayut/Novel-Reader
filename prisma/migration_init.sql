-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum (idempotent)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'NovelStatus') THEN
        CREATE TYPE "NovelStatus" AS ENUM ('ONGOING', 'COMPLETED', 'HIATUS', 'DROPPED');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'UserRole') THEN
        CREATE TYPE "UserRole" AS ENUM ('READER', 'ADMIN');
    END IF;
END $$;

-- CreateTable (idempotent)
CREATE TABLE IF NOT EXISTS "Novel" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "originalTitle" TEXT,
    "author" TEXT,
    "translator" TEXT,
    "synopsis" TEXT,
    "coverImage" TEXT,
    "status" "NovelStatus" NOT NULL DEFAULT 'ONGOING',
    "sourceLanguage" TEXT,
    "targetLanguage" TEXT,
    "isTranslation" BOOLEAN NOT NULL DEFAULT false,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "publication" TEXT,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Novel_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Chapter" (
    "id" TEXT NOT NULL,
    "novelId" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "title" TEXT,
    "slug" TEXT NOT NULL,
    "content" TEXT,
    "originalContent" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Chapter_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "GlossaryEntry" (
    "id" TEXT NOT NULL,
    "novelId" TEXT NOT NULL,
    "term" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "reading" TEXT,
    "note" TEXT,
    "category" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GlossaryEntry_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "role" "UserRole" NOT NULL DEFAULT 'READER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex (idempotent)
CREATE UNIQUE INDEX IF NOT EXISTS "Novel_slug_key" ON "Novel"("slug");
CREATE INDEX IF NOT EXISTS "Novel_status_idx" ON "Novel"("status");
CREATE INDEX IF NOT EXISTS "Novel_publishedAt_idx" ON "Novel"("publishedAt");
CREATE INDEX IF NOT EXISTS "Chapter_novelId_number_idx" ON "Chapter"("novelId", "number");
CREATE INDEX IF NOT EXISTS "Chapter_novelId_order_idx" ON "Chapter"("novelId", "order");
CREATE UNIQUE INDEX IF NOT EXISTS "Chapter_novelId_slug_key" ON "Chapter"("novelId", "slug");
CREATE INDEX IF NOT EXISTS "GlossaryEntry_novelId_idx" ON "GlossaryEntry"("novelId");
CREATE UNIQUE INDEX IF NOT EXISTS "GlossaryEntry_novelId_term_key" ON "GlossaryEntry"("novelId", "term");
CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");

-- AddForeignKey (idempotent)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'Chapter_novelId_fkey'
    ) THEN
        ALTER TABLE "Chapter" ADD CONSTRAINT "Chapter_novelId_fkey" FOREIGN KEY ("novelId") REFERENCES "Novel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'GlossaryEntry_novelId_fkey'
    ) THEN
        ALTER TABLE "GlossaryEntry" ADD CONSTRAINT "GlossaryEntry_novelId_fkey" FOREIGN KEY ("novelId") REFERENCES "Novel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
END $$;
