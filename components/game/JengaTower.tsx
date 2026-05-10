'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef, useMemo } from 'react';
import JengaBlock from './JengaBlock';
import { TowerBlock } from '@/components/game/types';

interface JengaTowerProps {
  blocks: TowerBlock[];
  stability: number;
  activeBlockId: string | null;
  onBlockSelect: (block: TowerBlock) => void;
}

export default function JengaTower({ blocks, stability, activeBlockId, onBlockSelect }: JengaTowerProps) {
  const controls = useAnimation();
  const prevStability = useRef(stability);

  const rowMap = useMemo(() => {
    const map = new Map<number, (TowerBlock | undefined)[]>();
    for (const block of blocks) {
      if (!map.has(block.row)) map.set(block.row, [undefined, undefined, undefined]);
      map.get(block.row)![block.col] = block;
    }
    return map;
  }, [blocks]);

  const sortedRows = useMemo(
    () => [...rowMap.entries()].sort(([a], [b]) => b - a),
    [rowMap]
  );

  const dangerousIds = useMemo(() => {
    const ids = new Set<string>();
    for (const [, rowBlocks] of rowMap) {
      const alive = rowBlocks.filter((b): b is TowerBlock => !!b && !b.isPulled);
      if (alive.length === 1) ids.add(alive[0].id);
    }
    return ids;
  }, [rowMap]);

  useEffect(() => {
    if (stability < prevStability.current) {
      const drop = prevStability.current - stability;
      const mag  = Math.min((drop / 10) * 2.5, 3.5);
      controls.start({
        rotate: [0, -mag, mag, -mag * 0.6, mag * 0.6, -mag * 0.25, 0],
        transition: { duration: 0.55, ease: 'easeInOut' },
      });
    }
    prevStability.current = stability;
  }, [stability, controls]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', userSelect: 'none' }}>

      {/* Pull prompt */}
      <div style={{
        marginBottom: '20px',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7C3AED', display: 'block' }}
        />
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: '9px',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--ink-tertiary)',
        }}>Pull a block</span>
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7C3AED', display: 'block' }}
        />
      </div>

      {/* Tower */}
      <motion.div
        animate={controls}
        style={{
          transformOrigin: '50% 100%',
          width: '100%',
          maxWidth: '280px',
        }}
      >
        {sortedRows.map(([rowIndex, rowBlocks]) => {
          const isAlternate = rowIndex % 2 === 1;
          return (
            <div
              key={rowIndex}
              style={{
                display: 'flex', gap: '3px',
                marginBottom: '3px',
                padding: isAlternate ? '0 12px' : '0',
              }}
            >
              {([0, 1, 2] as const).map(col => {
                const block = rowBlocks[col];
                if (!block) return (
                  <div key={`ph-${rowIndex}-${col}`} style={{ flex: 1, height: '32px' }} aria-hidden />
                );
                return (
                  <JengaBlock
                    key={block.id}
                    block={block}
                    isActive={activeBlockId === block.id}
                    isDangerous={dangerousIds.has(block.id)}
                    isDisabled={activeBlockId !== null && activeBlockId !== block.id}
                    isAlternate={isAlternate}
                    onSelect={onBlockSelect}
                  />
                );
              })}
            </div>
          );
        })}

        {/* Base */}
        <div style={{
          marginTop: '4px', height: '3px',
          background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)',
        }} />
      </motion.div>

      {/* Critical warning */}
      {stability < 40 && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginTop: '16px',
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,59,92,0.7)',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#FF3B5C', display: 'block' }}
          />
          Tower critical
        </motion.div>
      )}
    </div>
  );
}
