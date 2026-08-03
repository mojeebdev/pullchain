'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { slangWords } from '@/lib/words/slang';
import type { SlangWord } from '@/lib/words/types';
import type { Word } from '@/lib/words/types';
import { buildTower, TowerBlock } from '@/components/game/types';
import JengaTower   from '@/components/game/JengaTower';
import TopicCard    from '@/components/game/TopicCard';
import QuizPanel    from '@/components/game/QuizPanel';
import LivesBar     from '@/components/game/LivesBar';
import StabilityBar from '@/components/game/StabilityBar';
import { Loader } from '@/components/AppShell';

const ACCENT         = '#FF3B5C';
const STABILITY_DAMAGE = [22, 14, 8, 3, 0] as const;
const DANGEROUS_BONUS  = 5;
const MIN_PULLS        = 18;

function slangToWord(s: SlangWord): Word {
  return {
    id:            s.id,
    term:          s.slang,
    category:      'Slang',
    definition:    s.definition,
    useCase:       s.origin,
    trenchExample: s.example,
    difficulty:    'elite',
    distractors:   s.distractors,
  };
}

function getEliteWords(): Word[] {
  return [...slangWords]
    .sort(() => Math.random() - 0.5)
    .slice(0, 18)
    .map(slangToWord);
}

interface GameResult {
  survived:     boolean;
  pulledCount:  number;
  totalCorrect: number;
}

export default function ElitePage() {
  const { getAccessToken, authenticated, ready } = usePrivy();
  const router = useRouter();

  const [gateChecking, setGateChecking] = useState(true);
  const [gateBlocked,  setGateBlocked]  = useState(false);

  const sessionStartRef     = useRef<number>(Date.now());
  const leaderboardSavedRef = useRef(false);
  const wordsRef            = useRef<Word[]>(getEliteWords());

  const [blocks,        setBlocks]        = useState<TowerBlock[]>(() => buildTower(wordsRef.current));
  const [stability,     setStability]     = useState(100);
  const [lives,         setLives]         = useState(3);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [activeWord,    setActiveWord]    = useState<Word | null>(null);
  const [phase,         setPhase]         = useState<'idle' | 'topic' | 'quiz' | 'result'>('idle');
  const [totalCorrect,  setTotalCorrect]  = useState(0);
  const [pulledCount,   setPulledCount]   = useState(0);
  const [gameResult,    setGameResult]    = useState<GameResult | null>(null);
  const [sessionId,     setSessionId]     = useState<string | null>(null);

  const authFetch = useCallback(async (url: string, options: RequestInit = {}) => {
    const token = await getAccessToken();
    return fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(options.headers ?? {}),
      },
    });
  }, [getAccessToken]);

  // Gate check — must have easy cert minted
  useEffect(() => {
    if (!ready) return;
    if (!authenticated) { router.push('/login'); return; }

    async function checkGate() {
      try {
        const token = await getAccessToken();
        const res   = await fetch('/api/certificate/mint', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!res.ok) { setGateBlocked(true); setGateChecking(false); return; }
        const data  = await res.json();
        const certs = data.certificates ?? [];
        const hasEasy = certs.some(
          (c: { difficulty: string; minted_at: string | null }) =>
            c.difficulty === 'easy' && c.minted_at
        );
        if (!hasEasy) setGateBlocked(true);
      } catch {
        setGateBlocked(true);
      } finally {
        setGateChecking(false);
      }
    }
    checkGate();
  }, [ready, authenticated]);

  // Init session
  useEffect(() => {
    if (gateChecking || gateBlocked) return;
    async function init() {
      try {
        const res  = await authFetch('/api/session', {
          method: 'POST',
          body: JSON.stringify({ difficulty: 'easy', mode: 'elite' }),
        });
        const data = await res.json();
        if (data.session) setSessionId(data.session.id);
      } catch (e) { console.error('initSession:', e); }
    }
    init();
  }, [gateChecking, gateBlocked]);

  const updateSession = useCallback(async (patch: object) => {
    if (!sessionId) return;
    try {
      await authFetch(`/api/session/${sessionId}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
    } catch (e) { console.error('updateSession:', e); }
  }, [sessionId, authFetch]);

  const saveAttempt = useCallback(async (word: Word, result: { correctCount: number; totalQuestions: number; totalTimeMs: number; answers: Array<{ questionId: string; selectedIndex: number | null; correct: boolean; responseTimeMs: number }> }) => {
    if (!sessionId) return;
    try {
      await authFetch(`/api/session/${sessionId}/attempt`, {
        method: 'POST',
        body: JSON.stringify({
          topic_id: word.id,
          ...result,
        }),
      });
    } catch (e) { console.error('saveAttempt:', e); }
  }, [sessionId, authFetch]);

  const saveLeaderboard = useCallback(async () => {
    if (leaderboardSavedRef.current) return;
    leaderboardSavedRef.current = true;
    try {
      await authFetch('/api/leaderboard', {
        method: 'POST',
        body: JSON.stringify({
          sessionId,
        }),
      });
    } catch (e) {
      leaderboardSavedRef.current = false;
      console.error('saveLeaderboard:', e);
    }
  }, [sessionId, authFetch]);

  const isBlockDangerous = useCallback(
    (blockId: string) => {
      const block = blocks.find(b => b.id === blockId);
      if (!block) return false;
      return blocks.filter(b => b.row === block.row && !b.isPulled).length === 1;
    },
    [blocks]
  );

  const handleBlockSelect = useCallback(
    (block: TowerBlock) => {
      if (phase !== 'idle') return;
      setActiveBlockId(block.id);
      setTimeout(() => {
        setActiveWord(block.word);
        setPhase('topic');
      }, 420);
    },
    [phase]
  );

  const handleQuizComplete = useCallback(
    async (result: { correctCount: number; totalQuestions: number; totalTimeMs: number; answers: Array<{ questionId: string; selectedIndex: number | null; correct: boolean; responseTimeMs: number }> }) => {
      const correct = result.correctCount;
      const damage         = STABILITY_DAMAGE[correct] ?? 0;
      const dangerous      = activeBlockId ? isBlockDangerous(activeBlockId) : false;
      const totalDamage    = damage + (dangerous ? DANGEROUS_BONUS : 0);
      const newStability   = Math.max(0, stability - totalDamage);
      const newLives       = correct === 0 ? lives - 1 : lives;
      const newCorrect     = totalCorrect + correct;
      const newPulledCount = pulledCount + 1;
      const passed         = correct >= 4;

      const updatedWordsSeen = [
        ...blocks.filter(b => b.isPulled).map(b => b.word.id),
        activeBlockId ?? '',
      ];

      setBlocks(prev =>
        prev.map(b => b.id === activeBlockId ? { ...b, isPulled: true } : b)
      );
      setStability(newStability);
      setLives(newLives);
      setTotalCorrect(newCorrect);
      setPulledCount(newPulledCount);

      if (activeWord) await saveAttempt(activeWord, result);

      if (newStability <= 0 || newLives <= 0) {
        await updateSession({
          lives: newLives, stability: newStability,
          score: newCorrect, words_seen: updatedWordsSeen,
          status: 'failed', ended_at: new Date().toISOString(),
        });
        if (newPulledCount >= MIN_PULLS) await saveLeaderboard();
        setGameResult({ survived: false, pulledCount: newPulledCount, totalCorrect: newCorrect });
        setPhase('result');
        setActiveBlockId(null);
        return;
      }

      if (newPulledCount >= MIN_PULLS) {
        await updateSession({
          lives: newLives, stability: newStability,
          score: newCorrect, words_seen: updatedWordsSeen,
          status: 'completed', ended_at: new Date().toISOString(),
        });
        await saveLeaderboard();
        setGameResult({ survived: true, pulledCount: newPulledCount, totalCorrect: newCorrect });
        setPhase('result');
        setActiveBlockId(null);
        return;
      }

      await updateSession({
        lives: newLives, stability: newStability,
        score: newCorrect, words_seen: updatedWordsSeen,
      });

      setActiveBlockId(null);
      setActiveWord(null);
      setPhase('idle');
    },
    [activeBlockId, activeWord, stability, lives, totalCorrect, pulledCount, blocks, isBlockDangerous, saveAttempt, updateSession, saveLeaderboard]
  );

  const handleReplay = useCallback(async () => {
    sessionStartRef.current     = Date.now();
    leaderboardSavedRef.current = false;
    wordsRef.current            = getEliteWords();

    try {
      const res  = await authFetch('/api/session', {
        method: 'POST',
          body: JSON.stringify({ difficulty: 'easy', mode: 'elite', restart: true }),
      });
      const data = await res.json();
      if (data.session) setSessionId(data.session.id);
    } catch (e) { console.error('replaySession:', e); }

    setBlocks(buildTower(wordsRef.current));
    setStability(100);
    setLives(3);
    setActiveBlockId(null);
    setActiveWord(null);
    setPhase('idle');
    setTotalCorrect(0);
    setPulledCount(0);
    setGameResult(null);
  }, [authFetch]);

  if (!ready || gateChecking) return <Loader />;

  if (gateBlocked) return (
    <div style={{
      minHeight: '100dvh', background: 'var(--void-01)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '24px', textAlign: 'center', gap: '20px',
    }}>
      <div style={{
        fontFamily: 'var(--font-body)', fontSize: '9px',
        letterSpacing: '0.2em', textTransform: 'uppercase',
        color: '#FF3B5C', marginBottom: '4px',
        display: 'flex', alignItems: 'center', gap: '10px',
        justifyContent: 'center',
      }}>
        <span style={{ width: '16px', height: '1px', background: '#FF3B5C', display: 'block' }} />
        Access Denied
        <span style={{ width: '16px', height: '1px', background: '#FF3B5C', display: 'block' }} />
      </div>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(32px,6vw,56px)',
        fontWeight: 700, letterSpacing: '-0.04em',
        color: 'var(--ink-primary)', margin: 0, lineHeight: 1,
      }}>
        Elite is<br />
        <span style={{ color: '#FF3B5C' }}>locked.</span>
      </h1>
      <p style={{
        fontFamily: 'var(--font-body)', fontSize: '12px',
        color: 'var(--ink-tertiary)', lineHeight: 1.8, maxWidth: '300px',
      }}>
        Mint your Easy tier certificate on Base to unlock Elite Mode — Slang Jenga.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '280px' }}>
        <Link href="/learn/easy" style={{
          display: 'block', padding: '14px 28px', textAlign: 'center',
          background: '#9D6FFF', color: '#050508',
          fontFamily: 'var(--font-display)', fontSize: '14px',
          fontWeight: 600, letterSpacing: '-0.01em', textDecoration: 'none',
        }}>
          Play Easy →
        </Link>
        <Link href="/certificate" style={{
          display: 'block', padding: '14px 28px', textAlign: 'center',
          background: 'transparent', color: 'var(--ink-tertiary)',
          fontFamily: 'var(--font-body)', fontSize: '10px',
          letterSpacing: '0.14em', textTransform: 'uppercase', textDecoration: 'none',
          border: '1px solid var(--void-05)',
        }}>
          View Certificates
        </Link>
      </div>
    </div>
  );

  const remaining    = blocks.length - pulledCount;
  const survivedGame = gameResult?.survived ?? false;
  const isVictory    = survivedGame && (gameResult?.pulledCount ?? 0) >= MIN_PULLS;

  return (
    <div style={{
      minHeight: '100dvh', background: 'var(--void-01)',
      display: 'flex', flexDirection: 'column', overflowX: 'hidden',
    }}>

      {/* HUD */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(5,5,8,0.98)',
        borderBottom: '1px solid var(--void-05)',
        padding: '0 clamp(12px,4vw,48px)',
      }}>
        <div style={{
          height: '48px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: '12px',
        }}>
          <Link href="/certificate" style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', textDecoration: 'none',
            flexShrink: 0, padding: '8px 0',
            WebkitTapHighlightColor: 'transparent',
          }}>← Back</Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '15px',
              fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--ink-primary)',
            }}>
              Pull<span style={{ color: '#9D6FFF' }}>Chain</span>
            </span>
            <span style={{
              fontFamily: 'var(--font-body)', fontSize: '8px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: ACCENT, border: `1px solid ${ACCENT}44`, padding: '2px 7px',
            }}>elite</span>
          </div>

          <LivesBar lives={lives} maxLives={3} />
        </div>

        <div style={{ paddingBottom: '10px' }}>
          <StabilityBar stability={stability} showLabel />
        </div>
      </div>

      {/* Tower */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: 'clamp(16px,3vh,40px) 12px clamp(60px,8vh,100px)',
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <span style={{
            fontFamily: 'var(--font-accent)', fontSize: '13px',
            fontWeight: 900, color: ACCENT,
          }}>{remaining}</span>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)',
          }}>slang blocks remaining</span>

          {pulledCount > 0 && phase !== 'result' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                marginLeft: '8px',
                fontFamily: 'var(--font-body)', fontSize: '8px',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--ink-tertiary)',
                border: '1px solid var(--void-05)',
                padding: '2px 8px',
              }}
            >
              {pulledCount}/{MIN_PULLS} cleared
            </motion.div>
          )}
        </motion.div>

        <JengaTower
          blocks={blocks}
          stability={stability}
          activeBlockId={activeBlockId}
          onBlockSelect={handleBlockSelect}
        />
      </div>

      {/* Overlays */}
      <AnimatePresence>
        {(phase === 'topic' || phase === 'quiz' || phase === 'result') && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 60,
              display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
              background: 'rgba(2,2,5,0.92)', padding: '0',
            }}
          >
            <div style={{
              width: '100%', maxWidth: '520px', maxHeight: '92dvh', overflowY: 'auto',
              padding: 'clamp(12px,3vw,24px)',
              paddingBottom: 'calc(clamp(12px,3vw,24px) + env(safe-area-inset-bottom, 0px))',
            }}>
              <AnimatePresence mode="wait">
                {phase === 'topic' && activeWord && (
                  <TopicCard
                    key="topic"
                    word={activeWord}
                    onContinue={() => setPhase('quiz')}
                    onBack={() => {
                      setActiveBlockId(null);
                      setActiveWord(null);
                      setPhase('idle');
                    }}
                  />
                )}
                {phase === 'quiz' && activeWord && (
                  <QuizPanel
                    key="quiz"
                    word={activeWord}
                    allWords={wordsRef.current}
                    onComplete={handleQuizComplete}
                  />
                )}
                {phase === 'result' && gameResult && (
                  <EliteResultScreen
                    key="result"
                    isVictory={isVictory}
                    survivedGame={survivedGame}
                    score={gameResult.totalCorrect}
                    pulled={gameResult.pulledCount}
                    total={blocks.length}
                    onReplay={handleReplay}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EliteResultScreen({
  isVictory, survivedGame, score, pulled, total, onReplay,
}: {
  isVictory: boolean; survivedGame: boolean;
  score: number; pulled: number; total: number;
  onReplay: () => void;
}) {
  const headingColor = isVictory ? ACCENT : survivedGame ? '#FACC15' : 'var(--red)';
  const headingWord  = isVictory ? 'BASED.' : survivedGame ? 'SO CLOSE.' : 'REKT.';
  const headingLabel = isVictory ? 'Slang Mastered' : survivedGame ? 'Not Enough' : 'Tower Collapsed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', damping: 22, stiffness: 180 }}
      style={{
        background: 'var(--void-02)',
        border: `1px solid ${headingColor}33`,
        padding: 'clamp(20px,4vw,32px) clamp(16px,4vw,28px)',
        boxShadow: `0 0 48px ${headingColor}18`,
      }}
    >
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: '9px',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: headingColor, marginBottom: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
        }}>
          <span style={{ width: '20px', height: '1px', background: 'currentColor', display: 'block' }} />
          {headingLabel}
          <span style={{ width: '20px', height: '1px', background: 'currentColor', display: 'block' }} />
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(36px,8vw,72px)',
          fontWeight: 700, letterSpacing: '-0.04em', color: headingColor, lineHeight: 1,
        }}>{headingWord}</div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '3px', marginBottom: '24px',
        background: 'var(--void-05)', border: '1px solid var(--void-05)',
      }}>
        {[
          { label: 'Correct', value: String(score) },
          { label: 'Cleared', value: `${pulled}/${total}` },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'var(--void-03)', padding: '14px 18px' }}>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'var(--ink-tertiary)', marginBottom: '6px',
            }}>{label}</div>
            <div style={{
              fontFamily: 'var(--font-accent)', fontSize: 'clamp(22px,5vw,28px)',
              fontWeight: 900, letterSpacing: '-0.03em', color: ACCENT, lineHeight: 1,
            }}>{value}</div>
          </div>
        ))}
      </div>

      {isVictory && (
        <div style={{
          padding: '14px 18px', marginBottom: '16px',
          background: `${ACCENT}10`, border: `1px solid ${ACCENT}33`,
          textAlign: 'center',
        }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: '13px',
            fontWeight: 700, letterSpacing: '-0.01em', color: ACCENT,
          }}>
            🏆 Trench Certified — You speak degen fluently
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button
          onClick={onReplay}
          style={{
            width: '100%', padding: 'clamp(13px,3vw,15px)',
            background: isVictory ? ACCENT : 'transparent',
            color: isVictory ? '#050508' : 'var(--ink-secondary)',
            fontFamily: 'var(--font-display)', fontSize: 'clamp(12px,3vw,14px)',
            fontWeight: 600, letterSpacing: '-0.01em',
            border: isVictory ? 'none' : '1px solid var(--void-05)',
            cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
          }}
        >
          {isVictory ? 'Play Again ⚡' : 'Try Again'}
        </button>

        <Link
          href="/leaderboard?difficulty=easy&mode=elite"
          style={{
            display: 'block', textAlign: 'center', padding: 'clamp(13px,3vw,15px)',
            background: 'transparent', color: 'var(--ink-tertiary)',
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.14em', textTransform: 'uppercase',
            textDecoration: 'none', border: '1px solid var(--void-05)',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          View Elite Leaderboard →
        </Link>

        <Link
          href="/certificate"
          style={{
            display: 'block', textAlign: 'center',
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', textDecoration: 'none',
            paddingTop: '8px', WebkitTapHighlightColor: 'transparent',
          }}
        >
          ← Back to Certificates
        </Link>
      </div>
    </motion.div>
  );
}
