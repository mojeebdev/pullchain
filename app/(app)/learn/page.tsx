'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { easyWords } from '@/lib/words/easy';
import { mediumWords } from '@/lib/words/medium';
import { hardWords } from '@/lib/words/hard';

const DIFFICULTIES = [
  {
    id: 'easy',
    label: 'Easy',
    sub: 'Crypto Basics',
    desc: 'HODLing, wallets, gas fees — the fundamentals every trader needs to know.',
    words: easyWords.length,
    emoji: '🟢',
    border: 'border-purple-500/25',
    glow:   'hover:shadow-[0_0_32px_rgba(124,58,237,0.12)]',
    badge:  'text-purple-300 bg-purple-500/10 border-purple-500/20',
    bg:     'bg-gradient-to-br from-purple-500/[0.07] to-transparent',
  },
  {
    id: 'medium',
    label: 'Medium',
    sub: 'DeFi & Protocols',
    desc: 'AMMs, liquidity pools, yield farming — go deeper into on-chain mechanics.',
    words: mediumWords.length,
    emoji: '🟡',
    border: 'border-yellow-400/20',
    glow:   'hover:shadow-[0_0_32px_rgba(250,204,21,0.08)]',
    badge:  'text-yellow-300 bg-yellow-400/10 border-yellow-400/20',
    bg:     'bg-gradient-to-br from-yellow-400/[0.05] to-transparent',
  },
  {
    id: 'hard',
    label: 'Hard',
    sub: 'Trenches Only',
    desc: 'Obscure protocols, high-risk strategies — for those deep in the meta.',
    words: hardWords.length,
    emoji: '🔴',
    border: 'border-red-400/20',
    glow:   'hover:shadow-[0_0_32px_rgba(239,68,68,0.08)]',
    badge:  'text-red-300 bg-red-400/10 border-red-400/20',
    bg:     'bg-gradient-to-br from-red-400/[0.05] to-transparent',
  },
] as const;

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-[#050508] flex flex-col items-center px-4 py-12">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-10"
      >
        <Link href="/" className="text-[11px] font-mono text-white/25 hover:text-white/50 transition-colors uppercase tracking-[0.2em]">
          ← PullChain
        </Link>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Choose your difficulty
        </h1>
        <p className="mt-2 text-sm text-white/35 max-w-[280px] mx-auto leading-relaxed">
          Pull blocks · read the term · ace the quiz — don't topple the tower.
        </p>
      </motion.div>

      {/* Difficulty cards */}
      <div className="w-full max-w-sm space-y-3">
        {DIFFICULTIES.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 + 0.1, type: 'spring', damping: 20, stiffness: 200 }}
          >
            <Link href={`/learn/${d.id}`}>
              <div
                className={[
                  'group relative rounded-2xl border p-5 cursor-pointer',
                  'transition-all duration-200 active:scale-[0.98]',
                  d.bg, d.border, d.glow,
                ].join(' ')}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${d.badge}`}>
                        {d.label}
                      </span>
                      <span className="text-[11px] font-mono text-white/25">
                        {d.words} terms
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-white leading-tight">
                      {d.sub}
                    </h2>
                    <p className="mt-1 text-[13px] text-white/45 leading-relaxed">
                      {d.desc}
                    </p>
                  </div>
                  <span className="shrink-0 text-white/20 group-hover:text-white/55 transition-colors text-xl mt-0.5">
                    →
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Rules note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="mt-10 flex items-center gap-4 text-[11px] font-mono text-white/20 uppercase tracking-widest"
      >
        <span>♥ ♥ ♥ 3 lives</span>
        <span className="text-white/10">·</span>
        <span>tower falls = game over</span>
      </motion.div>

    </main>
  );
}
