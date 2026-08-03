'use client';

import { useState, useEffect, useCallback, use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { motion, AnimatePresence } from 'framer-motion';
import { easyWords }   from '@/lib/words/easy';
import { mediumWords } from '@/lib/words/medium';
import { hardWords }   from '@/lib/words/hard';
import { generateQuestions, MCQ } from '@/lib/quiz/generator';
import type { Word } from '@/lib/words/types';

// ── TYPES ──────────────────────────────────────────────
type Difficulty = 'easy' | 'medium' | 'hard';
type QuizState  = 'intro' | 'question' | 'done';

const WORD_MAP: Record<Difficulty, Word[]> = {
  easy:   easyWords,
  medium: mediumWords,
  hard:   hardWords,
};

const PASS_THRESHOLD = 4; // 4/5 to pass
const QUESTION_TIME  = 30; // seconds per question

// ── PAGE ───────────────────────────────────────────────
export default function QuizPage({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const { topicId } = use(params);
  const router      = useRouter();
  const { getAccessToken } = usePrivy();
  const search      = useSearchParams();

  const difficulty = (search.get('difficulty') ?? 'easy') as Difficulty;
  const sessionId  = search.get('sessionId') ?? '';
  const returnPath = search.get('return') ?? `/learn/${difficulty}`;

  // ── FIND WORD ────────────────────────────────────────
  const wordList = WORD_MAP[difficulty];
  const word     = wordList.find(w => w.id === topicId);

  // ── STATE ────────────────────────────────────────────
  const [questions,  setQuestions]  = useState<MCQ[]>([]);
  const [current,    setCurrent]    = useState(0);
  const [selected,   setSelected]   = useState<number | null>(null);
  const [answers,    setAnswers]    = useState<number[]>([]);
  const [quizState,  setQuizState]  = useState<QuizState>('intro');
  const [timeLeft,   setTimeLeft]   = useState(QUESTION_TIME);
  const [startedAt,  setStartedAt]  = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // ── GENERATE QUESTIONS ───────────────────────────────
  useEffect(() => {
    if (!word) return;
    const seed = sessionId || `topic:${topicId}`;
    setQuestions(generateQuestions(word, wordList, seed));
  }, [word, wordList, sessionId, topicId]);

  // ── TIMER ────────────────────────────────────────────
  useEffect(() => {
    if (quizState !== 'question' || selected !== null) return;

    const id = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(id);
          // Timeout — treat as wrong answer (-1)
          advanceAnswer(-1);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [quizState, current, selected]);

  // ── ADVANCE ──────────────────────────────────────────
  const advanceAnswer = useCallback((idx: number) => {
    if (selected !== null) return;
    setSelected(idx);

    setTimeout(() => {
      setAnswers(prev => {
        const next = [...prev, idx];

        if (current + 1 >= questions.length) {
          submitQuiz(next);
        } else {
          setCurrent(c => c + 1);
          setSelected(null);
          setTimeLeft(QUESTION_TIME);
        }

        return next;
      });
    }, 900);
  }, [selected, current, questions]);

  // ── START ────────────────────────────────────────────
  function startQuiz() {
    setQuizState('question');
    setStartedAt(Date.now());
    setTimeLeft(QUESTION_TIME);
  }

  // ── SUBMIT ───────────────────────────────────────────
  async function submitQuiz(finalAnswers: number[]) {
    setQuizState('done');
    setSubmitting(true);

    const timeTaken = Math.round((Date.now() - startedAt) / 1000);
    const score     = finalAnswers.filter((a, i) => a === questions[i]?.correctIndex).length;
    const passed    = score >= PASS_THRESHOLD;

    try {
      const token = await getAccessToken();
      await fetch(`/api/session/${sessionId}/attempt`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          topic_id: topicId,
          answers: finalAnswers.map((selectedIndex, index) => {
            const q = questions[index];
            return {
              questionId: q?.id ?? `question-${index}`,
              selectedIndex: selectedIndex >= 0 ? selectedIndex : null,
              selectedText:
                selectedIndex >= 0 && q?.options[selectedIndex] != null
                  ? q.options[selectedIndex]
                  : null,
              responseTimeMs: Math.round((timeTaken * 1000) / Math.max(finalAnswers.length, 1)),
            };
          }),
          totalTimeMs: timeTaken * 1000,
        }),
      });
    } catch (e) {
      console.error('Quiz submit error:', e);
    } finally {
      setSubmitting(false);
      // Redirect back to tower with result
      router.push(
        `${returnPath}?quizResult=${passed ? 'pass' : 'fail'}&topicId=${topicId}&score=${score}`
      );
    }
  }

  // ── WORD NOT FOUND ───────────────────────────────────
  if (!word) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '16px',
        background: 'var(--void-01)',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '24px', fontWeight: 700,
          letterSpacing: '-0.03em',
          color: 'var(--red)',
        }}>
          Topic not found
        </div>
        <button onClick={() => router.back()} style={{
          fontFamily: 'var(--font-body)', fontSize: '10px',
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--ink-tertiary)', background: 'none',
          border: 'none', cursor: 'pointer',
        }}>
          ← Go back
        </button>
      </div>
    );
  }

  const q        = questions[current];
  const timerPct = (timeLeft / QUESTION_TIME) * 100;
  const score    = answers.filter((a, i) => a === questions[i]?.correctIndex).length;
  const passed   = score >= PASS_THRESHOLD;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--void-01)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: 'clamp(24px, 5vw, 48px)',
      position: 'relative',
    }}>

      {/* Progress dots */}
      {quizState === 'question' && (
        <div style={{
          position: 'fixed', top: '20px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', gap: '6px', zIndex: 10,
        }}>
          {questions.map((q_, i) => (
            <div key={i} style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: i < current
                ? answers[i] === q_.correctIndex
                  ? 'var(--purple-light)'
                  : 'var(--red)'
                : i === current
                  ? 'var(--ink-primary)'
                  : 'var(--void-06)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">

        {/* ── INTRO ── */}
        {quizState === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              maxWidth: '480px', width: '100%',
              display: 'flex', flexDirection: 'column', gap: '20px',
            }}
          >
            {/* Eyebrow */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--purple-light)',
            }}>
              <span style={{ width: '16px', height: '1px', background: 'var(--purple-light)', display: 'block' }} />
              {difficulty} tier · Block pulled
            </div>

            {/* Term */}
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 7vw, 64px)',
              fontWeight: 700, letterSpacing: '-0.04em',
              color: 'var(--ink-primary)', lineHeight: 1, margin: 0,
            }}>
              {word.term}
            </h1>

            {/* Category badge */}
            <span style={{
              display: 'inline-block',
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'var(--purple-light)',
              border: '1px solid var(--purple-border)',
              padding: '3px 10px',
              width: 'fit-content',
            }}>
              {word.category}
            </span>

            {/* Definition */}
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '12px',
              color: 'var(--ink-secondary)', lineHeight: 1.8,
              padding: '16px',
              background: 'var(--void-03)',
              borderLeft: '2px solid var(--purple-border)',
            }}>
              {word.definition}
            </div>

            {/* Use case */}
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '11px',
              color: 'var(--ink-tertiary)', lineHeight: 1.8,
              padding: '14px 16px',
              border: '1px solid var(--void-05)',
            }}>
              <span style={{
                display: 'block', marginBottom: '6px',
                fontSize: '9px', letterSpacing: '0.14em',
                textTransform: 'uppercase', color: 'var(--ink-tertiary)',
              }}>
                Use case
              </span>
              {word.useCase}
            </div>

            {/* Trench example */}
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '11px',
              color: 'var(--purple-light)', lineHeight: 1.8,
              padding: '14px 16px',
              border: '1px solid var(--purple-border)',
              background: 'var(--purple-dim)',
              fontStyle: 'italic',
            }}>
              "{word.trenchExample}"
            </div>

            {/* Start button */}
            <button
              onClick={startQuiz}
              style={{
                width: '100%', padding: '16px',
                background: 'var(--purple)', color: 'white',
                fontFamily: 'var(--font-display)',
                fontSize: '14px', fontWeight: 600,
                letterSpacing: '-0.01em',
                border: 'none', cursor: 'pointer',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Take the quiz — 5 questions →
            </button>

            {/* Skip */}
            <button
              onClick={() => router.push(`${returnPath}?quizResult=skip&topicId=${topicId}`)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: '9px',
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'var(--ink-tertiary)', textAlign: 'center',
              }}
            >
              ← Skip (lose stability)
            </button>
          </motion.div>
        )}

        {/* ── QUESTION ── */}
        {quizState === 'question' && q && (
          <motion.div
            key={`q-${current}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{
              maxWidth: '520px', width: '100%',
              display: 'flex', flexDirection: 'column', gap: '20px',
            }}
          >
            {/* Timer bar */}
            <div style={{
              width: '100%', height: '2px',
              background: 'var(--void-05)', overflow: 'hidden',
            }}>
              <motion.div
                style={{ height: '100%', width: `${timerPct}%` }}
                animate={{
                  background: timerPct > 50
                    ? 'var(--purple-light)'
                    : timerPct > 25
                      ? 'var(--yellow)'
                      : 'var(--red)',
                }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Meta row */}
            <div style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <span style={{
                fontFamily: 'var(--font-body)', fontSize: '9px',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'var(--ink-tertiary)',
              }}>
                {current + 1} / {questions.length}
              </span>
              <span style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '13px', fontWeight: 700,
                color: timeLeft <= 10 ? 'var(--red)' : 'var(--ink-tertiary)',
                transition: 'color 0.3s',
              }}>
                {timeLeft}s
              </span>
            </div>

            {/* Question prompt — supports **bold** via simple parse */}
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(17px, 2.8vw, 24px)',
              fontWeight: 600, letterSpacing: '-0.02em',
              color: 'var(--ink-primary)', lineHeight: 1.35,
            }}
              dangerouslySetInnerHTML={{
                __html: q.prompt
                  .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--purple-light)">$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em>$1</em>'),
              }}
            />

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {q.options.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect  = i === q.correctIndex;
                const showResult = selected !== null;

                let bg          = 'var(--void-02)';
                let borderColor = 'var(--void-05)';
                let color       = 'var(--ink-secondary)';

                if (showResult) {
                  if (isCorrect) {
                    bg = 'var(--purple-dim)'; borderColor = 'var(--purple-border)'; color = 'var(--purple-light)';
                  } else if (isSelected) {
                    bg = 'var(--red-dim)'; borderColor = 'var(--red-border)'; color = 'var(--red)';
                  }
                }

                return (
                  <motion.button
                    key={i}
                    onClick={() => advanceAnswer(i)}
                    disabled={selected !== null}
                    whileHover={selected === null ? { x: 4 } : undefined}
                    style={{
                      width: '100%', padding: '14px 18px',
                      background: bg,
                      border: `1px solid ${borderColor}`,
                      color,
                      fontFamily: 'var(--font-body)',
                      fontSize: '12px', lineHeight: 1.65,
                      textAlign: 'left',
                      cursor: selected !== null ? 'default' : 'pointer',
                      transition: 'all 0.18s',
                      display: 'flex', alignItems: 'flex-start', gap: '12px',
                    }}
                  >
                    <span style={{
                      fontFamily: 'var(--font-accent)',
                      fontSize: '10px', fontWeight: 700,
                      color: 'var(--void-07)', flexShrink: 0,
                      marginTop: '1px',
                    }}>
                      {['A', 'B', 'C', 'D'][i]}
                    </span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── DONE ── */}
        {quizState === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '16px', textAlign: 'center',
            }}
          >
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(56px, 10vw, 96px)',
              fontWeight: 700, letterSpacing: '-0.05em',
              color: passed ? 'var(--purple-light)' : 'var(--red)',
              lineHeight: 1,
            }}>
              {score}/{questions.length}
            </div>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '11px',
              letterSpacing: '0.1em', textTransform: 'uppercase',
              color: passed ? 'var(--purple-light)' : 'var(--red)',
            }}>
              {passed ? 'Block solidified ✓' : 'Block removed ✗'}
            </div>
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{
                fontFamily: 'var(--font-body)', fontSize: '9px',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'var(--ink-tertiary)', marginTop: '8px',
              }}
            >
              {submitting ? 'Saving…' : 'Returning to tower…'}
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
