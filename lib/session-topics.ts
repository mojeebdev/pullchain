import type { Difficulty, GameMode } from './game-config';
import { totalBlocksFor } from './game-config';
import { seededPick } from './seeded-random';
import { easyWords } from './words/easy';
import { mediumWords } from './words/medium';
import { hardWords } from './words/hard';
import { slangWords } from './words/slang';
import type { Word, SlangWord } from './words/types';

export function slangToWord(s: SlangWord): Word {
  return {
    id: s.id,
    term: s.slang,
    category: 'Slang',
    definition: s.definition,
    useCase: s.origin,
    trenchExample: s.example,
    difficulty: 'elite',
    distractors: s.distractors,
  };
}

export function wordPoolFor(mode: GameMode, difficulty: Difficulty): Word[] {
  if (mode === 'elite') return slangWords.map(slangToWord);
  if (difficulty === 'medium') return mediumWords as unknown as Word[];
  if (difficulty === 'hard') return hardWords as unknown as Word[];
  return easyWords as Word[];
}

export function pickTopicIds(mode: GameMode, difficulty: Difficulty, seed: string): string[] {
  const pool = wordPoolFor(mode, difficulty);
  const count = totalBlocksFor(mode, difficulty);
  return seededPick(pool, count, `topics:${seed}`).map((w) => w.id);
}

export function wordsFromTopicIds(
  mode: GameMode,
  difficulty: Difficulty,
  topicIds: readonly string[],
): Word[] {
  const byId = new Map(wordPoolFor(mode, difficulty).map((w) => [w.id, w]));
  return topicIds.map((id) => byId.get(id)).filter((w): w is Word => Boolean(w));
}

export function findWord(
  mode: GameMode,
  difficulty: Difficulty,
  topicId: string,
): Word | undefined {
  return wordPoolFor(mode, difficulty).find((w) => w.id === topicId);
}
