'use client';

import { motion } from 'framer-motion';
import { TowerBlock } from '@/components/game/types';

interface JengaBlockProps {
  block: TowerBlock;
  isActive: boolean;
  isDangerous: boolean;
  isDisabled: boolean;
  isAlternate: boolean;
  onSelect: (block: TowerBlock) => void;
}

export default function JengaBlock({
  block, isActive, isDangerous, isDisabled, isAlternate, onSelect,
}: JengaBlockProps) {
  const canClick = !isDisabled && !isActive && !block.isPulled;
  const height   = isAlternate ? '28px' : '32px';

  // Empty slot
  if (block.isPulled) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        style={{
          flex: 1, height,
          border: '1px dashed var(--void-05)',
          background: 'transparent',
        }}
        aria-hidden
      />
    );
  }

  const borderColor = isDangerous
    ? 'rgba(250,204,21,0.4)'
    : isActive
      ? 'rgba(124,58,237,0.7)'
      : 'rgba(124,58,237,0.22)';

  const bgColor = isDangerous
    ? 'rgba(250,204,21,0.06)'
    : 'rgba(124,58,237,0.08)';

  const textColor = isDangerous ? '#FACC15' : '#9D6FFF';

  return (
    <motion.button
      animate={{
        x: isActive ? [0, 5, 190] : 0,
        opacity: isActive ? [1, 1, 0] : 1,
      }}
      transition={
        isActive
          ? { duration: 0.38, ease: [0.4, 0, 0.2, 1] }
          : { type: 'spring', stiffness: 280, damping: 22 }
      }
      whileHover={canClick ? { y: -2, scale: 1.03 } : undefined}
      whileTap={canClick ? { scale: 0.97 } : undefined}
      onClick={() => canClick && onSelect(block)}
      disabled={!canClick}
      aria-label={`Pull ${block.word.term}`}
      style={{
        flex: 1, height,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${borderColor}`,
        background: bgColor,
        color: textColor,
        fontFamily: 'var(--font-body)',
        fontSize: '9px', fontWeight: 700,
        letterSpacing: '0.07em', textTransform: 'uppercase',
        overflow: 'hidden', padding: '0 4px',
        cursor: canClick ? 'pointer' : isDisabled ? 'not-allowed' : 'default',
        opacity: isDisabled ? 0.3 : 1,
        transition: 'border-color 0.15s, background 0.15s',
        position: 'relative',
        outline: 'none',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
      }}
    >
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', pointerEvents: 'none' }}>
        {block.word.term}
      </span>

      {/* Dangerous pulse */}
      {isDangerous && !isActive && (
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          style={{
            position: 'absolute', top: '2px', right: '3px',
            fontSize: '7px', color: '#FACC15', lineHeight: 1,
            pointerEvents: 'none',
          }}
        >!</motion.span>
      )}
    </motion.button>
  );
}
