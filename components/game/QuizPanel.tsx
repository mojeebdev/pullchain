'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import type { Word } from '@/lib/words/easy';
import { QuizQuestion } from '@/components/game/types';

// ─── Question generator ──────────────────────────────────────────────────────

function pickRandom<T>(arr: T[], n: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

function withShuffledOptions(
  correct: string,
  wrongs: string[]
): { options: string[]; correctIndex: number } {
  const all = [correct, ...wrongs.slice(0, 3)].sort(() => Math.random() - 0.5);
  return { options: all, correctIndex: all.indexOf(correct) };
}

function buildQuestions(word: Word, allWords: Word[]): QuizQuestion[] {
  const pool = allWords.filter((w) => w.id !== word.id);

  // Q1 — "What does X mean?" uses the word's own built-in distractors
  const q1 = (() => {
    const { options, correctIndex } = withShuffledOptions(word.definition, word.distractors);
    return { id: 'q-def', prompt: `What does **${word.term}** mean?`, options, correctIndex };
  })();

  // Q2 — Category recognition using categories from the pool
  const q2 = (() => {
    const cats = [...new Set(pool.map((w) => w.category))].filter((c) => c !== word.category);
    const wrongs = pickRandom(cats.length >= 3 ? cats : [...cats, ...cats, ...cats], 3);
    const { options, correctIndex } = withShuffledOptions(word.category, wrongs);
    return { id: 'q-cat', prompt: `Which category is **${word.term}** in?`, options, correctIndex };
  })();

  // Q3 — Use case: spot the real scenario from pool useCases as distractors
  const q3 = (() => {
    const wrongs = pickRandom(pool, 3).map((w) => w.useCase);
    const { options, correctIndex } = withShuffledOptions(word.useCase, wrongs);
    return { id: 'q-use', prompt: `Which scenario shows **${word.term}** in action?`, options, correctIndex };
  })();

  // Q4 — Trench identification: which term matches the street quote?
  const q4 = (() => {
    const wrongs = pickRandom(pool, 3).map((w) => w.term);
    const { options, correctIndex } = withShuffledOptions(word.term, wrongs);
    return {
      id: 'q-trench',
      prompt: `Spot the term: *"${word.trenchExample}"*`,
      options,
      correctIndex,
    };
  })();

  return [q1, q2, q3, q4];
}

// ─── Prompt renderer (handles **bold** and *italic* markers) ─────────────────

function RichPrompt({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**'))
          return <strong key={i} className="text-yellow-300 font-bold">{part.slice(2, -2)}</strong>;
        if (part.startsWith('*') && part.endsWith('*'))
          return <span key={i} className="text-white/60 italic">{part.slice(1, -1)}</span>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

interface QuizPanelProps {
  word: Word;
  allWords: Word[];
  /** Called with (correctCount, totalQuestions) when quiz ends. */
  onComplete: (correct: number, total: number) => void;
}

export default function QuizPanel({ word, allWords, onComplete }: QuizPanelProps) {
  // Questions are memoised so randomisation is stable across re-renders
  const questions = useMemo(() => buildQuestions(word, allWords), [word, allWords]);

  const [qIndex, setQIndex]   = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore]     = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[qIndex];

  function handleSelect(idx: number) {
    if (selected !== null) return;
    const correct = idx === current.correctIndex;
    setSelected(idx);
    if (correct) setScore((s) => s + 1);

    // Short pause so user can see the result, then advance
    setTimeout(() => {
      if (qIndex + 1 < questions.length) {
        setQIndex((i) => i + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1100);
  }

  // ── Result screen ──
  if (finished) {
    const pct     = Math.round((score / questions.length) * 100);
    const perfect = score === questions.length;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        className="w-full max-w-sm rounded-2xl bg-[#0D0D14] border border-purple-500/20 p-6 text-center space-y-4 shadow-[0_0_48px_rgba(124,58,237,0.10)]"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: 'spring', damping: 14 }}
          className={`text-6xl font-display font-bold tracking-tight ${perfect ? 'text-yellow-400' : 'text-white'}`}
        >
          {pct}%
        </motion.div>

        <p className="text-white/50 text-sm">
          {score} / {questions.length} correct{' — '}
          <strong className="text-white">{word.term}</strong>
        </p>

        {perfect && (
          <p className="text-yellow-400/70 text-[11px] font-mono uppercase tracking-widest">
            Perfect — WAGMI 🔥
          </p>
        )}

        <button
          onClick={() => onComplete(score, questions.length)}
          className="mt-1 w-full py-3 rounded-xl bg-purple-500 hover:bg-purple-500/85 active:scale-[0.98] text-white font-semibold text-sm transition-all duration-150 shadow-[0_0_20px_rgba(124,58,237,0.22)]"
        >
          Continue
        </button>
      </motion.div>
    );
  }

  // ── Quiz screen ──
  return (
    <div className="w-full max-w-sm space-y-3">
      {/* Progress dots */}
      <div className="flex items-center gap-1.5">
        {questions.map((q, i) => (
          <div
            key={q.id}
            className={[
              'h-1 flex-1 rounded-full transition-all duration-400',
              i < qIndex  ? 'bg-purple-500'   :
              i === qIndex ? 'bg-yellow-400'  :
                             'bg-white/[0.08]',
            ].join(' ')}
          />
        ))}
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl bg-[#0D0D14] border border-purple-500/20 p-5 shadow-[0_0_48px_rgba(124,58,237,0.10)]"
        >
          <p className="text-[11px] font-mono text-white/25 uppercase tracking-widest mb-2">
            Question {qIndex + 1} of {questions.length}
          </p>

          <p className="text-sm text-white/90 leading-relaxed mb-5">
            <RichPrompt text={current.prompt} />
          </p>

          <div className="space-y-2">
            {current.options.map((option, idx) => {
              const isSelected = selected === idx;
              const isAnswer   = selected !== null && idx === current.correctIndex;
              const isWrong    = isSelected && !isAnswer;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={selected !== null}
                  className={[
                    'w-full text-left px-4 py-3 rounded-xl text-sm border',
                    'transition-all duration-200 disabled:cursor-default',
                    isAnswer ? 'border-green-400/50 bg-green-400/10 text-green-300'     :
                    isWrong  ? 'border-red-400/50   bg-red-400/10   text-red-300'       :
                    selected === null
                      ? 'border-white/[0.08] bg-white/[0.02] text-white/75 hover:border-purple-400/40 hover:bg-purple-500/[0.08]'
                      : 'border-white/[0.05] bg-white/[0.01] text-white/25',
                  ].join(' ')}
                >
                  <span className="mr-3 font-mono text-[11px] text-white/25">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
