'use client';

import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

interface StabilityBarProps {
  /** 0 = collapsed, 100 = fully stable. */
  stability: number;
  showLabel?: boolean;
}

export default function StabilityBar({ stability, showLabel = true }: StabilityBarProps) {
  // Smooth spring so the bar glides rather than snapping
  const springVal = useSpring(stability, { damping: 18, stiffness: 85 });
  const widthPct  = useTransform(springVal, [0, 100], ['0%', '100%']);

  // Keep spring in sync with prop changes
  useEffect(() => {
    springVal.set(stability);
  }, [stability, springVal]);

  const isStable   = stability >= 70;
  const isWarning  = stability >= 40 && stability < 70;
  const isCritical = stability < 40;

  const labelText  = isStable ? 'Stable' : isWarning ? 'Shaky' : 'Critical';
  const labelColor = isStable ? 'text-purple-400' : isWarning ? 'text-yellow-400' : 'text-red-400';
  const barColor   = isStable ? 'bg-purple-500'   : isWarning ? 'bg-yellow-400'   : 'bg-red-500';

  return (
    <div className="w-full space-y-1.5">
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono text-white/25 uppercase tracking-widest">
            Stability
          </span>
          <span className={`text-[11px] font-mono font-bold uppercase tracking-wider transition-colors duration-500 ${labelColor}`}>
            {labelText} — {stability}%
          </span>
        </div>
      )}

      {/* Track */}
      <div className="relative h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
        {/* Filled bar */}
        <motion.div
          className={`h-full rounded-full transition-colors duration-500 ${barColor}`}
          style={{ width: widthPct }}
        />

        {/* Shimmer on stable state */}
        {isStable && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', repeatDelay: 1.2 }}
          />
        )}
      </div>

      {/* Critical pulse */}
      {isCritical && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-1.5"
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-red-500"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 0.75, repeat: Infinity }}
          />
          <span className="text-[10px] font-mono text-red-400/60 uppercase tracking-widest">
            One wrong pull = collapse
          </span>
        </motion.div>
      )}
    </div>
  );
}
