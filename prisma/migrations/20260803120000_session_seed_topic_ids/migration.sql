-- Additive: deterministic session resume (seed + ordered topic IDs).
-- Safe for existing rows: defaults keep prior sessions readable; new sessions populate values.

ALTER TABLE "sessions"
  ADD COLUMN IF NOT EXISTS "seed" TEXT NOT NULL DEFAULT '';

ALTER TABLE "sessions"
  ADD COLUMN IF NOT EXISTS "topic_ids" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

-- Duplicate transaction protection for certificate recording (NULLs remain allowed multiple times).
CREATE UNIQUE INDEX IF NOT EXISTS "certificates_tx_hash_key"
  ON "certificates"("tx_hash");
