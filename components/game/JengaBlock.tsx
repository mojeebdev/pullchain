'use client';

import { motion } from 'framer-motion';
import { TowerBlock } from '@/components/game/types';

interface JengaBlockProps {
  block: TowerBlock;
  /** Currently selected — animating out to the side. */
  isActive: boolean;
  /** Row has ≤1 block remaining — structurally risky. */
  isDangerous: boolean;
  /** Another block is active; disable interaction. */
  isDisabled: boolean;
  /** Odd-row visual alternation to mimic 90° Jenga layers. */
  isAlternate: boolean;
  onSelect: (block: TowerBlock) => void;
}

export default function JengaBlock({
  block,
  isActive,
  isDangerous,
  isDisabled,
  isAlternate,
  onSelect,
}: JengaBlockProps) {
  const height = isAlternate ? 'h-7' : 'h-8';
  const canClick = !isDisabled && !isActive && !block.isPulled;

  // Render empty slot where block used to be
  if (block.isPulled) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className={`flex-1 ${height} rounded-sm border border-dashed border-white/[0.07] bg-white/[0.01]`}
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.button
      // Slide out to the right when active, spring back if cancelled
      animate={{
        x: isActive ? [0, 5, 190] : 0,
        opacity: isActive ? [1, 1, 0] : 1,
      }}
      transition={
        isActive
          ? { duration: 0.38, ease: [0.4, 0, 0.2, 1] }
          : { type: 'spring', stiffness: 280, damping: 22 }
      }
      whileHover={canClick ? { y: -2, scale: 1.04 } : undefined}
      whileTap={canClick ? { scale: 0.97 } : undefined}
      onClick={() => canClick && onSelect(block)}
      disabled={!canClick}
      aria-label={`Pull ${block.word.term}`}
      className={[
        'flex-1 relative flex items-center justify-center',
        height,
        'rounded-sm border text-[9px] sm:text-[10px] font-mono font-bold',
        'uppercase tracking-[0.07em] px-1 truncate select-none outline-none',
        'transition-colors duration-150',
        // Dangerous row styling
        isDangerous
          ? [
              'border-yellow-400/45 bg-yellow-400/[0.07] text-yellow-300',
              canClick ? 'hover:border-yellow-400/80 hover:bg-yellow-400/[0.13] hover:shadow-[0_0_10px_rgba(250,204,21,0.12)]' : '',
            ].join(' ')
          : [
              'border-purple-500/30 bg-purple-900/[0.12] text-purple-300',
              canClick ? 'hover:border-purple-400/60 hover:bg-purple-800/25' : '',
            ].join(' '),
        isActive ? 'border-yellow-400/70 shadow-[0_0_18px_rgba(250,204,21,0.18)]' : '',
        isDisabled ? 'cursor-not-allowed opacity-35' : canClick ? 'cursor-pointer' : '',
      ].join(' ')}
    >
      <span className="truncate leading-none pointer-events-none">{block.word.term}</span>

      {/* Danger pulse indicator */}
      {isDangerous && !isActive && (
        <motion.span
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0.5 right-0.5 text-yellow-400 text-[7px] leading-none pointer-events-none"
        >
          !
        </motion.span>
      )}
    </motion.button>
  );
}
