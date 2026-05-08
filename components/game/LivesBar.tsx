'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface LivesBarProps {
  lives: number;
  maxLives?: number;
}

export default function LivesBar({ lives, maxLives = 3 }: LivesBarProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] font-mono text-white/25 uppercase tracking-widest">
        Lives
      </span>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: maxLives }, (_, i) => {
          const alive = i < lives;
          return (
            <motion.div
              key={i}
              layout
              initial={false}
              animate={
                alive
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.75, opacity: 0.25 }
              }
              transition={{ type: 'spring', damping: 14, stiffness: 260, delay: i * 0.04 }}
              className={[
                'w-7 h-7 rounded-full flex items-center justify-center',
                'border transition-colors duration-300',
                alive
                  ? 'border-red-400/40 bg-red-400/10'
                  : 'border-white/[0.07] bg-white/[0.02]',
              ].join(' ')}
            >
              <span
                className={[
                  'text-sm leading-none select-none transition-opacity duration-300',
                  alive ? 'opacity-100' : 'opacity-20',
                ].join(' ')}
              >
                ♥
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Last life warning */}
      <AnimatePresence>
        {lives === 1 && (
          <motion.span
            key="last-life"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            className="text-[11px] font-mono text-red-400/65 uppercase tracking-wider"
          >
            Last life
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
