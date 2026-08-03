import type { Word } from '@/components/game/types';
import { seededPick, seededShuffle } from '@/lib/seeded-random';

export interface MCQ {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

function buildOption(
  correct: string,
  wrongs: string[],
  seed: string,
): { options: string[]; correctIndex: number } {
  const options = seededShuffle([correct, ...wrongs.slice(0, 3)], seed);
  return { options, correctIndex: options.indexOf(correct) };
}

/**
 * Deterministic quiz generation from word + pool + seed.
 * Same inputs always produce the same options order and correctIndex.
 */
export function generateQuestions(word: Word, pool: Word[], seed: string): MCQ[] {
  const others = pool.filter((w) => w.id !== word.id);
  const base = `${seed}:${word.id}`;

  const q1: MCQ = (() => {
    const { options, correctIndex } = buildOption(word.definition, word.distractors, `${base}:q-def`);
    return {
      id: 'q-def',
      prompt: `What does **${word.term}** mean?`,
      options,
      correctIndex,
    };
  })();

  const q2: MCQ = (() => {
    const cats = [...new Set(others.map((w) => w.category))].filter((c) => c !== word.category);
    const padded = cats.length >= 3 ? cats : [...cats, ...cats, ...cats];
    const wrongs = seededPick(padded, 3, `${base}:q-cat-wrongs`);
    const { options, correctIndex } = buildOption(word.category, wrongs, `${base}:q-cat`);
    return {
      id: 'q-cat',
      prompt: `Which category does **${word.term}** belong to?`,
      options,
      correctIndex,
    };
  })();

  const q3: MCQ = (() => {
    const wrongs = seededPick(others, 3, `${base}:q-use-wrongs`).map((w) => w.useCase);
    const { options, correctIndex } = buildOption(word.useCase, wrongs, `${base}:q-use`);
    return {
      id: 'q-use',
      prompt: `Which scenario shows **${word.term}** in action?`,
      options,
      correctIndex,
    };
  })();

  const q4: MCQ = (() => {
    const wrongs = seededPick(others, 3, `${base}:q-trench-wrongs`).map((w) => w.term);
    const { options, correctIndex } = buildOption(word.term, wrongs, `${base}:q-trench`);
    return {
      id: 'q-trench',
      prompt: `Spot the term: *"${word.trenchExample}"*`,
      options,
      correctIndex,
    };
  })();

  return [q1, q2, q3, q4];
}
