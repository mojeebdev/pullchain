'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './Avatar';

interface ProfileSetupProps {
  /** Wallet address — shown as fallback identifier */
  walletAddress?: string;
  /** Called when the user saves. Receives { username, avatarUrl | null }. */
  onSave: (profile: { username: string; avatarUrl: string | null }) => Promise<void>;
  /** Pre-fill for edit mode */
  initialUsername?: string;
  initialAvatarUrl?: string;
}

const MAX_LEN = 20;
const USERNAME_RE = /^[a-zA-Z0-9_.-]*$/;

function shortenAddress(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

export default function ProfileSetup({
  walletAddress,
  onSave,
  initialUsername = '',
  initialAvatarUrl,
}: ProfileSetupProps) {
  const [username, setUsername]     = useState(initialUsername);
  const [avatarUrl, setAvatarUrl]   = useState(initialAvatarUrl ?? '');
  const [saving, setSaving]         = useState(false);
  const [saved, setSaved]           = useState(false);
  const [error, setError]           = useState<string | null>(null);

  const trimmed     = username.trim();
  const isValid     = trimmed.length >= 2 && USERNAME_RE.test(trimmed);
  const charLeft    = MAX_LEN - trimmed.length;
  const previewName = trimmed || (walletAddress ? shortenAddress(walletAddress) : 'You');

  function handleUsernameChange(v: string) {
    if (v.length > MAX_LEN) return;
    setUsername(v);
    setError(null);
    setSaved(false);
  }

  async function handleSave() {
    if (!isValid || saving) return;
    setSaving(true);
    setError(null);
    try {
      await onSave({ username: trimmed, avatarUrl: avatarUrl.trim() || null });
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', damping: 22, stiffness: 180 }}
      className="w-full max-w-sm rounded-2xl bg-[#0D0D14] border border-purple-500/20 overflow-hidden shadow-[0_0_48px_rgba(124,58,237,0.10)]"
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-white/[0.05]">
        <p className="text-[11px] font-mono text-white/25 uppercase tracking-widest mb-1">
          Profile
        </p>
        <h2 className="font-display text-xl font-bold text-white tracking-tight">
          Set up your identity
        </h2>
      </div>

      <div className="px-6 py-5 space-y-5">

        {/* Avatar preview */}
        <div className="flex items-center gap-4">
          <Avatar
            name={previewName}
            src={avatarUrl.trim() || undefined}
            size="lg"
            dot="online"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {previewName}
            </p>
            {walletAddress && (
              <p className="text-[11px] font-mono text-white/25 mt-0.5">
                {shortenAddress(walletAddress)}
              </p>
            )}
          </div>
        </div>

        {/* Username field */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[11px] font-mono text-white/25 uppercase tracking-widest">
              Username
            </label>
            <span className={`text-[10px] font-mono ${charLeft <= 3 ? 'text-yellow-400/70' : 'text-white/20'}`}>
              {charLeft} left
            </span>
          </div>
          <input
            type="text"
            value={username}
            onChange={(e) => handleUsernameChange(e.target.value)}
            placeholder="satoshi_nakamoto"
            autoComplete="off"
            spellCheck={false}
            className={[
              'w-full px-4 py-2.5 rounded-xl text-sm bg-white/[0.03] border',
              'text-white placeholder:text-white/20',
              'outline-none focus:ring-2 transition-all duration-150',
              !trimmed || isValid
                ? 'border-white/[0.08] focus:border-purple-500/50 focus:ring-purple-500/20'
                : 'border-red-500/40 focus:ring-red-500/20',
            ].join(' ')}
          />
          <AnimatePresence>
            {trimmed && !isValid && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 text-[11px] text-red-400/70"
              >
                2–20 chars · letters, numbers, _ . - only
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar URL field */}
        <div>
          <label className="text-[11px] font-mono text-white/25 uppercase tracking-widest mb-1.5 block">
            Avatar URL <span className="text-white/15">(optional)</span>
          </label>
          <input
            type="url"
            value={avatarUrl}
            onChange={(e) => { setAvatarUrl(e.target.value); setSaved(false); }}
            placeholder="https://…"
            autoComplete="off"
            className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-white/20 outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-150"
          />
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-red-400 px-1"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 pt-1">
        <motion.button
          whileTap={!isValid || saving ? undefined : { scale: 0.97 }}
          onClick={handleSave}
          disabled={!isValid || saving}
          className={[
            'w-full py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-150',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            saved
              ? 'bg-green-500/15 border border-green-500/25 text-green-300'
              : 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.2)]',
          ].join(' ')}
        >
          <AnimatePresence mode="wait">
            {saving ? (
              <motion.span key="saving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="block w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent"
                />
                Saving…
              </motion.span>
            ) : saved ? (
              <motion.span key="saved" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                ✓ Profile Saved
              </motion.span>
            ) : (
              <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Save Profile
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}
