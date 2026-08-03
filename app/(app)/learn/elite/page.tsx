'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { buildTower, applyPulledState, TowerBlock } from '@/components/game/types';
import { ELITE_CONFIG } from '@/lib/game-config';
import { wordsFromTopicIds } from '@/lib/session-topics';
import type { Word } from '@/lib/words/types';
import type { QuizCompleteResult } from '@/components/game/QuizPanel';
import JengaTower from '@/components/game/JengaTower';
import TopicCard from '@/components/game/TopicCard';
import QuizPanel from '@/components/game/QuizPanel';
import LivesBar from '@/components/game/LivesBar';
import StabilityBar from '@/components/game/StabilityBar';
import { Loader } from '@/components/AppShell';

const ACCENT = '#FF3B5C';
const MIN_PULLS = ELITE_CONFIG.certificateThreshold;

interface GameResult {
  survived: boolean;
  pulledCount: number;
  totalCorrect: number;
}

interface SessionPayload {
  id: string;
  seed: string;
  topic_ids: string[];
  lives: number;
  stability: number;
  score: number;
  words_seen: string[];
  status: string;
}

function applyEliteSession(session: SessionPayload) {
  const words = wordsFromTopicIds('elite', 'easy', session.topic_ids);
  const blocks = applyPulledState(buildTower(words, words.length), session.words_seen);
  return {
    words,
    blocks,
    lives: session.lives,
    stability: session.stability,
    score: session.score,
    pulledCount: session.words_seen.length,
  };
}

export default function ElitePage() {
  const { getAccessToken, authenticated, ready } = usePrivy();
  const router = useRouter();

  const [gateChecking, setGateChecking] = useState(true);
  const [gateBlocked, setGateBlocked] = useState(false);

  const initOnceRef = useRef(false);
  const leaderboardSavedRef = useRef(false);
  const wordsRef = useRef<Word[]>([]);
  const seedRef = useRef('');

  const [blocks, setBlocks] = useState<TowerBlock[]>([]);
  const [stability, setStability] = useState(100);
  const [lives, setLives] = useState(3);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [activeWord, setActiveWord] = useState<Word | null>(null);
  const [phase, setPhase] = useState<'idle' | 'topic' | 'quiz' | 'result'>('idle');
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [pulledCount, setPulledCount] = useState(0);
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [readyGame, setReadyGame] = useState(false);

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const token = await getAccessToken();
      return fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers ?? {}),
        },
      });
    },
    [getAccessToken],
  );

  useEffect(() => {
    if (!ready) return;
    if (!authenticated) {
      router.push('/login');
      return;
    }

    async function checkGate() {
      try {
        const token = await getAccessToken();
        const res = await fetch('/api/certificate/mint', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          setGateBlocked(true);
          setGateChecking(false);
          return;
        }
        const data = await res.json();
        const certs = data.certificates ?? [];
        const hasEasy = certs.some(
          (c: { difficulty: string; minted_at: string | null }) =>
            c.difficulty === 'easy' && c.minted_at,
        );
        if (!hasEasy) setGateBlocked(true);
      } catch {
        setGateBlocked(true);
      } finally {
        setGateChecking(false);
      }
    }
    void checkGate();
  }, [ready, authenticated, getAccessToken, router]);

  useEffect(() => {
    if (gateChecking || gateBlocked) return;
    if (initOnceRef.current) return;
    initOnceRef.current = true;

    async function init() {
      try {
        const res = await authFetch('/api/session', {
          method: 'POST',
          body: JSON.stringify({ difficulty: 'easy', mode: 'elite' }),
        });
        if (res.status === 403) {
          setGateBlocked(true);
          return;
        }
        const data = await res.json();
        if (!data.session) return;
        const session = data.session as SessionPayload;
        setSessionId(session.id);
        seedRef.current = session.seed;
        const ui = applyEliteSession(session);
        wordsRef.current = ui.words;
        setBlocks(ui.blocks);
        setLives(ui.lives);
        setStability(ui.stability);
        setTotalCorrect(ui.score);
        setPulledCount(ui.pulledCount);
        setReadyGame(true);
      } catch {
        // leave unready
      }
    }
    void init();
  }, [gateChecking, gateBlocked, authFetch]);

  const saveAttempt = useCallback(
    async (word: Word, result: QuizCompleteResult) => {
      if (!sessionId) return null;
      try {
        const res = await authFetch(`/api/session/${sessionId}/attempt`, {
          method: 'POST',
          body: JSON.stringify({
            topic_id: word.id,
            answers: result.answers,
            totalTimeMs: result.totalTimeMs,
          }),
        });
        if (!res.ok) return null;
        return (await res.json()) as {
          session: SessionPayload;
          scoring: { correctCount: number; passed: boolean };
        };
      } catch {
        return null;
      }
    },
    [sessionId, authFetch],
  );

  const saveLeaderboard = useCallback(async () => {
    if (!sessionId || leaderboardSavedRef.current) return;
    leaderboardSavedRef.current = true;
    try {
      await authFetch('/api/leaderboard', {
        method: 'POST',
        body: JSON.stringify({ sessionId }),
      });
    } catch {
      leaderboardSavedRef.current = false;
    }
  }, [sessionId, authFetch]);

  const handleBlockSelect = useCallback(
    (block: TowerBlock) => {
      if (phase !== 'idle' || block.isPulled) return;
      setActiveBlockId(block.id);
      setTimeout(() => {
        setActiveWord(block.word);
        setPhase('topic');
      }, 420);
    },
    [phase],
  );

  const handleQuizComplete = useCallback(
    async (result: QuizCompleteResult) => {
      if (!activeWord) return;
      const response = await saveAttempt(activeWord, result);
      const server = response?.session;
      const correct = response?.scoring.correctCount ?? result.clientCorrectCount;
      const newLives = server?.lives ?? lives;
      const newStability = server?.stability ?? stability;
      const newScore = server?.score ?? totalCorrect + correct;
      const newWordsSeen = server?.words_seen ?? [
        ...blocks.filter((b) => b.isPulled).map((b) => b.word.id),
        activeWord.id,
      ];
      const newPulled = newWordsSeen.length;
      const status = server?.status ?? 'active';

      setBlocks((prev) =>
        prev.map((b) =>
          b.word.id === activeWord.id || b.id === activeBlockId
            ? { ...b, isPulled: true }
            : b,
        ),
      );
      setStability(newStability);
      setLives(newLives);
      setTotalCorrect(newScore);
      setPulledCount(newPulled);

      if (status === 'failed') {
        if (newPulled >= MIN_PULLS) await saveLeaderboard();
        setGameResult({
          survived: false,
          pulledCount: newPulled,
          totalCorrect: newScore,
        });
        setPhase('result');
        setActiveBlockId(null);
        return;
      }

      if (status === 'completed' || newPulled >= MIN_PULLS) {
        await saveLeaderboard();
        setGameResult({
          survived: true,
          pulledCount: newPulled,
          totalCorrect: newScore,
        });
        setPhase('result');
        setActiveBlockId(null);
        return;
      }

      setActiveBlockId(null);
      setActiveWord(null);
      setPhase('idle');
    },
    [
      activeWord,
      activeBlockId,
      saveAttempt,
      lives,
      stability,
      totalCorrect,
      blocks,
      saveLeaderboard,
    ],
  );

  const handleReplay = useCallback(async () => {
    leaderboardSavedRef.current = false;
    try {
      const res = await authFetch('/api/session', {
        method: 'POST',
        body: JSON.stringify({ difficulty: 'easy', mode: 'elite', restart: true }),
      });
      const data = await res.json();
      if (!data.session) return;
      const session = data.session as SessionPayload;
      setSessionId(session.id);
      seedRef.current = session.seed;
      const ui = applyEliteSession(session);
      wordsRef.current = ui.words;
      setBlocks(ui.blocks);
      setLives(ui.lives);
      setStability(ui.stability);
      setTotalCorrect(ui.score);
      setPulledCount(ui.pulledCount);
      setActiveBlockId(null);
      setActiveWord(null);
      setPhase('idle');
      setGameResult(null);
      setReadyGame(true);
    } catch {
      // keep UI
    }
  }, [authFetch]);

  if (!ready || gateChecking) return <Loader />;

  if (gateBlocked) {
    return (
      <div
        style={{
          minHeight: '100dvh',
          background: 'var(--void-01)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          textAlign: 'center',
          gap: '20px',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '9px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#FF3B5C',
            marginBottom: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            justifyContent: 'center',
          }}
        >
          <span style={{ width: '16px', height: '1px', background: '#FF3B5C', display: 'block' }} />
          Access Denied
          <span style={{ width: '16px', height: '1px', background: '#FF3B5C', display: 'block' }} />
        </div>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px,6vw,56px)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            color: 'var(--ink-primary)',
            margin: 0,
            lineHeight: 1,
          }}
        >
          Elite is<br />
          <span style={{ color: '#FF3B5C' }}>locked.</span>
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            color: 'var(--ink-tertiary)',
            lineHeight: 1.8,
            maxWidth: '300px',
          }}
        >
          Mint your Easy tier certificate on Base to unlock Elite Mode — Slang Jenga.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '280px' }}>
          <Link
            href="/learn/easy"
            style={{
              display: 'block',
              padding: '14px 28px',
              textAlign: 'center',
              background: '#9D6FFF',
              color: '#050508',
              fontFamily: 'var(--font-display)',
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '-0.01em',
              textDecoration: 'none',
            }}
          >
            Play Easy →
          </Link>
          <Link
            href="/certificate"
            style={{
              display: 'block',
              padding: '14px 28px',
              textAlign: 'center',
              background: 'transparent',
              color: 'var(--ink-tertiary)',
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              border: '1px solid var(--void-05)',
            }}
          >
            View Certificates
          </Link>
        </div>
      </div>
    );
  }

  if (!readyGame) return <Loader />;

  const remaining = Math.max(0, blocks.length - pulledCount);
  const survivedGame = gameResult?.survived ?? false;
  const isVictory = survivedGame && (gameResult?.pulledCount ?? 0) >= MIN_PULLS;

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'var(--void-01)',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(5,5,8,0.98)',
          borderBottom: '1px solid var(--void-05)',
          padding: '0 clamp(12px,4vw,48px)',
        }}
      >
        <div
          style={{
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <Link
            href="/certificate"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-tertiary)',
              textDecoration: 'none',
              flexShrink: 0,
              padding: '8px 0',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            ← Back
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--ink-primary)',
              }}
            >
              Pull<span style={{ color: '#9D6FFF' }}>Chain</span>
            </span>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '8px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: ACCENT,
                border: `1px solid ${ACCENT}44`,
                padding: '2px 7px',
              }}
            >
              elite
            </span>
          </div>

          <LivesBar lives={lives} maxLives={3} />
        </div>

        <div style={{ paddingBottom: '10px' }}>
          <StabilityBar stability={stability} showLabel />
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 'clamp(16px,3vh,40px) 12px clamp(60px,8vh,100px)',
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <span
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '13px',
              fontWeight: 900,
              color: ACCENT,
            }}
          >
            {remaining}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-tertiary)',
            }}
          >
            slang blocks remaining
          </span>

          {pulledCount > 0 && phase !== 'result' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                marginLeft: '8px',
                fontFamily: 'var(--font-body)',
                fontSize: '8px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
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

      <AnimatePresence>
        {(phase === 'topic' || phase === 'quiz' || phase === 'result') && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 60,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              background: 'rgba(2,2,5,0.92)',
              padding: '0',
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '520px',
                maxHeight: '92dvh',
                overflowY: 'auto',
                padding: 'clamp(12px,3vw,24px)',
                paddingBottom: 'calc(clamp(12px,3vw,24px) + env(safe-area-inset-bottom, 0px))',
              }}
            >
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
                    seed={seedRef.current}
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
  isVictory,
  survivedGame,
  score,
  pulled,
  total,
  onReplay,
}: {
  isVictory: boolean;
  survivedGame: boolean;
  score: number;
  pulled: number;
  total: number;
  onReplay: () => void;
}) {
  const headingColor = isVictory ? ACCENT : survivedGame ? '#FACC15' : 'var(--red)';
  const headingWord = isVictory ? 'BASED.' : survivedGame ? 'SO CLOSE.' : 'REKT.';
  const headingLabel = isVictory ? 'Slang Mastered' : survivedGame ? 'Not Enough' : 'Tower Collapsed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', damping: 22, stiffness: 180 }}
      style={{
        background: 'var(--void-02)',
        border: `1px solid ${headingColor}33`,
        padding: 'clamp(20px,4vw,32px) clamp(16px,4vw,28px)',
        boxShadow: `0 0 48px ${headingColor}18`,
      }}
    >
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '9px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: headingColor,
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
          }}
        >
          <span style={{ width: '20px', height: '1px', background: 'currentColor', display: 'block' }} />
          {headingLabel}
          <span style={{ width: '20px', height: '1px', background: 'currentColor', display: 'block' }} />
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px,8vw,72px)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            color: headingColor,
            lineHeight: 1,
          }}
        >
          {headingWord}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3px',
          marginBottom: '24px',
          background: 'var(--void-05)',
          border: '1px solid var(--void-05)',
        }}
      >
        {[
          { label: 'Correct', value: String(score) },
          { label: 'Cleared', value: `${pulled}/${total}` },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'var(--void-03)', padding: '14px 18px' }}>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--ink-tertiary)',
                marginBottom: '6px',
              }}
            >
              {label}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: 'clamp(22px,5vw,28px)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: ACCENT,
                lineHeight: 1,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>

      {isVictory && (
        <div
          style={{
            padding: '14px 18px',
            marginBottom: '16px',
            background: `${ACCENT}10`,
            border: `1px solid ${ACCENT}33`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              color: ACCENT,
            }}
          >
            🏆 Trench Certified — You speak degen fluently
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button
          onClick={onReplay}
          style={{
            width: '100%',
            padding: 'clamp(13px,3vw,15px)',
            background: isVictory ? ACCENT : 'transparent',
            color: isVictory ? '#050508' : 'var(--ink-secondary)',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(12px,3vw,14px)',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            border: isVictory ? 'none' : '1px solid var(--void-05)',
            cursor: 'pointer',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          {isVictory ? 'Play Again ⚡' : 'Try Again'}
        </button>

        <Link
          href="/leaderboard?difficulty=easy&mode=elite"
          style={{
            display: 'block',
            textAlign: 'center',
            padding: 'clamp(13px,3vw,15px)',
            background: 'transparent',
            color: 'var(--ink-tertiary)',
            fontFamily: 'var(--font-body)',
            fontSize: '9px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            border: '1px solid var(--void-05)',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          View Elite Leaderboard →
        </Link>

        <Link
          href="/certificate"
          style={{
            display: 'block',
            textAlign: 'center',
            fontFamily: 'var(--font-body)',
            fontSize: '9px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--ink-tertiary)',
            textDecoration: 'none',
            paddingTop: '8px',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          ← Back to Certificates
        </Link>
      </div>
    </motion.div>
  );
}
