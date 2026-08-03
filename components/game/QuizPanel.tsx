'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo, useEffect, useRef } from 'react';
import type { Word } from '@/lib/words/types';
import { QuizQuestion } from '@/components/game/types';

const TIMER_SECONDS = 15;

function pickRandom<T>(arr: T[], n: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

function withShuffledOptions(correct: string, wrongs: string[]): { options: string[]; correctIndex: number } {
  const all = [correct, ...wrongs.slice(0, 3)].sort(() => Math.random() - 0.5);
  return { options: all, correctIndex: all.indexOf(correct) };
}

function buildQuestions(word: Word, allWords: Word[]): QuizQuestion[] {
  const pool = allWords.filter(w => w.id !== word.id);

  const q1 = (() => {
    const { options, correctIndex } = withShuffledOptions(word.definition, word.distractors);
    return { id: 'q-def', prompt: `What does **${word.term}** mean?`, options, correctIndex };
  })();

  const q2 = (() => {
    const cats = [...new Set(pool.map(w => w.category))].filter(c => c !== word.category);
    const wrongs = pickRandom(cats.length >= 3 ? cats : [...cats, ...cats, ...cats], 3);
    const { options, correctIndex } = withShuffledOptions(word.category, wrongs);
    return { id: 'q-cat', prompt: `Which category is **${word.term}** in?`, options, correctIndex };
  })();

  const q3 = (() => {
    const wrongs = pickRandom(pool, 3).map(w => w.useCase);
    const { options, correctIndex } = withShuffledOptions(word.useCase, wrongs);
    return { id: 'q-use', prompt: `Which scenario shows **${word.term}** in action?`, options, correctIndex };
  })();

  const q4 = (() => {
    const wrongs = pickRandom(pool, 3).map(w => w.term);
    const { options, correctIndex } = withShuffledOptions(word.term, wrongs);
    return { id: 'q-trench', prompt: `Spot the term: *"${word.trenchExample}"*`, options, correctIndex };
  })();

  return [q1, q2, q3, q4];
}

function RichPrompt({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**'))
          return <strong key={i} style={{ color: '#9D6FFF', fontWeight: 700 }}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('*') && part.endsWith('*'))
          return <em key={i} style={{ color: 'var(--ink-tertiary)' }}>{part.slice(1, -1)}</em>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

interface QuizPanelProps {
  word: Word;
  allWords: Word[];
  onComplete: (result: { correctCount: number; totalQuestions: number; totalTimeMs: number; answers: Array<{ questionId: string; selectedIndex: number | null; correct: boolean; responseTimeMs: number }> }) => void;
}

export default function QuizPanel({ word, allWords, onComplete }: QuizPanelProps) {
  const questions                     = useMemo(() => buildQuestions(word, allWords), [word, allWords]);
  const [qIndex,    setQIndex]        = useState(0);
  const [selected,  setSelected]      = useState<number | null>(null);
  const [score,     setScore]         = useState(0);
  const [finished,  setFinished]      = useState(false);
  const [timeLeft,  setTimeLeft]      = useState(TIMER_SECONDS);
  const [timedOut,  setTimedOut]      = useState(false);
  const [answers,   setAnswers]       = useState<Array<{ questionId: string; selectedIndex: number | null; correct: boolean; responseTimeMs: number }>>([]);
  const timerRef                      = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedAtRef                  = useRef(Date.now());

  const current = questions[qIndex];

  function clearTimer() {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }

  function advance(wasCorrect: boolean) {
    clearTimer();
    setTimeout(() => {
      if (qIndex + 1 < questions.length) {
        setQIndex(i => i + 1);
        setSelected(null);
        setTimedOut(false);
        setTimeLeft(TIMER_SECONDS);
        startedAtRef.current = Date.now();
      } else {
        setFinished(true);
      }
    }, 1100);
  }

  useEffect(() => {
    if (selected !== null || finished) return;
    setTimeLeft(TIMER_SECONDS);
    setTimedOut(false);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearTimer();
          setTimedOut(true);
          setSelected(-1);
          setAnswers((previous) => [...previous, { questionId: current.id, selectedIndex: null, correct: false, responseTimeMs: TIMER_SECONDS * 1000 }]);
          advance(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return clearTimer;
  }, [qIndex, finished]);

  function handleSelect(idx: number) {
    if (selected !== null) return;
    clearTimer();
    const correct = idx === current.correctIndex;
    setSelected(idx);
    setAnswers((previous) => [...previous, { questionId: current.id, selectedIndex: idx, correct, responseTimeMs: Date.now() - startedAtRef.current }]);
    if (correct) setScore(s => s + 1);
    advance(correct);
  }

  if (finished) {
    const pct     = Math.round((score / questions.length) * 100);
    const perfect = score === questions.length;
    const passed  = score >= 3;

    const shareText = encodeURIComponent(
      `Just learned "${word.term}" on PullChain ⚡\n\n${word.definition.slice(0, 80)}...\n\nPull blocks. Master crypto.\npullchain.fun @PullChainFun`
    );

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        style={{ background: 'var(--void-02)', border: `1px solid ${passed ? 'rgba(157,111,255,0.3)' : 'rgba(255,59,92,0.3)'}`, padding: '32px 28px', textAlign: 'center', boxShadow: `0 0 40px ${passed ? 'rgba(124,58,237,0.12)' : 'rgba(255,59,92,0.08)'}` }}
      >
        <div style={{ fontFamily: 'var(--font-accent)', fontSize: 'clamp(56px, 10vw, 80px)', fontWeight: 900, letterSpacing: '-0.04em', color: perfect ? '#FACC15' : passed ? '#9D6FFF' : 'var(--red)', lineHeight: 1, marginBottom: '8px' }}>
          {pct}%
        </div>

        <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--ink-tertiary)', marginBottom: '4px', letterSpacing: '0.04em' }}>
          {score}/{questions.length} correct ·{' '}
          <span style={{ color: 'var(--ink-secondary)', fontWeight: 700 }}>{word.term}</span>
        </div>

        {perfect && (
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FACC15' }}>
            Perfect — WAGMI 🔥
          </div>
        )}

        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            onClick={() => onComplete({ correctCount: score, totalQuestions: questions.length, totalTimeMs: answers.reduce((sum, answer) => sum + answer.responseTimeMs, 0), answers })}
            style={{ width: '100%', padding: '14px', background: passed ? '#7C3AED' : 'var(--void-04)', color: 'white', fontFamily: 'var(--font-display)', fontSize: '13px', fontWeight: 600, letterSpacing: '-0.01em', border: 'none', cursor: 'pointer' }}
          >
            Continue →
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'block', width: '100%', padding: '12px', background: 'transparent', color: 'var(--ink-tertiary)', fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', border: '1px solid var(--void-05)', textDecoration: 'none', textAlign: 'center' }}
          >
            Share on X →
          </a>
        </div>
      </motion.div>
    );
  }

  const timerPct = (timeLeft / TIMER_SECONDS) * 100;
  const timerColor = timeLeft <= 5 ? '#FF3B5C' : timeLeft <= 10 ? '#FACC15' : '#9D6FFF';

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', gap: '3px' }}>
        {questions.map((q, i) => (
          <div key={q.id} style={{ flex: 1, height: '2px', background: i < qIndex ? '#7C3AED' : i === qIndex ? '#FACC15' : 'var(--void-05)', transition: 'background 0.3s' }} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.2 }}
          style={{ background: 'var(--void-02)', border: '1px solid var(--void-05)', padding: '20px 24px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '8px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-tertiary)' }}>
              Question {qIndex + 1} of {questions.length}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '48px', height: '3px', background: 'var(--void-05)', position: 'relative', overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: `${timerPct}%` }}
                  transition={{ duration: 0.3 }}
                  style={{ position: 'absolute', inset: '0 auto 0 0', height: '100%', background: timerColor }}
                />
              </div>
              <span style={{ fontFamily: 'var(--font-accent)', fontSize: '11px', fontWeight: 700, color: timerColor, minWidth: '16px', textAlign: 'right' }}>
                {timeLeft}
              </span>
            </div>
          </div>

          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(14px, 2.5vw, 18px)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--ink-primary)', lineHeight: 1.4, margin: '0 0 20px' }}>
            <RichPrompt text={current.prompt} />
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {current.options.map((option, idx) => {
              const isSelected = selected === idx;
              const isAnswer   = selected !== null && idx === current.correctIndex;
              const isWrong    = isSelected && !isAnswer;
              const showResult = selected !== null;
              const isTimeout  = timedOut && idx === current.correctIndex;

              let bg = 'var(--void-03)', borderColor = 'var(--void-05)', color = 'var(--ink-secondary)';

              if (showResult) {
                if (isAnswer || isTimeout) { bg = 'rgba(124,58,237,0.1)'; borderColor = 'rgba(124,58,237,0.4)'; color = '#9D6FFF'; }
                else if (isWrong) { bg = 'rgba(255,59,92,0.08)'; borderColor = 'rgba(255,59,92,0.35)'; color = 'var(--red)'; }
                else { color = 'var(--ink-tertiary)'; }
              }

              return (
                <motion.button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={selected !== null}
                  whileHover={selected === null ? { x: 4 } : undefined}
                  style={{ width: '100%', padding: '12px 16px', background: bg, border: `1px solid ${borderColor}`, color, fontFamily: 'var(--font-body)', fontSize: '11px', lineHeight: 1.7, textAlign: 'left', cursor: selected !== null ? 'default' : 'pointer', transition: 'all 0.18s', display: 'flex', alignItems: 'flex-start', gap: '10px', outline: 'none' }}
                >
                  <span style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 700, color: 'var(--void-07)', flexShrink: 0, marginTop: '1px' }}>
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  {option}
                </motion.button>
              );
            })}
          </div>

          {timedOut && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '10px', fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FF3B5C', textAlign: 'center' }}>
              ⏱ Time's up
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
