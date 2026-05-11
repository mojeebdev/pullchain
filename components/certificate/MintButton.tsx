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
      <div style={{
        width: '100%',
        background: 'rgba(34,197,94,0.1)',
        border: '1px solid rgba(34,197,94,0.25)',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: '#4ade80', fontSize: '16px' }}>✓</span>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#86efac', fontFamily: 'var(--font-display)' }}>
            {mintedLabel}
          </span>
        </div>
        {txHash && (
          <span style={{ fontSize: '10px', fontFamily: 'var(--font-body)', color: 'rgba(74,222,128,0.4)' }}>
            {txHash.slice(0, 10)}…
          </span>
        )}
      </div>
    );
  }

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative', zIndex: 10 }}>

      <button
        onClick={handleMint}
        disabled={disabled || state === 'minting'}
        style={{
          width: '100%',
          padding: '15px',
          background: state === 'confirm' ? '#FACC15' : '#7C3AED',
          color: state === 'confirm' ? '#050508' : '#ffffff',
          fontFamily: 'var(--font-display)',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '-0.01em',
          border: 'none',
          cursor: disabled || state === 'minting' ? 'not-allowed' : 'pointer',
          opacity: disabled || state === 'minting' ? 0.4 : 1,
          transition: 'opacity 0.15s, background 0.15s',
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        <AnimatePresence mode="wait">
          {state === 'minting' ? (
            <motion.span
              key="minting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                style={{
                  display: 'block',
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: '#ffffff',
                }}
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
      </button>

      <AnimatePresence>
        {state === 'confirm' && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            style={{
              textAlign: 'center',
              fontSize: '11px',
              fontFamily: 'var(--font-body)',
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: '0.04em',
            }}
          >
            Tap again to confirm · gas fees apply
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {state === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.2)',
              padding: '10px 16px',
            }}
          >
            <span style={{ fontSize: '12px', color: '#f87171', fontFamily: 'var(--font-body)' }}>
              {errorMsg ?? 'Mint failed'}
            </span>
            <button
              onClick={reset}
              style={{
                fontSize: '11px',
                fontFamily: 'var(--font-body)',
                color: 'rgba(248,113,113,0.5)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.04em',
              }}
            >
              retry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}