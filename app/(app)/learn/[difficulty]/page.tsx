'use client';

import { useState, useCallback, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { easyWords } from '@/lib/words/easy';
import type { Word } from '@/lib/words/easy';
import { mediumWords } from '@/lib/words/medium';
import { hardWords } from '@/lib/words/hard';
import { buildTower } from '@/components/game/types';
import type { TowerBlock } from '@/components/game/types';
import JengaTower from '@/components/game/JengaTower';
import TopicCard from '@/components/game/TopicCard';
import QuizPanel from '@/components/game/QuizPanel';
import LivesBar from '@/components/game/LivesBar';
import StabilityBar from '@/components/game/StabilityBar';

// ─── Stability damage table by correct answer count ─────────────────────────
// Index = number of correct answers (0–4). Higher correct = less damage.
const STABILITY_DAMAGE = [22, 14, 8, 3, 0] as const;

// Extra damage for pulling the last block in a row (structurally dangerous)
const DANGEROUS_BONUS = 5;

// ─── Word list by difficulty ─────────────────────────────────────────────────
function getWords(difficulty: string): Word[] {
  if (difficulty === 'medium') return mediumWords as unknown as Word[];
  if (difficulty === 'hard')   return hardWords   as unknown as Word[];
  return easyWords;
}

// ─── Page ────────────────────────────────────────────────────────────────────

interface Props {
  params: Promise<{ difficulty: string }>;
}

export default function GamePage({ params }: Props) {
  const { difficulty } = use(params);
  const words = getWords(difficulty);

  // ── Game state ──
  const [blocks, setBlocks]           = useState<TowerBlock[]>(() => buildTower(words));
  const [stability, setStability]     = useState(100);
  const [lives, setLives]             = useState(3);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [activeWord, setActiveWord]   = useState<Word | null>(null);
  const [phase, setPhase]             = useState<'idle' | 'topic' | 'quiz' | 'result'>('idle');
  const [totalCorrect, setTotalCorrect] = useState(0);

  // ── Helpers ──
  const isBlockDangerous = useCallback(
    (blockId: string) => {
      const block = blocks.find((b) => b.id === blockId);
      if (!block) return false;
      return blocks.filter((b) => b.row === block.row && !b.isPulled).length === 1;
    },
    [blocks]
  );

  // ── Block selected: animate out, then show topic card ──
  const handleBlockSelect = useCallback(
    (block: TowerBlock) => {
      if (phase !== 'idle') return;
      setActiveBlockId(block.id);
      // Wait for slide-out animation (~420 ms) then reveal card
      setTimeout(() => {
        setActiveWord(block.word);
        setPhase('topic');
      }, 420);
    },
    [phase]
  );

  // ── Quiz finished ──
  const handleQuizComplete = useCallback(
    (correct: number, total: number) => {
      const damage      = STABILITY_DAMAGE[correct] ?? 0;
      const dangerous   = activeBlockId ? isBlockDangerous(activeBlockId) : false;
      const totalDamage = damage + (dangerous ? DANGEROUS_BONUS : 0);

      const newStability = Math.max(0, stability - totalDamage);
      const newLives     = correct === 0 ? lives - 1 : lives;
      const newCorrect   = totalCorrect + correct;

      // Commit pulled block
      setBlocks((prev) =>
        prev.map((b) => (b.id === activeBlockId ? { ...b, isPulled: true } : b))
      );
      setStability(newStability);
      setLives(newLives);
      setTotalCorrect(newCorrect);

      // Check end conditions — exclude active block since it's about to be marked pulled
      const allGone = blocks.filter((b) => !b.isPulled && b.id !== activeBlockId).length === 0;
      if (newStability <= 0 || newLives <= 0 || allGone) {
        setPhase('result');
        setActiveBlockId(null);
        return;
      }

      // Next turn
      setActiveBlockId(null);
      setActiveWord(null);
      setPhase('idle');
    },
    [activeBlockId, stability, lives, totalCorrect, blocks, isBlockDangerous]
  );

  // ── Replay ──
  const handleReplay = useCallback(() => {
    setBlocks(buildTower(words));
    setStability(100);
    setLives(3);
    setActiveBlockId(null);
    setActiveWord(null);
    setPhase('idle');
    setTotalCorrect(0);
  }, [words]);

  // ── Derived ──
  const pulledCount  = blocks.filter((b) => b.isPulled).length;
  const isVictory    = phase === 'result' && lives > 0 && stability > 0;

  return (
    <main className="min-h-screen bg-[#050508] flex flex-col">

      {/* ── HUD ── */}
      <div className="sticky top-0 z-10 bg-[#050508]/92 backdrop-blur-md border-b border-white/[0.05] px-4 py-3 space-y-2.5">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/learn"
            className="text-[11px] font-mono text-white/25 hover:text-white/55 transition-colors uppercase tracking-widest shrink-0"
          >
            ← Back
          </Link>
          <span className="text-[11px] font-mono text-white/20 uppercase tracking-widest capitalize">
            {difficulty}
          </span>
          <LivesBar lives={lives} maxLives={3} />
        </div>
        <StabilityBar stability={stability} showLabel />
      </div>

      {/* ── Tower ── */}
      <div className="flex-1 flex flex-col items-center justify-start px-4 pt-8 pb-28">
        {/* Block count badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 text-[11px] font-mono text-white/20 uppercase tracking-widest"
        >
          {blocks.length - pulledCount} blocks remaining
        </motion.div>

        <JengaTower
          blocks={blocks}
          stability={stability}
          activeBlockId={activeBlockId}
          onBlockSelect={handleBlockSelect}
        />
      </div>

      {/* ── Overlays ── */}
      <AnimatePresence>
        {(phase === 'topic' || phase === 'quiz' || phase === 'result') && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-20 flex items-end sm:items-center justify-center px-4 pb-6 sm:pb-0 bg-black/65 backdrop-blur-sm"
          >
            <AnimatePresence mode="wait">

              {phase === 'topic' && activeWord && (
                <TopicCard
                  key="topic"
                  word={activeWord}
                  onContinue={() => setPhase('quiz')}
                />
              )}

              {phase === 'quiz' && activeWord && (
                <QuizPanel
                  key="quiz"
                  word={activeWord}
                  allWords={words}
                  onComplete={handleQuizComplete}
                />
              )}

              {phase === 'result' && (
                <ResultScreen
                  key="result"
                  isVictory={isVictory}
                  score={totalCorrect}
                  pulled={pulledCount}
                  total={blocks.length}
                  difficulty={difficulty}
                  onReplay={handleReplay}
                />
              )}

            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

// ─── Result screen ────────────────────────────────────────────────────────────

function ResultScreen({
  isVictory,
  score,
  pulled,
  total,
  difficulty,
  onReplay,
}: {
  isVictory: boolean;
  score: number;
  pulled: number;
  total: number;
  difficulty: string;
  onReplay: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', damping: 22, stiffness: 180 }}
      className="w-full max-w-sm rounded-2xl bg-[#0D0D14] border border-purple-500/20 p-7 text-center space-y-5 shadow-[0_0_48px_rgba(124,58,237,0.12)]"
    >
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: 'spring', damping: 14 }}
        className="text-5xl"
      >
        {isVictory ? '🏆' : '💀'}
      </motion.div>

      <div>
        <h2 className="font-display text-2xl font-bold text-white tracking-tight">
          {isVictory ? 'Tower Survived' : 'Tower Collapsed'}
        </h2>
        <p className="mt-1.5 text-sm text-white/40 leading-relaxed">
          {isVictory
            ? 'You pulled every block and kept your knowledge standing.'
            : 'The tower fell — but the trenches taught you something.'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatBox label="Correct" value={String(score)} />
        <StatBox label="Pulled" value={`${pulled} / ${total}`} />
      </div>

      <div className="space-y-2 pt-1">
        <button
          onClick={onReplay}
          className="w-full py-3 rounded-xl bg-purple-500 hover:bg-purple-500/85 active:scale-[0.98] text-white font-semibold text-sm tracking-wide transition-all duration-150 shadow-[0_0_20px_rgba(124,58,237,0.2)]"
        >
          Play Again
        </button>
        <Link href="/learn" className="block">
          <button className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.09] text-white/50 font-semibold text-sm transition-all duration-150">
            Change Difficulty
          </button>
        </Link>
      </div>
    </motion.div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] px-4 py-3">
      <p className="text-[10px] font-mono text-white/25 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-2xl font-display font-bold text-white">{value}</p>
    </div>
  );
}
