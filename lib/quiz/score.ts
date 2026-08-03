import type { Word } from '@/lib/words/types';
import { QUIZ_QUESTION_COUNT, quizPassed } from '@/lib/game-config';

export const QUIZ_QUESTION_IDS = ['q-def', 'q-cat', 'q-use', 'q-trench'] as const;
export type QuizQuestionId = (typeof QUIZ_QUESTION_IDS)[number];

export interface ClientAnswerEvidence {
  questionId: string;
  selectedIndex: number | null;
  /** Exact option text the player chose (required for server re-score). */
  selectedText: string | null;
  responseTimeMs: number;
}

export interface ScoredAnswer {
  questionId: string;
  selectedIndex: number | null;
  selectedText: string | null;
  responseTimeMs: number;
  correct: boolean;
  expectedText: string;
}

const expectedAnswer = (word: Word, questionId: string): string | null => {
  switch (questionId) {
    case 'q-def':
      return word.definition;
    case 'q-cat':
      return word.category;
    case 'q-use':
      return word.useCase;
    case 'q-trench':
      return word.term;
    case 'q-rev':
      return word.term;
    default:
      return null;
  }
};

/**
 * Re-score a quiz from word-bank ground truth and the selected option text.
 * Ignores any client-provided `correct` flags or correctCount.
 */
export function scoreQuizAttempt(
  word: Word,
  answers: ClientAnswerEvidence[],
): { scored: ScoredAnswer[]; correctCount: number; totalQuestions: number; passed: boolean } {
  const byId = new Map<string, ClientAnswerEvidence>();
  for (const answer of answers) {
    if (!byId.has(answer.questionId)) byId.set(answer.questionId, answer);
  }

  const scored: ScoredAnswer[] = QUIZ_QUESTION_IDS.map((questionId) => {
    const evidence = byId.get(questionId);
    const expected = expectedAnswer(word, questionId) ?? '';
    const selectedText = evidence?.selectedText ?? null;
    const correct =
      selectedText !== null &&
      selectedText.length > 0 &&
      selectedText === expected;
    return {
      questionId,
      selectedIndex: evidence?.selectedIndex ?? null,
      selectedText,
      responseTimeMs: evidence?.responseTimeMs ?? 0,
      correct,
      expectedText: expected,
    };
  });

  const correctCount = scored.filter((a) => a.correct).length;
  return {
    scored,
    correctCount,
    totalQuestions: QUIZ_QUESTION_COUNT,
    passed: quizPassed(correctCount),
  };
}
