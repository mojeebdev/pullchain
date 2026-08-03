import { z } from 'zod';

export const difficultySchema = z.enum(['easy', 'medium', 'hard']);
export const gameModeSchema = z.enum(['learning', 'elite']);
export type Difficulty = z.infer<typeof difficultySchema>;
export type GameMode = z.infer<typeof gameModeSchema>;

export const GAME_CONFIG: Record<Difficulty, { totalBlocks: number; certificateThreshold: number }> = {
  easy: { totalBlocks: 36, certificateThreshold: 16 },
  medium: { totalBlocks: 36, certificateThreshold: 24 },
  hard: { totalBlocks: 36, certificateThreshold: 36 },
};
export const ELITE_CONFIG = { totalBlocks: 18, certificateThreshold: 18 } as const;
export const QUIZ_PASSING_SCORE = 3;
export const certificateThreshold = (difficulty: Difficulty) => GAME_CONFIG[difficulty].certificateThreshold;
