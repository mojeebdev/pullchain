'use client';

import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

interface StabilityBarProps {
  stability: number;
  showLabel?: boolean;
}

export default function StabilityBar({ stability, showLabel = true }: StabilityBarProps) {
  const springVal = useSpring(stability, { damping: 18, stiffness: 85 });
  const widthPct  = useTransform(springVal, [0, 100], ['0%', '100%']);

  useEffect(() => { springVal.set(stability); }, [stability, springVal]);

  const isStable   = stability >= 70;
  const isWarning  = stability >= 40 && stability < 70;
  const isCritical = stability < 40;

  const barColor   = isStable ? '#7C3AED' : isWarning ? '#FACC15' : '#FF3B5C';
  const labelColor = isStable ? '#9D6FFF' : isWarning ? '#FACC15' : '#FF3B5C';
  const labelText  = isStable ? 'Stable' : isWarning ? 'Shaky' : 'Critical';

  return (
    <div style={{ width: '100%' }}>
      {showLabel && (
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '6px',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)',
          }}>Stability</span>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            fontWeight: 700, color: labelColor,
            transition: 'color 0.5s',
          }}>
            {labelText} — {stability}%
          </span>
        </div>
      )}

      {/* Track */}
      <div style={{
        position: 'relative', height: '3px', width: '100%',
        background: 'var(--void-05)', overflow: 'hidden',
      }}>
        <motion.div
          style={{
            height: '100%',
            width: widthPct,
            background: barColor,
            transition: 'background 0.5s',
          }}
        />
        {/* Shimmer on stable */}
        {isStable && (
          <motion.div
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
            }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
          />
        )}
      </div>

      {/* Critical pulse */}
      {isCritical && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            marginTop: '6px',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}
        >
          <motion.div
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 0.75, repeat: Infinity }}
            style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#FF3B5C' }}
          />
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'rgba(255,59,92,0.6)',
          }}>One wrong pull = collapse</span>
        </motion.div>
      )}
    </div>
  );
}
