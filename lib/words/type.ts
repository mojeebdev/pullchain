
export type Difficulty = 'easy' | 'medium' | 'hard' | 'elite';

export interface Word {
  id: string;
  term: string;
  category: string;
  definition: string;
  useCase: string;
  trenchExample: string;
  difficulty: Difficulty;
  distractors: [string, string, string];
}

export interface SlangWord {
  id: string;
  slang: string;
  origin: string;
  definition: string;
  example: string;
  vibe: 'bullish' | 'bearish' | 'neutral' | 'chaotic';
  difficulty: 'elite';
  distractors: [string, string, string];
}