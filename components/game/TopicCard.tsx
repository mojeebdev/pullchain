'use client';

import { motion } from 'framer-motion';
import type { Word } from '@/lib/words/easy';

// Per-category accent colours
const CATEGORY_STYLES: Record<string, string> = {
  Slang:      'text-purple-300 bg-purple-500/10 border-purple-500/25',
  Security:   'text-red-300    bg-red-500/10    border-red-500/25',
  DeFi:       'text-blue-300   bg-blue-500/10   border-blue-500/25',
  NFT:        'text-pink-300   bg-pink-500/10   border-pink-500/25',
  Tokenomics: 'text-yellow-300 bg-yellow-400/10 border-yellow-400/25',
};

const DEFAULT_CATEGORY = 'text-purple-300 bg-purple-500/10 border-purple-500/25';

interface TopicCardProps {
  word: Word;
  /** Called when user taps "Take the Quiz →" */
  onContinue: () => void;
}

export default function TopicCard({ word, onContinue }: TopicCardProps) {
  const categoryStyle = CATEGORY_STYLES[word.category] ?? DEFAULT_CATEGORY;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.97 }}
      transition={{ type: 'spring', damping: 22, stiffness: 180 }}
      className="w-full max-w-sm rounded-2xl bg-[#0D0D14] border border-purple-500/20 overflow-hidden shadow-[0_0_48px_rgba(124,58,237,0.10)]"
    >
      {/* ── Header ── */}
      <div className="px-5 pt-5 pb-4 border-b border-white/[0.05]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-white tracking-tight leading-tight">
              {word.term}
            </h2>
            <span
              className={`mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${categoryStyle}`}
            >
              {word.category}
            </span>
          </div>

          {/* Icon badge */}
          <div className="shrink-0 w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center">
            <span className="text-yellow-400 text-base leading-none">⚡</span>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-5 py-4 space-y-4">
        {/* Definition */}
        <Section label="Definition">
          <p className="text-sm text-white/80 leading-relaxed">{word.definition}</p>
        </Section>

        {/* Use Case */}
        <Section label="Use Case">
          <p className="text-sm text-white/65 leading-relaxed">{word.useCase}</p>
        </Section>

        {/* Trench Example */}
        <div className="rounded-xl bg-yellow-400/[0.05] border border-yellow-400/15 px-4 py-3">
          <p className="text-[11px] font-mono text-yellow-400/50 uppercase tracking-widest mb-1.5">
            From the Trenches
          </p>
          <p className="text-sm text-yellow-300/75 italic leading-relaxed">
            "{word.trenchExample}"
          </p>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="px-5 pb-5">
        <button
          onClick={onContinue}
          className="w-full py-3 rounded-xl bg-purple-500 hover:bg-purple-500/85 active:scale-[0.98] text-white font-semibold text-sm tracking-wide transition-all duration-150 shadow-[0_0_20px_rgba(124,58,237,0.22)]"
        >
          Take the Quiz →
        </button>
      </div>
    </motion.div>
  );
}

// Small reusable label + content section
function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-mono text-white/25 uppercase tracking-widest mb-1.5">
        {label}
      </p>
      {children}
    </div>
  );
}
