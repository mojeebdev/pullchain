import {
  completionThreshold,
  INITIAL_STABILITY,
  isDangerousPull,
  MAX_LIVES,
  shouldLoseLife,
  stabilityDamage,
  type Difficulty,
  type GameMode,
} from './game-config';

export interface SessionLike {
  difficulty: Difficulty;
  mode: GameMode;
  seed: string;
  topic_ids: string[];
  lives: number;
  stability: number;
  score: number;
  streak: number;
  best_streak: number;
  words_seen: string[];
  status: 'active' | 'completed' | 'failed';
}

export interface AttemptResult {
  lives: number;
  stability: number;
  score: number;
  streak: number;
  best_streak: number;
  words_seen: string[];
  status: 'active' | 'completed' | 'failed';
  ended: boolean;
  dangerous: boolean;
}

/**
 * Authoritative next session state after a scored quiz attempt.
 * Does not trust browser lives/score/stability/completion.
 */
export function applyAttemptToSession(
  session: SessionLike,
  topicId: string,
  correctCount: number,
  passed: boolean,
): AttemptResult {
  const words_seen = session.words_seen.includes(topicId)
    ? [...session.words_seen]
    : [...session.words_seen, topicId];

  const dangerous = isDangerousPull(session.topic_ids, session.words_seen, topicId);
  const damage = stabilityDamage(correctCount, dangerous);
  const lives = shouldLoseLife(correctCount)
    ? Math.max(0, session.lives - 1)
    : session.lives;
  const stability = Math.max(0, session.stability - damage);
  const score = session.score + correctCount;
  const streak = passed ? session.streak + 1 : 0;
  const best_streak = passed
    ? Math.max(session.best_streak, session.streak + 1)
    : session.best_streak;

  const threshold = completionThreshold(session.mode, session.difficulty);
  const collapsed = lives <= 0 || stability <= 0;
  const cleared = words_seen.length >= threshold;

  let status: 'active' | 'completed' | 'failed' = 'active';
  if (collapsed) status = 'failed';
  else if (cleared) status = 'completed';

  return {
    lives,
    stability,
    score,
    streak,
    best_streak,
    words_seen,
    status,
    ended: status !== 'active',
    dangerous,
  };
}

export function resumeSnapshot(session: SessionLike) {
  return {
    seed: session.seed,
    topic_ids: session.topic_ids,
    lives: session.lives,
    stability: session.stability,
    score: session.score,
    streak: session.streak,
    best_streak: session.best_streak,
    words_seen: session.words_seen,
    status: session.status,
    pulledCount: session.words_seen.length,
  };
}

export function freshSessionDefaults() {
  return {
    lives: MAX_LIVES,
    stability: INITIAL_STABILITY,
    score: 0,
    streak: 0,
    best_streak: 0,
    words_seen: [] as string[],
    status: 'active' as const,
  };
}
