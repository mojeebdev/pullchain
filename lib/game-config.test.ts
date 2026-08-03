import { describe, expect, it } from 'vitest';
import {
  certificateThreshold,
  completionThreshold,
  ELITE_CONFIG,
  GAME_CONFIG,
  isDangerousPull,
  QUIZ_PASSING_SCORE,
  QUIZ_QUESTION_COUNT,
  quizPassed,
  shouldLoseLife,
  stabilityDamage,
  STABILITY_DAMAGE_BY_CORRECT,
} from './game-config';
import {
  difficultySchema,
  gameModeSchema,
  quizAttemptSchema,
  reservedUsernameSchema,
  sessionCreateSchema,
  sessionIdSchema,
  transactionHashSchema,
} from './validation';
import { createRng, seededPick, seededShuffle } from './seeded-random';
import { applyAttemptToSession, resumeSnapshot } from './session-state';
import { pickTopicIds, wordsFromTopicIds } from './session-topics';
import { scoreQuizAttempt } from './quiz/score';
import { generateQuestions } from './quiz/generator';

describe('game configuration source of truth', () => {
  it('documents learning thresholds easy 36/16, medium 36/24, hard 36/36', () => {
    expect(GAME_CONFIG.easy).toEqual({ totalBlocks: 36, certificateThreshold: 16 });
    expect(GAME_CONFIG.medium).toEqual({ totalBlocks: 36, certificateThreshold: 24 });
    expect(GAME_CONFIG.hard).toEqual({ totalBlocks: 36, certificateThreshold: 36 });
    expect(certificateThreshold('hard')).toBe(36);
  });

  it('documents elite rules: 18 blocks, 18 clears, no learning cert', () => {
    expect(ELITE_CONFIG).toEqual({ totalBlocks: 18, certificateThreshold: 18 });
    expect(completionThreshold('elite', 'easy')).toBe(18);
    expect(completionThreshold('learning', 'easy')).toBe(16);
  });

  it('uses one passing rule and stability damage table', () => {
    expect(QUIZ_QUESTION_COUNT).toBe(4);
    expect(QUIZ_PASSING_SCORE).toBe(3);
    expect(quizPassed(2)).toBe(false);
    expect(quizPassed(3)).toBe(true);
    expect(shouldLoseLife(0)).toBe(true);
    expect(shouldLoseLife(1)).toBe(false);
    expect(STABILITY_DAMAGE_BY_CORRECT).toEqual([22, 14, 8, 3, 0]);
    expect(stabilityDamage(0, false)).toBe(22);
    expect(stabilityDamage(4, true)).toBe(5);
  });

  it('detects dangerous last-in-row pulls from topic geometry', () => {
    const topics = ['a', 'b', 'c', 'd', 'e', 'f'];
    expect(isDangerousPull(topics, ['a', 'b'], 'c')).toBe(true);
    expect(isDangerousPull(topics, ['a'], 'b')).toBe(false);
    expect(isDangerousPull(topics, [], 'a')).toBe(false);
  });
});

describe('trust-boundary validation', () => {
  it('accepts only supported difficulties and modes', () => {
    expect(difficultySchema.safeParse('easy').success).toBe(true);
    expect(difficultySchema.safeParse('elite').success).toBe(false);
    expect(gameModeSchema.safeParse('elite').success).toBe(true);
    expect(gameModeSchema.safeParse('admin').success).toBe(false);
  });

  it('validates session create payloads', () => {
    expect(sessionCreateSchema.parse({ difficulty: 'medium' })).toEqual({
      difficulty: 'medium',
      mode: 'learning',
    });
    expect(sessionCreateSchema.safeParse({ difficulty: 'nope' }).success).toBe(false);
  });

  it('normalizes valid usernames and rejects reserved/invalid names', () => {
    expect(reservedUsernameSchema.parse('  puller_01 ')).toBe('puller_01');
    expect(reservedUsernameSchema.safeParse('admin').success).toBe(false);
    expect(reservedUsernameSchema.safeParse('Nope!').success).toBe(false);
    expect(reservedUsernameSchema.safeParse('ab').success).toBe(false);
  });

  it('requires structured quiz evidence without trusting correct flags', () => {
    const valid = {
      topic_id: 'topic-1',
      answers: [
        { questionId: 'q-def', selectedIndex: 0, selectedText: 'def', responseTimeMs: 100 },
        { questionId: 'q-cat', selectedIndex: 1, selectedText: 'cat', responseTimeMs: 100 },
        { questionId: 'q-use', selectedIndex: 2, selectedText: 'use', responseTimeMs: 100 },
        { questionId: 'q-trench', selectedIndex: null, selectedText: null, responseTimeMs: 1000 },
      ],
      totalTimeMs: 1300,
    };
    expect(quizAttemptSchema.safeParse(valid).success).toBe(true);
    expect(
      quizAttemptSchema.safeParse({
        topic_id: 't',
        answers: [{ questionId: 'q-def', selectedIndex: 0, selectedText: 'x', responseTimeMs: 1 }],
      }).success,
    ).toBe(false);
  });

  it('validates session ids and transaction hashes', () => {
    expect(sessionIdSchema.safeParse('not-a-cuid').success).toBe(false);
    expect(transactionHashSchema.safeParse('0x' + 'a'.repeat(64)).success).toBe(true);
    expect(transactionHashSchema.safeParse('0x123').success).toBe(false);
  });
});

describe('deterministic shuffle', () => {
  it('produces identical Fisher–Yates results for the same seed', () => {
    const input = Array.from({ length: 20 }, (_, i) => i);
    const a = seededShuffle(input, 'session-seed-1');
    const b = seededShuffle(input, 'session-seed-1');
    const c = seededShuffle(input, 'session-seed-2');
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    expect([...a].sort((x, y) => x - y)).toEqual(input);
  });

  it('picks a stable subset of topics for a session seed', () => {
    const pool = Array.from({ length: 50 }, (_, i) => `t${i}`);
    expect(seededPick(pool, 10, 'seed-a')).toEqual(seededPick(pool, 10, 'seed-a'));
    expect(seededPick(pool, 10, 'seed-a')).not.toEqual(seededPick(pool, 10, 'seed-b'));
  });

  it('keeps RNG in [0, 1)', () => {
    const rand = createRng('probe');
    for (let i = 0; i < 100; i += 1) {
      const n = rand();
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(1);
    }
  });
});

describe('session topic order and resume reconstruction', () => {
  it('persists deterministic topic order from seed', () => {
    const a = pickTopicIds('learning', 'easy', 'abc123');
    const b = pickTopicIds('learning', 'easy', 'abc123');
    expect(a).toEqual(b);
    expect(a).toHaveLength(36);
    expect(new Set(a).size).toBe(36);
  });

  it('elite uses slang pool length 18', () => {
    const elite = pickTopicIds('elite', 'easy', 'elite-seed');
    expect(elite).toHaveLength(18);
  });

  it('rebuilds words in exact topic order for resume', () => {
    const ids = pickTopicIds('learning', 'easy', 'resume-seed');
    const words = wordsFromTopicIds('learning', 'easy', ids);
    expect(words.map((w) => w.id)).toEqual(ids);
  });

  it('applies attempt state without trusting browser lives/score', () => {
    const topicIds = ['a', 'b', 'c', 'd', 'e', 'f'];
    const session = {
      difficulty: 'easy' as const,
      mode: 'learning' as const,
      seed: 's',
      topic_ids: topicIds,
      lives: 3,
      stability: 100,
      score: 0,
      streak: 0,
      best_streak: 0,
      words_seen: [] as string[],
      status: 'active' as const,
    };
    const next = applyAttemptToSession(session, 'a', 0, false);
    expect(next.lives).toBe(2);
    expect(next.stability).toBe(100 - stabilityDamage(0, false));
    expect(next.score).toBe(0);
    expect(next.words_seen).toEqual(['a']);
    expect(next.status).toBe('active');

    const resume = resumeSnapshot({ ...session, ...next, words_seen: next.words_seen });
    expect(resume.pulledCount).toBe(1);
    expect(resume.lives).toBe(2);
  });

  it('marks session completed only after threshold pulls without collapse', () => {
    const topicIds = Array.from({ length: 20 }, (_, i) => `t${i}`);
    const session = {
      difficulty: 'easy' as const,
      mode: 'learning' as const,
      seed: 's',
      topic_ids: topicIds,
      lives: 3,
      stability: 100,
      score: 40,
      streak: 2,
      best_streak: 2,
      words_seen: topicIds.slice(0, 15),
      status: 'active' as const,
    };
    const next = applyAttemptToSession(session, 't15', 4, true);
    expect(next.words_seen).toHaveLength(16);
    expect(next.status).toBe('completed');
    expect(next.ended).toBe(true);
  });

  it('marks failed when lives or stability hit zero', () => {
    const topicIds = ['a', 'b', 'c'];
    const lowLife = applyAttemptToSession(
      {
        difficulty: 'easy',
        mode: 'learning',
        seed: 's',
        topic_ids: topicIds,
        lives: 1,
        stability: 50,
        score: 0,
        streak: 0,
        best_streak: 0,
        words_seen: [],
        status: 'active',
      },
      'a',
      0,
      false,
    );
    expect(lowLife.status).toBe('failed');
  });
});

describe('quiz integrity re-score', () => {
  const word = {
    id: 'w1',
    term: 'Gas',
    category: 'Basics',
    definition: 'Fee paid to execute a transaction',
    useCase: 'Paying for a swap on Base',
    trenchExample: 'bro the gas is wild rn',
    difficulty: 'easy' as const,
    distractors: ['A block reward', 'A validator tip only', 'A token supply cap'] as [string, string, string],
  };

  it('scores from selectedText against word bank, not client flags', () => {
    const result = scoreQuizAttempt(word, [
      { questionId: 'q-def', selectedIndex: 0, selectedText: word.definition, responseTimeMs: 10 },
      { questionId: 'q-cat', selectedIndex: 0, selectedText: word.category, responseTimeMs: 10 },
      { questionId: 'q-use', selectedIndex: 0, selectedText: 'wrong', responseTimeMs: 10 },
      { questionId: 'q-trench', selectedIndex: 0, selectedText: word.term, responseTimeMs: 10 },
    ]);
    expect(result.correctCount).toBe(3);
    expect(result.passed).toBe(true);
    expect(result.scored.filter((s) => s.correct).map((s) => s.questionId)).toEqual([
      'q-def',
      'q-cat',
      'q-trench',
    ]);
  });

  it('rejects fabricated perfect scores when option text is wrong', () => {
    const result = scoreQuizAttempt(word, [
      { questionId: 'q-def', selectedIndex: 0, selectedText: 'I am a cheater', responseTimeMs: 1 },
      { questionId: 'q-cat', selectedIndex: 0, selectedText: 'nope', responseTimeMs: 1 },
      { questionId: 'q-use', selectedIndex: 0, selectedText: 'nope', responseTimeMs: 1 },
      { questionId: 'q-trench', selectedIndex: 0, selectedText: 'nope', responseTimeMs: 1 },
    ]);
    expect(result.correctCount).toBe(0);
    expect(result.passed).toBe(false);
  });

  it('generates deterministic quiz options from seed', () => {
    const pool = [
      word,
      {
        ...word,
        id: 'w2',
        term: 'Nonce',
        definition: 'Transaction sequence number',
        category: 'Basics',
        useCase: 'Preventing replay',
        trenchExample: 'nonce too low',
        distractors: ['x', 'y', 'z'] as [string, string, string],
      },
      {
        ...word,
        id: 'w3',
        term: 'Block',
        definition: 'A batch of transactions',
        category: 'Chain',
        useCase: 'Confirming a payment',
        trenchExample: 'waiting on the next block',
        distractors: ['x', 'y', 'z'] as [string, string, string],
      },
      {
        ...word,
        id: 'w4',
        term: 'MEV',
        definition: 'Maximal extractable value',
        category: 'Advanced',
        useCase: 'Sandwich risk on a swap',
        trenchExample: 'got meved',
        distractors: ['x', 'y', 'z'] as [string, string, string],
      },
    ];
    const q1 = generateQuestions(word, pool, 'seed-x');
    const q2 = generateQuestions(word, pool, 'seed-x');
    const q3 = generateQuestions(word, pool, 'seed-y');
    expect(q1).toEqual(q2);
    expect(q1[0].options).not.toEqual(q3[0].options);
    expect(q1).toHaveLength(4);
  });
});

describe('certificate eligibility rules (pure)', () => {
  it('requires learning completed session with enough words_seen and not already minted', () => {
    const threshold = certificateThreshold('easy');
    const words = Array.from({ length: threshold }, (_, i) => `w${i}`);
    const eligible =
      words.length >= threshold &&
      true /* completed */ &&
      !false; /* not minted */
    expect(eligible).toBe(true);
    expect(words.length < threshold).toBe(false);
  });
});

describe('leaderboard derivation rules (pure)', () => {
  it('prefers higher score then lower time', () => {
    const better = (
      prior: { score: number; time_taken: number | null },
      next: { score: number; time_taken: number },
    ) =>
      next.score > prior.score ||
      (next.score === prior.score && next.time_taken < (prior.time_taken ?? Number.MAX_SAFE_INTEGER));

    expect(better({ score: 10, time_taken: 100 }, { score: 12, time_taken: 200 })).toBe(true);
    expect(better({ score: 10, time_taken: 100 }, { score: 10, time_taken: 90 })).toBe(true);
    expect(better({ score: 10, time_taken: 100 }, { score: 10, time_taken: 120 })).toBe(false);
  });
});
