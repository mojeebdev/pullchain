'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface LivesBarProps {
  lives: number;
  maxLives?: number;
}

export default function LivesBar({ lives, maxLives = 3 }: LivesBarProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <span style={{
        fontFamily: 'var(--font-body)', fontSize: '9px',
        letterSpacing: '0.16em', textTransform: 'uppercase',
        color: 'var(--ink-tertiary)',
      }}>Lives</span>

      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
        {Array.from({ length: maxLives }, (_, i) => {
          const alive = i < lives;
          return (
            <motion.div
              key={i}
              layout
              animate={alive ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0.2 }}
              transition={{ type: 'spring', damping: 14, stiffness: 260, delay: i * 0.04 }}
              style={{
                width: '28px', height: '28px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: `1px solid ${alive ? 'rgba(255,59,92,0.4)' : 'var(--void-05)'}`,
                background: alive ? 'rgba(255,59,92,0.08)' : 'transparent',
                transition: 'border-color 0.3s, background 0.3s',
              }}
            >
              <span style={{
                fontSize: '13px', lineHeight: 1,
                opacity: alive ? 1 : 0.15,
                transition: 'opacity 0.3s',
                color: 'var(--red)',
              }}>♥</span>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {lives === 1 && (
          <motion.span
            key="last"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            style={{
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(255,59,92,0.65)',
            }}
          >
            Last life
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
