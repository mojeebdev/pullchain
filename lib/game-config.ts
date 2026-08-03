import { z } from 'zod';

export const difficultySchema = z.enum(['easy', 'medium', 'hard']);
export const gameModeSchema = z.enum(['learning', 'elite']);
export type Difficulty = z.infer<typeof difficultySchema>;
export type GameMode = z.infer<typeof gameModeSchema>;

/** Learning tiers: blocks in tower / pulls required for certificate eligibility. */
export const GAME_CONFIG: Record<Difficulty, { totalBlocks: number; certificateThreshold: number }> = {
  easy: { totalBlocks: 36, certificateThreshold: 16 },
  medium: { totalBlocks: 36, certificateThreshold: 24 },
  hard: { totalBlocks: 36, certificateThreshold: 36 },
};

/** Elite slang mode — separate from learning progress. */
export const ELITE_CONFIG = { totalBlocks: 18, certificateThreshold: 18 } as const;

/** Questions per block quiz (client + server must match). */
export const QUIZ_QUESTION_COUNT = 4;

/**
 * Minimum correct answers for a quiz attempt to count as "passed"
 * (progress status + streak). Life loss is separate (see shouldLoseLife).
 */
export const QUIZ_PASSING_SCORE = 3;

export const MAX_LIVES = 3;
export const INITIAL_STABILITY = 100;

/**
 * Stability damage by number of correct answers (0..4).
 * Index = correctCount. Source of truth for client HUD and server attempt scoring.
 */
export const STABILITY_DAMAGE_BY_CORRECT = [22, 14, 8, 3, 0] as const;

/** Extra stability damage when the pulled block is the last unpulled in its row. */
export const DANGEROUS_ROW_BONUS = 5;

export const certificateThreshold = (difficulty: Difficulty) =>
  GAME_CONFIG[difficulty].certificateThreshold;

export function totalBlocksFor(mode: GameMode, difficulty: Difficulty): number {
  return mode === 'elite' ? ELITE_CONFIG.totalBlocks : GAME_CONFIG[difficulty].totalBlocks;
}

export function completionThreshold(mode: GameMode, difficulty: Difficulty): number {
  return mode === 'elite' ? ELITE_CONFIG.certificateThreshold : GAME_CONFIG[difficulty].certificateThreshold;
}

export function shouldLoseLife(correctCount: number): boolean {
  return correctCount === 0;
}

export function baseStabilityDamage(correctCount: number): number {
  const idx = Math.min(Math.max(correctCount, 0), STABILITY_DAMAGE_BY_CORRECT.length - 1);
  return STABILITY_DAMAGE_BY_CORRECT[idx] ?? STABILITY_DAMAGE_BY_CORRECT[0];
}

export function stabilityDamage(correctCount: number, dangerous = false): number {
  return baseStabilityDamage(correctCount) + (dangerous ? DANGEROUS_ROW_BONUS : 0);
}

/**
 * Whether the topic is the last unpulled block in its tower row (rows of 3).
 * Uses ordered topic_ids and already-pulled words_seen (excluding current pull).
 */
export function isDangerousPull(
  topicIds: readonly string[],
  wordsSeen: readonly string[],
  topicId: string,
): boolean {
  const index = topicIds.indexOf(topicId);
  if (index < 0) return false;
  const rowStart = Math.floor(index / 3) * 3;
  const rowIds = topicIds.slice(rowStart, rowStart + 3);
  const remaining = rowIds.filter((id) => id !== topicId && !wordsSeen.includes(id));
  return remaining.length === 0;
}

export function quizPassed(correctCount: number): boolean {
  return correctCount >= QUIZ_PASSING_SCORE;
}
