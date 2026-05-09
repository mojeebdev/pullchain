import type { Word } from '@/components/game/types';

export interface MCQ {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

function pickRandom<T>(arr: T[], n: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildOption(
  correct: string,
  wrongs: string[]
): { options: string[]; correctIndex: number } {
  const options = shuffle([correct, ...wrongs.slice(0, 3)]);
  return { options, correctIndex: options.indexOf(correct) };
}

/**
 * Generates 5 MCQs for a given word using the word pool for distractors.
 * Covers: definition, category, use-case, trench quote identification, term reverse-lookup.
 * Works across all difficulty tiers — easy, medium, hard.
 */
export function generateQuestions(word: Word, pool: Word[]): MCQ[] {
  const others = pool.filter(w => w.id !== word.id);

  // Q1 — Definition: "What does X mean?"
  const q1: MCQ = (() => {
    const { options, correctIndex } = buildOption(word.definition, word.distractors);
    return {
      id: 'q-def',
      prompt: `What does **${word.term}** mean?`,
      options,
      correctIndex,
    };
  })();

  // Q2 — Category: "Which category does X belong to?"
  const q2: MCQ = (() => {
    const cats = [...new Set(others.map(w => w.category))].filter(c => c !== word.category);
    const wrongs = pickRandom(cats.length >= 3 ? cats : [...cats, ...cats, ...cats], 3);
    const { options, correctIndex } = buildOption(word.category, wrongs);
    return {
      id: 'q-cat',
      prompt: `Which category does **${word.term}** belong to?`,
      options,
      correctIndex,
    };
  })();

  // Q3 — Use-case: "Which scenario shows X in action?"
  const q3: MCQ = (() => {
    const wrongs = pickRandom(others, 3).map(w => w.useCase);
    const { options, correctIndex } = buildOption(word.useCase, wrongs);
    return {
      id: 'q-use',
      prompt: `Which scenario shows **${word.term}** in action?`,
      options,
      correctIndex,
    };
  })();

  // Q4 — Trench quote: "Which term fits this trench example?"
  const q4: MCQ = (() => {
    const wrongs = pickRandom(others, 3).map(w => w.term);
    const { options, correctIndex } = buildOption(word.term, wrongs);
    return {
      id: 'q-trench',
      prompt: `Spot the term: *"${word.trenchExample}"*`,
      options,
      correctIndex,
    };
  })();

  // Q5 — Reverse lookup: given the definition, pick the correct term
  const q5: MCQ = (() => {
    const wrongs = pickRandom(others, 3).map(w => w.term);
    const { options, correctIndex } = buildOption(word.term, wrongs);
    return {
      id: 'q-rev',
      prompt: `Which term fits this definition? *"${word.definition}"*`,
      options,
      correctIndex,
    };
  })();

  return [q1, q2, q3, q4, q5];
}