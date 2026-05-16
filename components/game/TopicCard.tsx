'use client';

import { motion } from 'framer-motion';
import type { Word } from '@/lib/words/types';

const CATEGORY_COLOR: Record<string, string> = {
  Slang: '#9D6FFF', Security: '#FF3B5C', DeFi: '#3B82F6',
  NFT: '#EC4899', Tokenomics: '#FACC15', Market: '#F97316',
  Blockchain: '#9D6FFF', Protocol: '#9D6FFF', Governance: '#A78BFA',
  Consensus: '#60A5FA', Scaling: '#34D399', Cryptography: '#F472B6',
  Infrastructure: '#94A3B8', Development: '#C084FC', Exchange: '#FB923C',
  Layer2: '#38BDF8',
};

interface TopicCardProps {
  word: Word;
  onContinue: () => void;
  onBack: () => void;
}

export default function TopicCard({ word, onContinue, onBack }: TopicCardProps) {
  const accent = CATEGORY_COLOR[word.category] ?? '#9D6FFF';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: 'spring', damping: 22, stiffness: 180 }}
      style={{
        width: '100%', background: 'var(--void-02)',
        border: `1px solid ${accent}33`,
        boxShadow: `0 0 48px ${accent}14`, overflow: 'hidden',
      }}
    >
      <div style={{ height: '2px', background: `linear-gradient(90deg, ${accent}88, ${accent}22)` }} />

      <div style={{
        padding: '20px 24px 16px', borderBottom: '1px solid var(--void-05)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px',
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '8px',
            letterSpacing: '0.18em', textTransform: 'uppercase',
            color: accent, marginBottom: '8px',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{ width: '12px', height: '1px', background: accent, display: 'block' }} />
            {word.category}
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 5vw, 36px)',
            fontWeight: 700, letterSpacing: '-0.03em',
            color: 'var(--ink-primary)', lineHeight: 1, margin: 0,
          }}>
            {word.term}
          </h2>
        </div>
        <div style={{
          width: '36px', height: '36px', flexShrink: 0,
          border: `1px solid ${accent}33`, background: `${accent}10`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-accent)', fontSize: '16px', color: accent,
        }}>⬡</div>
      </div>

      <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '8px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', marginBottom: '6px',
          }}>Definition</div>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px',
            color: 'var(--ink-secondary)', lineHeight: 1.8, margin: 0,
          }}>{word.definition}</p>
        </div>

        <div style={{ padding: '12px 14px', border: '1px solid var(--void-05)', background: 'var(--void-03)' }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '8px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', marginBottom: '6px',
          }}>Use Case</div>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '11px',
            color: 'var(--ink-tertiary)', lineHeight: 1.8, margin: 0,
          }}>{word.useCase}</p>
        </div>

        <div style={{
          padding: '12px 14px',
          border: `1px solid ${accent}22`, background: `${accent}08`,
          borderLeft: `2px solid ${accent}66`,
        }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '8px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: accent, marginBottom: '6px', opacity: 0.7,
          }}>From the Trenches</div>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '11px',
            color: accent, lineHeight: 1.8, margin: 0,
            fontStyle: 'italic', opacity: 0.85,
          }}>"{word.trenchExample}"</p>
        </div>
      </div>

      <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button
          onClick={onContinue}
          style={{
            width: '100%', padding: '14px',
            background: accent, color: '#050508',
            fontFamily: 'var(--font-display)', fontSize: '13px',
            fontWeight: 600, letterSpacing: '-0.01em',
            border: 'none', cursor: 'pointer', transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Take the Quiz →
        </button>
        <button
          onClick={onBack}
          style={{
            width: '100%', padding: '12px',
            background: 'transparent', color: 'var(--ink-tertiary)',
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.14em', textTransform: 'uppercase',
            border: '1px solid var(--void-05)', cursor: 'pointer',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.6')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          ← Put it back, pick another
        </button>
      </div>
    </motion.div>
  );
}
