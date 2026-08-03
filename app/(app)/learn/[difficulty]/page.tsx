'use client';

import { useState, useCallback, use, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePrivy } from '@privy-io/react-auth';
import { buildTower, applyPulledState, TowerBlock } from '@/components/game/types';
import {
  GAME_CONFIG,
  difficultySchema,
  type Difficulty,
} from '@/lib/game-config';
import { wordsFromTopicIds } from '@/lib/session-topics';
import type { Word } from '@/lib/words/types';
import type { QuizCompleteResult } from '@/components/game/QuizPanel';
import JengaTower from '@/components/game/JengaTower';
import TopicCard from '@/components/game/TopicCard';
import QuizPanel from '@/components/game/QuizPanel';
import LivesBar from '@/components/game/LivesBar';
import StabilityBar from '@/components/game/StabilityBar';

const DIFF_COLOR: Record<string, string> = {
  easy: '#9D6FFF',
  medium: '#FACC15',
  hard: '#FF3B5C',
};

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

function applySessionToUI(
  session: SessionPayload,
  difficulty: Difficulty,
): {
  words: Word[];
  blocks: TowerBlock[];
  lives: number;
  stability: number;
  score: number;
  pulledCount: number;
} {
  const words = wordsFromTopicIds('learning', difficulty, session.topic_ids);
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

export default function GamePage({
  params,
}: {
  params: Promise<{ difficulty: string }>;
}) {
  const { difficulty: rawDifficulty } = use(params);
  const parsedDiff = difficultySchema.safeParse(rawDifficulty);
  const difficulty: Difficulty = parsedDiff.success ? parsedDiff.data : 'easy';
  const { getAccessToken, authenticated, ready } = usePrivy();
  const accentColor = DIFF_COLOR[difficulty] ?? '#9D6FFF';
  const minPulls = GAME_CONFIG[difficulty].certificateThreshold;

  const initOnceRef = useRef(false);
  const leaderboardSavedRef = useRef(false);
  const wordsRef = useRef<Word[]>([]);
  const seedRef = useRef('');

  const [blocks, setBlocks] = useState<TowerBlock[]>([]);
  const [stability, setStability] = useState(100);
  const [lives, setLives] = useState(3);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [activeWord, setActiveWord] = useState<Word | null>(null);
  const [phase, setPhase] = useState<'idle' | 'topic' | 'quiz' | 'result' | 'loading'>('loading');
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

  // Single init — Strict Mode safe; resumes exact server state when active session exists.
  useEffect(() => {
    if (!ready) return;
    if (!authenticated) return;
    if (initOnceRef.current) return;
    initOnceRef.current = true;

    async function init() {
      try {
        const res = await authFetch('/api/session', {
          method: 'POST',
          body: JSON.stringify({ difficulty, mode: 'learning' }),
        });
        const data = await res.json();
        if (!data.session) {
          setPhase('idle');
          return;
        }
        const session = data.session as SessionPayload;
        setSessionId(session.id);
        seedRef.current = session.seed;
        const ui = applySessionToUI(session, difficulty);
        wordsRef.current = ui.words;
        setBlocks(ui.blocks);
        setLives(ui.lives);
        setStability(ui.stability);
        setTotalCorrect(ui.score);
        setPulledCount(ui.pulledCount);
        setReadyGame(true);
        setPhase('idle');
      } catch {
        setPhase('idle');
      }
    }
    void init();
  }, [ready, authenticated, difficulty, authFetch]);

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

  const handleBack = useCallback(() => {
    setActiveBlockId(null);
    setActiveWord(null);
    setPhase('idle');
  }, []);

  const handleQuizComplete = useCallback(
    async (result: QuizCompleteResult) => {
      if (!activeWord) return;

      const response = await saveAttempt(activeWord, result);
      // Prefer server state; fall back to client estimates only if request failed.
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
        if (newPulled >= minPulls) await saveLeaderboard();
        setGameResult({
          survived: false,
          pulledCount: newPulled,
          totalCorrect: newScore,
        });
        setPhase('result');
        setActiveBlockId(null);
        return;
      }

      if (status === 'completed' || newPulled >= minPulls) {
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
      minPulls,
      saveLeaderboard,
    ],
  );

  const handleReplay = useCallback(async () => {
    leaderboardSavedRef.current = false;
    try {
      const res = await authFetch('/api/session', {
        method: 'POST',
        body: JSON.stringify({ difficulty, mode: 'learning', restart: true }),
      });
      const data = await res.json();
      if (!data.session) return;
      const session = data.session as SessionPayload;
      setSessionId(session.id);
      seedRef.current = session.seed;
      const ui = applySessionToUI(session, difficulty);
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
      // keep previous UI
    }
  }, [difficulty, authFetch]);

  const remaining = Math.max(0, blocks.length - pulledCount);
  const survivedGame = gameResult?.survived ?? false;
  const isVictory = survivedGame && (gameResult?.pulledCount ?? 0) >= minPulls;
  const certUnlocked = pulledCount >= minPulls && phase === 'idle';

  if (!ready || phase === 'loading' || !readyGame) {
    return (
      <div
        style={{
          minHeight: '100dvh',
          background: 'var(--void-01)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--ink-tertiary)',
          fontFamily: 'var(--font-body)',
          fontSize: '11px',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
        }}
      >
        Loading session…
      </div>
    );
  }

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
            href="/learn"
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
                color: accentColor,
                border: `1px solid ${accentColor}44`,
                padding: '2px 7px',
              }}
            >
              {difficulty}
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
              color: accentColor,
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
            blocks remaining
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
                color: pulledCount >= minPulls ? accentColor : 'var(--ink-tertiary)',
                border: `1px solid ${pulledCount >= minPulls ? accentColor + '44' : 'var(--void-05)'}`,
                padding: '2px 8px',
                transition: 'all 0.3s',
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
                    onBack={handleBack}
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
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            style={{
              position: 'fixed',
              bottom: 'calc(20px + env(safe-area-inset-bottom, 0px))',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 55,
              width: 'calc(100% - 32px)',
              maxWidth: '480px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '14px 18px',
              background: accentColor,
              boxShadow: `0 8px 32px ${accentColor}44`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '13px',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: '#050508',
                  marginBottom: '2px',
                }}
              >
                🏆 Certificate Unlocked
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '9px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'rgba(5,5,8,0.6)',
                }}
              >
                {pulledCount} blocks pulled · Keep playing or claim now
              </div>
            </div>
            <Link
              href={`/certificate/mint?difficulty=${difficulty}`}
              style={{
                flexShrink: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '-0.01em',
                color: accentColor,
                background: '#050508',
                padding: '9px 16px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              Mint Now →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultScreen({
  isVictory,
  survivedGame,
  score,
  pulled,
  total,
  minPulls,
  difficulty,
  accentColor,
  onReplay,
}: {
  isVictory: boolean;
  survivedGame: boolean;
  score: number;
  pulled: number;
  total: number;
  minPulls: number;
  difficulty: string;
  accentColor: string;
  onReplay: () => void;
}) {
  const shortfall = survivedGame && !isVictory;
  const needed = minPulls - pulled;
  const headingColor = isVictory ? accentColor : shortfall ? '#FACC15' : 'var(--red)';
  const headingLabel = isVictory
    ? 'Tower Survived'
    : shortfall
      ? 'Not Enough Blocks'
      : 'Tower Collapsed';
  const headingWord = isVictory ? 'WAGMI.' : shortfall ? 'SO CLOSE.' : 'REKT.';
  const certPct = Math.min((pulled / minPulls) * 100, 100);

  const shareText = encodeURIComponent(
    `Just cleared ${pulled} blocks on PullChain ${difficulty} tier 🏆\n\nPull blocks. Master crypto.\npullchain.fun @PullChainFun`,
  );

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
          marginBottom: '16px',
          background: 'var(--void-05)',
          border: '1px solid var(--void-05)',
        }}
      >
        {[
          { label: 'Correct', value: String(score) },
          { label: 'Pulled', value: `${pulled}/${total}` },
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
                color: accentColor,
                lineHeight: 1,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '6px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--ink-tertiary)',
            }}
          >
            Certificate threshold
          </span>
          <span
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '11px',
              fontWeight: 900,
              color: isVictory ? accentColor : 'var(--ink-tertiary)',
            }}
          >
            {Math.min(pulled, minPulls)}/{minPulls}
          </span>
        </div>
        <div style={{ height: '4px', background: 'var(--void-05)', position: 'relative', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${certPct}%` }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            style={{
              position: 'absolute',
              inset: '0 auto 0 0',
              height: '100%',
              background: isVictory ? accentColor : shortfall ? 'rgba(250,204,21,0.6)' : 'var(--red)',
            }}
          />
        </div>
        {shortfall && (
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.1em',
              color: 'var(--ink-tertiary)',
              marginTop: '6px',
              textAlign: 'center',
            }}
          >
            Pull {needed} more block{needed !== 1 ? 's' : ''} to unlock the certificate
          </p>
        )}
        {isVictory && (
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '9px',
              letterSpacing: '0.1em',
              color: accentColor,
              marginTop: '6px',
              textAlign: 'center',
            }}
          >
            ✓ Certificate unlocked — mint it on Base
          </p>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {isVictory && (
          <Link
            href={`/certificate/mint?difficulty=${difficulty}`}
            style={{
              display: 'block',
              width: '100%',
              padding: 'clamp(13px,3vw,16px)',
              background: accentColor,
              color: '#050508',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(13px,3.5vw,15px)',
              fontWeight: 600,
              letterSpacing: '-0.01em',
              textAlign: 'center',
              textDecoration: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            Mint Certificate on Base →
          </Link>
        )}

        <button
          onClick={onReplay}
          style={{
            width: '100%',
            padding: 'clamp(13px,3vw,15px)',
            background: 'transparent',
            color: 'var(--ink-secondary)',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(12px,3vw,14px)',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            border: '1px solid var(--void-05)',
            cursor: 'pointer',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          Play Again
        </button>
        <a
          href={`https://twitter.com/intent/tweet?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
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
          Share on X →
        </a>

        <Link
          href="/learn"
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
          ← Change Difficulty
        </Link>
      </div>
    </motion.div>
  );
}
