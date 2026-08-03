import type { Word } from '@/lib/words/types';

export type { Word };

export interface TowerBlock {
  id: string;
  word: Word;
  row: number;
  col: 0 | 1 | 2;
  isPulled: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

export type GamePhase = 'idle' | 'selecting' | 'topic' | 'quiz' | 'result';
export type Difficulty = 'easy' | 'medium' | 'hard';

export function buildTower(words: Word[], wordCount = 36): TowerBlock[] {
  return words.slice(0, wordCount).map((word, i) => ({
    id: `block-${word.id}`,
    word,
    row: Math.floor(i / 3),
    col: (i % 3) as 0 | 1 | 2,
    isPulled: false,
  }));
}

/** Mark blocks as pulled from authoritative words_seen. */
export function applyPulledState(
  blocks: TowerBlock[],
  wordsSeen: readonly string[],
): TowerBlock[] {
  const pulled = new Set(wordsSeen);
  return blocks.map((b) => ({
    ...b,
    isPulled: pulled.has(b.word.id),
  }));
}
