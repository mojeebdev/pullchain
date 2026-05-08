'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MintState = 'idle' | 'confirm' | 'minting' | 'success' | 'error';

interface MintButtonProps {
  
  onMint: () => Promise<string>;
  
  disabled?: boolean;
  
  mintedLabel?: string;
}

export default function MintButton({
  onMint,
  disabled = false,
  mintedLabel = 'Certificate Minted',
}: MintButtonProps) {
  const [state, setState] = useState<MintState>('idle');
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleMint() {
    if (state === 'confirm') {
      setState('minting');
      try {
        const hash = await onMint();
        setTxHash(hash);
        setState('success');
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Mint failed');
        setState('error');
      }
      return;
    }
    setState('confirm');
  }

  function reset() {
    setState('idle');
    setErrorMsg(null);
  }

  if (state === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full rounded-xl bg-green-500/10 border border-green-500/25 px-5 py-3 flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2">
          <span className="text-green-400 text-base">✓</span>
          <span className="text-sm font-semibold text-green-300">{mintedLabel}</span>
        </div>
        {txHash && (
          <span className="text-[10px] font-mono text-green-400/40 truncate max-w-[120px]">
            {txHash.slice(0, 10)}…
          </span>
        )}
      </motion.div>
    );
  }

  return (
    <div className="w-full space-y-2">
      <motion.button
        whileTap={disabled || state === 'minting' ? undefined : { scale: 0.97 }}
        onClick={handleMint}
        disabled={disabled || state === 'minting'}
        className={[
          'w-full py-3 rounded-xl font-semibold text-sm tracking-wide',
          'transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed',
          state === 'confirm'
            ? 'bg-yellow-400 hover:bg-yellow-300 text-black shadow-[0_0_24px_rgba(250,204,21,0.2)]'
            : 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.2)]',
        ].join(' ')}
      >
        <AnimatePresence mode="wait">
          {state === 'minting' ? (
            <motion.span
              key="minting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-2"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                className="block w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent"
              />
              Minting…
            </motion.span>
          ) : state === 'confirm' ? (
            <motion.span key="confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Confirm Mint →
            </motion.span>
          ) : (
            <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              ⚡ Mint Certificate
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Confirm nudge */}
      <AnimatePresence>
        {state === 'confirm' && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-center text-[11px] font-mono text-white/25"
          >
            Tap again to confirm · gas fees apply
          </motion.p>
        )}
      </AnimatePresence>

      {/* Error */}
      <AnimatePresence>
        {state === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-2.5"
          >
            <span className="text-xs text-red-400">{errorMsg ?? 'Mint failed'}</span>
            <button onClick={reset} className="text-[11px] font-mono text-red-400/50 hover:text-red-400 transition-colors">
              retry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
