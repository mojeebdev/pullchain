-- Additive migration: preserves all current sessions as learning sessions.
CREATE TYPE "GameMode" AS ENUM ('learning', 'elite');

ALTER TABLE "sessions"
  ADD COLUMN "mode" "GameMode" NOT NULL DEFAULT 'learning';

CREATE INDEX "sessions_user_id_difficulty_mode_status_idx"
  ON "sessions"("user_id", "difficulty", "mode", "status");
