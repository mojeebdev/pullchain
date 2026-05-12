'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './Avatar';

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
  const [username, setUsername]   = useState(initialUsername);
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl ?? '');
  const [saving, setSaving]       = useState(false);
  const [saved, setSaved]         = useState(false);
  const [error, setError]         = useState<string | null>(null);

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
    <div style={{
      width: '100%', maxWidth: '420px',
      background: '#0D0D14',
      border: '1px solid rgba(124,58,237,0.2)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '24px 24px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '9px',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.25)', marginBottom: '6px',
        }}>
          Profile Setup
        </p>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: '22px',
          fontWeight: 700, letterSpacing: '-0.03em',
          color: 'var(--ink-primary)', margin: 0,
        }}>
          Claim your identity
        </h2>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Avatar preview */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Avatar
            name={previewName}
            src={avatarUrl.trim() || undefined}
            size="lg"
            dot="online"
          />
          <div>
            <p style={{
              fontFamily: 'var(--font-display)', fontSize: '15px',
              fontWeight: 600, color: 'var(--ink-primary)', margin: 0,
            }}>{previewName}</p>
            {walletAddress && (
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '10px',
                color: 'rgba(255,255,255,0.25)', marginTop: '2px',
              }}>
                {shortenAddress(walletAddress)}
              </p>
            )}
          </div>
        </div>

        {/* Username */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <label style={{
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
            }}>
              Username
            </label>
            <span style={{
              fontFamily: 'var(--font-body)', fontSize: '10px',
              color: charLeft <= 3 ? '#FACC15' : 'rgba(255,255,255,0.2)',
            }}>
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
            style={{
              width: '100%',
              padding: '12px 14px',
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${trimmed && !isValid ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.08)'}`,
              color: '#ffffff',
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <AnimatePresence>
            {trimmed && !isValid && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '11px',
                  color: 'rgba(239,68,68,0.8)', marginTop: '6px',
                }}
              >
                2–20 characters · letters, numbers, _ . - only
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar URL */}
        <div>
          <label style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '8px',
          }}>
            Avatar URL <span style={{ color: 'rgba(255,255,255,0.2)' }}>(optional)</span>
          </label>
          <input
            type="url"
            value={avatarUrl}
            onChange={(e) => { setAvatarUrl(e.target.value); setSaved(false); }}
            placeholder="https://…"
            autoComplete="off"
            style={{
              width: '100%',
              padding: '12px 14px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#ffffff',
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                fontFamily: 'var(--font-body)', fontSize: '12px',
                color: '#f87171', margin: 0,
              }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Save Button */}
      <div style={{ padding: '0 24px 24px' }}>
        <button
          onClick={handleSave}
          disabled={!isValid || saving}
          style={{
            width: '100%',
            padding: '15px',
            background: saved
              ? 'rgba(34,197,94,0.15)'
              : !isValid || saving
              ? 'rgba(124,58,237,0.4)'
              : '#7C3AED',
            color: saved ? '#4ade80' : '#ffffff',
            fontFamily: 'var(--font-display)',
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            border: saved ? '1px solid rgba(34,197,94,0.3)' : 'none',
            cursor: !isValid || saving ? 'not-allowed' : 'pointer',
            transition: 'background 0.2s, opacity 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <AnimatePresence mode="wait">
            {saving ? (
              <motion.span
                key="saving"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  style={{
                    display: 'block', width: '14px', height: '14px',
                    borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#ffffff',
                  }}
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
        </button>
      </div>
    </div>
  );
}