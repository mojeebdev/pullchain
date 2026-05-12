'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './Avatar';
import { sendFounderWelcomeEmail } from '@/lib/email';

interface ProfileSetupProps {

  walletAddress?: string;
 
  userEmail?: string;
 
  onSave: (profile: { username: string; avatarUrl: string | null }) => Promise<void>;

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
  userEmail,
  onSave,
  initialUsername = '',
  initialAvatarUrl,
}: ProfileSetupProps) {
  const [username, setUsername] = useState(initialUsername);
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl ?? '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmed = username.trim();
  const isValid = trimmed.length >= 2 && USERNAME_RE.test(trimmed);
  const charLeft = MAX_LEN - trimmed.length;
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

    
      if (userEmail) {
        sendFounderWelcomeEmail(userEmail, trimmed).catch(err => {
          console.error('Founder welcome email failed:', err);
        });
      }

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
      className="w-full max-w-md rounded-2xl bg-[#0D0D14] border border-purple-500/20 overflow-hidden shadow-[0_0_48px_rgba(124,58,237,0.12)]"
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-white/[0.05]">
        <p className="text-[11px] font-mono text-white/25 uppercase tracking-widest mb-1">
          PROFILE SETUP
        </p>
        <h2 className="font-display text-2xl font-bold text-white tracking-tight">
          Claim your identity
        </h2>
      </div>

      <div className="px-6 py-6 space-y-6">

        {/* Avatar */}
        <div className="flex items-center gap-4">
          <Avatar
            name={previewName}
            src={avatarUrl.trim() || undefined}
            size="lg"
            dot="online"
          />
          <div>
            <p className="text-white font-semibold">{previewName}</p>
            {walletAddress && (
              <p className="text-[11px] font-mono text-white/30 mt-0.5">
                {shortenAddress(walletAddress)}
              </p>
            )}
          </div>
        </div>

        {/* Username */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-[11px] font-mono uppercase tracking-widest text-white/40">
              Username
            </label>
            <span className={`text-xs font-mono ${charLeft <= 3 ? 'text-yellow-400' : 'text-white/30'}`}>
              {charLeft} left
            </span>
          </div>
          <input
            type="text"
            value={username}
            onChange={(e) => handleUsernameChange(e.target.value)}
            placeholder="satoshi_nakamoto"
            className="w-full px-4 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 outline-none transition-all"
          />
          <AnimatePresence>
            {trimmed && !isValid && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-1.5 text-xs text-red-400"
              >
                2–20 characters • letters, numbers, _, ., - only
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar URL */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-widest text-white/40 mb-1.5 block">
            Avatar URL <span className="text-white/20">(optional)</span>
          </label>
          <input
            type="url"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="https://..."
            className="w-full px-4 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 outline-none transition-all"
          />
        </div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm px-1"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Save Button - Prominent */}
      <div className="px-6 pb-6">
        <motion.button
          whileTap={isValid && !saving ? { scale: 0.97 } : undefined}
          onClick={handleSave}
          disabled={!isValid || saving}
          className="w-full py-4 rounded-2xl font-semibold text-base tracking-[-0.01em] transition-all duration-200 shadow-lg
            disabled:opacity-50 disabled:cursor-not-allowed
            bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400
            text-white shadow-purple-500/30 active:shadow-purple-500/50"
        >
          <AnimatePresence mode="wait">
            {saving ? (
              <motion.span key="saving" className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving Profile...
              </motion.span>
            ) : saved ? (
              <motion.span key="saved" className="flex items-center justify-center gap-2">
                ✓ Profile Saved Successfully
              </motion.span>
            ) : (
              <span>Save Profile</span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}