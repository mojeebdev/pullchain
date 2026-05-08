import type { Word } from '@/lib/words/easy';

export interface TowerBlock {
  id: string;
  word: Word;
  row: number;      // 0 = base row, highest = top of tower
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

/**
 * Initialise the tower from a word array.
 * wordCount should be a multiple of 3 for clean rows.
 * Row 0 = base, highest row = top.
 */
export function buildTower(words: Word[], wordCount = 18): TowerBlock[] {
  return words.slice(0, wordCount).map((word, i) => ({
    id: `block-${word.id}`,
    word,
    row: Math.floor(i / 3),
    col: (i % 3) as 0 | 1 | 2,
    isPulled: false,
  }));
}
