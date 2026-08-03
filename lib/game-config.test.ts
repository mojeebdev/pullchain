import { describe, expect, it } from 'vitest';
import { certificateThreshold, ELITE_CONFIG, GAME_CONFIG, QUIZ_PASSING_SCORE } from './game-config';
import { difficultySchema, gameModeSchema, quizAttemptSchema, reservedUsernameSchema } from './validation';

describe('game configuration', () => {
  it('keeps certificate thresholds in one source of truth', () => {
    expect(GAME_CONFIG.easy).toEqual({ totalBlocks: 36, certificateThreshold: 16 });
    expect(GAME_CONFIG.medium).toEqual({ totalBlocks: 36, certificateThreshold: 24 });
    expect(GAME_CONFIG.hard).toEqual({ totalBlocks: 36, certificateThreshold: 36 });
    expect(certificateThreshold('hard')).toBe(36);
    expect(ELITE_CONFIG).toEqual({ totalBlocks: 18, certificateThreshold: 18 });
    expect(QUIZ_PASSING_SCORE).toBe(3);
  });
});

describe('trust-boundary validation', () => {
  it('accepts only supported difficulties and modes', () => {
    expect(difficultySchema.safeParse('easy').success).toBe(true);
    expect(difficultySchema.safeParse('elite').success).toBe(false);
    expect(gameModeSchema.safeParse('elite').success).toBe(true);
    expect(gameModeSchema.safeParse('admin').success).toBe(false);
  });

  it('normalizes valid usernames and rejects reserved names', () => {
    expect(reservedUsernameSchema.parse('  puller_01 ')).toBe('puller_01');
    expect(reservedUsernameSchema.safeParse('admin').success).toBe(false);
    expect(reservedUsernameSchema.safeParse('Nope!').success).toBe(false);
  });

  it('rejects inconsistent quiz evidence', () => {
    expect(quizAttemptSchema.safeParse({ topic_id: 'topic-1', answers: [{ questionId: 'q1', selectedIndex: 0, correct: true, responseTimeMs: 100 }], correctCount: 2, totalQuestions: 1, totalTimeMs: 100 }).success).toBe(false);
  });
});
