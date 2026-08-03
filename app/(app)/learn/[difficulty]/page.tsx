'use client';

import { useState, useCallback, use, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePrivy } from '@privy-io/react-auth';
import { easyWords }   from '@/lib/words/easy';
import { mediumWords } from '@/lib/words/medium';
import { hardWords }   from '@/lib/words/hard';
import { buildTower, TowerBlock } from '@/components/game/types';
import { GAME_CONFIG } from '@/lib/game-config';
import type { Word } from '@/lib/words/types';
import JengaTower   from '@/components/game/JengaTower';
import TopicCard    from '@/components/game/TopicCard';
import QuizPanel    from '@/components/game/QuizPanel';
import LivesBar     from '@/components/game/LivesBar';
import StabilityBar from '@/components/game/StabilityBar';

const STABILITY_DAMAGE = [22, 14, 8, 3, 0] as const;
const DANGEROUS_BONUS  = 5;

const DIFF_COLOR: Record<string, string> = {
  easy: '#9D6FFF', medium: '#FACC15', hard: '#FF3B5C',
};

function getWords(difficulty: string): Word[] {
  const pool = difficulty === 'medium'
    ? mediumWords as unknown as Word[]
    : difficulty === 'hard'
      ? hardWords as unknown as Word[]
      : easyWords;
  return [...pool].sort(() => Math.random() - 0.5).slice(0, 36);
}

interface GameResult {
  survived:     boolean;
  pulledCount:  number;
  totalCorrect: number;
}

export default function GamePage({
  params,
}: {
  params: Promise<{ difficulty: string }>;
}) {
  const { difficulty } = use(params);
  const { getAccessToken } = usePrivy();
  const accentColor = DIFF_COLOR[difficulty] ?? '#9D6FFF';
  const minPulls    = GAME_CONFIG[difficulty as keyof typeof GAME_CONFIG]?.certificateThreshold ?? GAME_CONFIG.easy.certificateThreshold;

  const sessionStartRef     = useRef<number>(Date.now());
  const leaderboardSavedRef = useRef(false);
  const wordsRef            = useRef<Word[]>(getWords(difficulty));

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

  useEffect(() => {
    async function init() {
      try {
        const res  = await authFetch('/api/session', {
          method: 'POST',
          body: JSON.stringify({ difficulty }),
        });
        const data = await res.json();
        if (data.session) {
          setSessionId(data.session.id);
          if (data.resumed) {
            setLives(data.session.lives);
            setStability(data.session.stability);
          }
        }
      } catch (e) { console.error('initSession:', e); }
    }
    init();
  }, []);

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
  }, [sessionId, difficulty, authFetch]);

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

  const handleBack = useCallback(() => {
    setBlocks(prev =>
      prev.map(b => b.id === activeBlockId ? { ...b, isPulled: false } : b)
    );
    setActiveBlockId(null);
    setActiveWord(null);
    setPhase('idle');
  }, [activeBlockId]);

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
        if (newPulledCount >= minPulls) await saveLeaderboard();
        setGameResult({ survived: false, pulledCount: newPulledCount, totalCorrect: newCorrect });
        setPhase('result');
        setActiveBlockId(null);
        return;
      }

      if (newPulledCount >= minPulls) {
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
    [activeBlockId, activeWord, stability, lives, totalCorrect, pulledCount, blocks, isBlockDangerous, minPulls, saveAttempt, updateSession, saveLeaderboard]
  );

  const handleReplay = useCallback(async () => {
    sessionStartRef.current     = Date.now();
    leaderboardSavedRef.current = false;
    wordsRef.current            = getWords(difficulty);

    try {
      const res  = await authFetch('/api/session', {
        method: 'POST',
          body: JSON.stringify({ difficulty, restart: true }),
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
  }, [difficulty, authFetch]);

  const remaining    = blocks.length - pulledCount;
  const survivedGame = gameResult?.survived ?? false;
  const isVictory    = survivedGame && (gameResult?.pulledCount ?? 0) >= minPulls;
  const certUnlocked = pulledCount >= minPulls && phase === 'idle';

  return (
    <div style={{
      minHeight: '100dvh', background: 'var(--void-01)',
      display: 'flex', flexDirection: 'column', overflowX: 'hidden',
    }}>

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
          <Link href="/learn" style={{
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
              color: accentColor, border: `1px solid ${accentColor}44`, padding: '2px 7px',
            }}>{difficulty}</span>
          </div>

          <LivesBar lives={lives} maxLives={3} />
        </div>

        <div style={{ paddingBottom: '10px' }}>
          <StabilityBar stability={stability} showLabel />
        </div>
      </div>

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
            fontWeight: 900, color: accentColor,
          }}>{remaining}</span>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)',
          }}>blocks remaining</span>

          {pulledCount > 0 && phase !== 'result' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                marginLeft: '8px',
                fontFamily: 'var(--font-body)', fontSize: '8px',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: pulledCount >= minPulls ? accentColor : 'var(--ink-tertiary)',
                border: `1px solid ${pulledCount >= minPulls ? accentColor + '44' : 'var(--void-05)'}`,
                padding: '2px 8px', transition: 'all 0.3s',
              }}
            >
              {Math.min(pulledCount, minPulls)}/{minPulls} cert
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
                    onBack={handleBack}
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
                  <ResultScreen
                    key="result"
                    isVictory={isVictory}
                    survivedGame={survivedGame}
                    score={gameResult.totalCorrect}
                    pulled={gameResult.pulledCount}
                    total={blocks.length}
                    minPulls={minPulls}
                    difficulty={difficulty}
                    accentColor={accentColor}
                    onReplay={handleReplay}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {certUnlocked && (
          <motion.div
            key="cert-banner"
            initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            style={{
              position: 'fixed',
              bottom: 'calc(20px + env(safe-area-inset-bottom, 0px))',
              left: '50%', transform: 'translateX(-50%)',
              zIndex: 55, width: 'calc(100% - 32px)', maxWidth: '480px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: '12px', padding: '14px 18px',
              background: accentColor, boxShadow: `0 8px 32px ${accentColor}44`,
            }}
          >
            <div>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: '13px',
                fontWeight: 700, letterSpacing: '-0.01em',
                color: '#050508', marginBottom: '2px',
              }}>🏆 Certificate Unlocked</div>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: '9px',
                letterSpacing: '0.1em', textTransform: 'uppercase',
                color: 'rgba(5,5,8,0.6)',
              }}>{pulledCount} blocks pulled · Keep playing or claim now</div>
            </div>
            <Link
              href={`/certificate/mint?difficulty=${difficulty}&score=${totalCorrect}&blocks=${pulledCount}&total=${blocks.length}`}
              style={{
                flexShrink: 0, fontFamily: 'var(--font-display)',
                fontSize: '12px', fontWeight: 700, letterSpacing: '-0.01em',
                color: accentColor, background: '#050508',
                padding: '9px 16px', textDecoration: 'none',
                whiteSpace: 'nowrap', WebkitTapHighlightColor: 'transparent',
              }}
            >Mint Now →</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultScreen({
  isVictory, survivedGame, score, pulled, total,
  minPulls, difficulty, accentColor, onReplay,
}: {
  isVictory: boolean; survivedGame: boolean; score: number;
  pulled: number; total: number; minPulls: number;
  difficulty: string; accentColor: string; onReplay: () => void;
}) {
  const shortfall    = survivedGame && !isVictory;
  const needed       = minPulls - pulled;
  const headingColor = isVictory ? accentColor : shortfall ? '#FACC15' : 'var(--red)';
  const headingLabel = isVictory ? 'Tower Survived' : shortfall ? 'Not Enough Blocks' : 'Tower Collapsed';
  const headingWord  = isVictory ? 'WAGMI.' : shortfall ? 'SO CLOSE.' : 'REKT.';
  const certPct      = Math.min((pulled / minPulls) * 100, 100);

  const shareText = encodeURIComponent(
    `Just cleared ${pulled} blocks on PullChain ${difficulty} tier 🏆\n\nPull blocks. Master crypto.\npullchain.fun @PullChainFun`
  );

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
        gap: '3px', marginBottom: '16px',
        background: 'var(--void-05)', border: '1px solid var(--void-05)',
      }}>
        {[
          { label: 'Correct', value: String(score) },
          { label: 'Pulled',  value: `${pulled}/${total}` },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'var(--void-03)', padding: '14px 18px' }}>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'var(--ink-tertiary)', marginBottom: '6px',
            }}>{label}</div>
            <div style={{
              fontFamily: 'var(--font-accent)', fontSize: 'clamp(22px,5vw,28px)',
              fontWeight: 900, letterSpacing: '-0.03em', color: accentColor, lineHeight: 1,
            }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'baseline', marginBottom: '6px',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-tertiary)',
          }}>Certificate threshold</span>
          <span style={{
            fontFamily: 'var(--font-accent)', fontSize: '11px', fontWeight: 900,
            color: isVictory ? accentColor : 'var(--ink-tertiary)',
          }}>{Math.min(pulled, minPulls)}/{minPulls}</span>
        </div>
        <div style={{ height: '4px', background: 'var(--void-05)', position: 'relative', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${certPct}%` }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            style={{
              position: 'absolute', inset: '0 auto 0 0', height: '100%',
              background: isVictory ? accentColor : shortfall ? 'rgba(250,204,21,0.6)' : 'var(--red)',
            }}
          />
        </div>
        {shortfall && (
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.1em', color: 'var(--ink-tertiary)',
            marginTop: '6px', textAlign: 'center',
          }}>
            Pull {needed} more block{needed !== 1 ? 's' : ''} to unlock the certificate
          </p>
        )}
        {isVictory && (
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.1em', color: accentColor,
            marginTop: '6px', textAlign: 'center',
          }}>✓ Certificate unlocked — mint it on Base</p>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {isVictory && (
          <Link
            href={`/certificate/mint?difficulty=${difficulty}&score=${score}&blocks=${pulled}&total=${total}`}
            style={{
              display: 'block', width: '100%', padding: 'clamp(13px,3vw,16px)',
              background: accentColor, color: '#050508',
              fontFamily: 'var(--font-display)', fontSize: 'clamp(13px,3.5vw,15px)',
              fontWeight: 600, letterSpacing: '-0.01em',
              textAlign: 'center', textDecoration: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
          >Mint Certificate on Base →</Link>
        )}

        <button
          onClick={onReplay}
          style={{
            width: '100%', padding: 'clamp(13px,3vw,15px)',
            background: 'transparent', color: 'var(--ink-secondary)',
            fontFamily: 'var(--font-display)', fontSize: 'clamp(12px,3vw,14px)',
            fontWeight: 600, letterSpacing: '-0.01em',
            border: '1px solid var(--void-05)', cursor: 'pointer',
            WebkitTapHighlightColor: 'transparent',
          }}
        >Play Again</button>
        <a
        
          href={`https://twitter.com/intent/tweet?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block', textAlign: 'center', padding: 'clamp(13px,3vw,15px)',
            background: 'transparent', color: 'var(--ink-tertiary)',
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.14em', textTransform: 'uppercase',
            textDecoration: 'none', border: '1px solid var(--void-05)',
            WebkitTapHighlightColor: 'transparent',
          }}
        >Share on X →</a>

        <Link
          href="/learn"
          style={{
            display: 'block', textAlign: 'center',
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', textDecoration: 'none',
            paddingTop: '8px', WebkitTapHighlightColor: 'transparent',
          }}
        >← Change Difficulty</Link>
      </div>
    </motion.div>
  );
}
