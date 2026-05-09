'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef, useMemo } from 'react';
import JengaBlock from './JengaBlock';
import { TowerBlock } from '@/components/game/types';

interface JengaTowerProps {
  blocks: TowerBlock[];
  /** 0–100. Tower wobbles more as this drops. */
  stability: number;
  /** ID of the block currently being pulled (animating out). */
  activeBlockId: string | null;
  onBlockSelect: (block: TowerBlock) => void;
}

export default function JengaTower({
  blocks,
  stability,
  activeBlockId,
  onBlockSelect,
}: JengaTowerProps) {
  const controls = useAnimation();
  const prevStability = useRef(stability);

  // Group blocks into a row map: rowIndex → [col0, col1, col2]
  const rowMap = useMemo(() => {
    const map = new Map<number, (TowerBlock | undefined)[]>();
    for (const block of blocks) {
      if (!map.has(block.row)) {
        map.set(block.row, [undefined, undefined, undefined]);
      }
      map.get(block.row)![block.col] = block;
    }
    return map;
  }, [blocks]);

  // Render rows top-to-bottom (highest row index = top of tower)
  const sortedRows = useMemo(
    () => [...rowMap.entries()].sort(([a], [b]) => b - a),
    [rowMap]
  );

  // A block is "dangerous" if its row has only 1 non-pulled block remaining
  const dangerousIds = useMemo(() => {
    const ids = new Set<string>();
    for (const [, rowBlocks] of rowMap) {
      const alive = rowBlocks.filter((b): b is TowerBlock => !!b && !b.isPulled);
      if (alive.length === 1) ids.add(alive[0].id);
    }
    return ids;
  }, [rowMap]);

  // Wobble the tower when stability decreases
  useEffect(() => {
    if (stability < prevStability.current) {
      const drop = prevStability.current - stability;
      const mag = Math.min((drop / 10) * 2.5, 3.5);
      controls.start({
        rotate: [0, -mag, mag, -mag * 0.6, mag * 0.6, -mag * 0.25, 0],
        transition: { duration: 0.55, ease: 'easeInOut' },
      });
    }
    prevStability.current = stability;
  }, [stability, controls]);

  return (
    <div className="flex flex-col items-center w-full select-none">
      {/* Tower header */}
      <div className="mb-4 flex items-center gap-2">
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-1.5 h-1.5 rounded-full bg-purple-400"
        />
        <span className="text-[11px] font-mono text-white/30 uppercase tracking-[0.18em]">
          Pull a block
        </span>
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className="w-1.5 h-1.5 rounded-full bg-purple-400"
        />
      </div>

      {/* Tower body — rotates as a whole when stability drops */}
      <motion.div
        animate={controls}
        style={{ transformOrigin: '50% 100%' }}
        className="w-full max-w-[260px] sm:max-w-[300px]"
      >
        {sortedRows.map(([rowIndex, rowBlocks]) => {
          // Odd rows are visually inset to suggest 90° alternation
          const isAlternate = rowIndex % 2 === 1;

          return (
            <div
              key={rowIndex}
              className={[
                'flex gap-[3px] mb-[3px]',
                isAlternate ? 'px-3' : 'px-0',
              ].join(' ')}
            >
              {([0, 1, 2] as const).map((col) => {
                const block = rowBlocks[col];
                if (!block) {
                  return (
                    <div
                      key={`placeholder-${rowIndex}-${col}`}
                      className="flex-1 h-8"
                      aria-hidden="true"
                    />
                  );
                }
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

        {/* Base platform */}
        <div className="mt-1 h-[5px] rounded-full bg-gradient-to-r from-transparent via-purple-500/55 to-transparent" />
      </motion.div>

      {/* Low stability warning */}
      {stability < 40 && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-[11px] font-mono text-yellow-400/60 uppercase tracking-widest"
        >
          ⚠ Tower critical
        </motion.p>
      )}
    </div>
  );
}
