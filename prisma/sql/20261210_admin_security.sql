BEGIN;

CREATE TABLE "AdminSession" (
  "id" UUID PRIMARY KEY,
  "expiresAt" TIMESTAMP(3) NOT NULL
);

CREATE INDEX "AdminSession_expiresAt_idx" ON "AdminSession" ("expiresAt");

CREATE TABLE "AdminLoginAttempt" (
  "key" TEXT PRIMARY KEY,
  "attempts" INTEGER NOT NULL,
  "windowEnds" TIMESTAMP(3) NOT NULL
);

CREATE INDEX "AdminLoginAttempt_windowEnds_idx" ON "AdminLoginAttempt" ("windowEnds");

COMMIT;
