'use client';

import { useUser } from '@/hooks/useUser';
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AppNav, Loader } from '@/components/AppShell';
import ProfileSetup from '@/components/profile/ProfileSetup';
import Avatar from '@/components/profile/Avatar';
import { easyWords }   from '@/lib/words/easy';
import { mediumWords } from '@/lib/words/medium';
import { hardWords }   from '@/lib/words/hard';
import type { Word } from '@/lib/words/types';

interface Progress {
  id: string; difficulty: string;
  topic_id: string; status: string; quiz_score: number | null;
}

interface ActiveSession {
  id: string; difficulty: string;
  lives: number; stability: number; score: number;
}

interface AppUser {
  id: string; privy_id: string; wallet: string | null;
  email: string | null; username: string; avatar_seed: string;
}

const DIFF_COLOR: Record<string, string> = {
  easy: '#9D6FFF', medium: '#FACC15', hard: '#FF3B5C',
};

const allWords: Word[] = [
  ...(easyWords as unknown as Word[]),
  ...(mediumWords as unknown as Word[]),
  ...(hardWords as unknown as Word[]),
];

function resolveTopicName(topicId: string): string {
  const word = allWords.find(w => w.id === topicId);
  return word?.term ?? topicId;
}

export default function DashboardPage() {
  const { user: rawUser, loading } = useUser();
  const { logout, getAccessToken } = usePrivy();
  const { wallets } = useWallets();
  const router = useRouter();

  const [user,          setUser]          = useState<AppUser | null>(null);
  const [progress,      setProgress]      = useState<Progress[]>([]);
  const [stats,         setStats]         = useState({ easy: 0, medium: 0, hard: 0 });
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  const [editingUsername, setEditingUsername] = useState(false);
  const [newUsername,     setNewUsername]     = useState('');
  const [savingUsername,  setSavingUsername]  = useState(false);

  const wallet        = wallets[0];
  const walletAddress = wallet?.address;
  const shortWallet   = walletAddress
    ? `${walletAddress.slice(0, 6)}…${walletAddress.slice(-4)}`
    : null;

  useEffect(() => {
    if (rawUser) setUser(rawUser as unknown as AppUser);
  }, [rawUser]);

  useEffect(() => {
    if (!loading && !user && !rawUser) { router.push('/login'); return; }
    if (rawUser) { fetchProgress(); fetchActiveSession(); }
  }, [rawUser, loading]);

  const fetchProgress = async () => {
    try {
      const token = await getAccessToken();
      const r = await fetch(`/api/progress?t=${Date.now()}`, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
      if (r.ok) {
        const d = await r.json();
        setProgress(d.progress ?? []);
        const c = { easy: 0, medium: 0, hard: 0 };
        (d.progress ?? []).forEach((p: Progress) => {
          if (p.status === 'passed') c[p.difficulty as keyof typeof c]++;
        });
        setStats(c);
      }
    } catch (e) { console.error(e); }
  };

  const fetchActiveSession = async () => {
    try {
      const token = await getAccessToken();
      const r = await fetch(`/api/session/active?t=${Date.now()}`, {
        headers: { 'Authorization': `Bearer ${token}` },
        cache: 'no-store',
      });
      if (r.ok) { const d = await r.json(); if (d.session) setActiveSession(d.session); }
    } catch (e) { console.error(e); }
  };

  const handleSaveUsername = async () => {
    if (!newUsername.trim() || newUsername.trim() === user?.username) {
      setEditingUsername(false);
      return;
    }
    setSavingUsername(true);
    try {
      const token = await getAccessToken();
      const res = await fetch('/api/profile/username', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ username: newUsername.trim() }),
      });
      if (res.ok) {
        const d = await res.json();
        setUser(d.user);
      }
    } catch (e) { console.error(e); } finally {
      setSavingUsername(false);
      setEditingUsername(false);
    }
  };

  if (loading) return <Loader />;

  const isNewUser = rawUser?.username?.startsWith('anon_');

  if (isNewUser) {
    return (
      <div style={{ minHeight: '100dvh', background: 'var(--void-01)', display: 'flex', flexDirection: 'column' }}>
        <AppNav />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(24px,5vw,48px)' }}>
          <div style={{ width: '100%', maxWidth: '400px' }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9D6FFF', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '16px', height: '1px', background: '#9D6FFF', display: 'block' }} />
              Welcome to PullChain
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,5vw,44px)', fontWeight: 700, letterSpacing: '-0.04em', color: 'var(--ink-primary)', margin: '0 0 28px', lineHeight: 1 }}>
              Set up your<br />
              <span style={{ color: '#9D6FFF' }}>identity</span>
              <span style={{ color: '#FACC15' }}>.</span>
            </h1>
            <ProfileSetup
              walletAddress={rawUser?.wallet ?? undefined}
              initialUsername=""
              onSave={async ({ username }) => {
                const token = await getAccessToken();
                const res = await fetch('/api/profile/username', {
                  method: 'PATCH',
                  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                  body: JSON.stringify({ username }),
                });
                if (!res.ok) throw new Error('That username is unavailable or invalid');
                window.location.reload();
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  const displayUser  = user ?? rawUser as unknown as AppUser;
  const totalPassed  = stats.easy + stats.medium + stats.hard;
  const displayName  = displayUser?.username ?? 'anon';

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--void-01)' }}>
      <AppNav />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(40px,6vh,72px) clamp(20px,4vw,56px)' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
            <Avatar name={displayName} size="lg" dot="online" />

            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9D6FFF', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '16px', height: '1px', background: '#9D6FFF', display: 'block' }} />
                Your Dashboard
              </div>

              {editingUsername ? (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    autoFocus
                    aria-label="Username"
                    title="Username"
                    placeholder="Enter username"
                    value={newUsername}
                    onChange={e => setNewUsername(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleSaveUsername();
                      if (e.key === 'Escape') setEditingUsername(false);
                    }}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(20px,4vw,36px)',
                      fontWeight: 700, letterSpacing: '-0.03em',
                      color: 'var(--ink-primary)',
                      background: 'var(--void-02)',
                      border: '1px solid #9D6FFF44',
                      padding: '4px 12px', outline: 'none',
                      width: 'min(240px, 100%)',
                    }}
                  />
                  <button
                    onClick={handleSaveUsername}
                    disabled={savingUsername}
                    style={{
                      padding: '8px 16px', background: '#9D6FFF', color: '#050508',
                      fontFamily: 'var(--font-display)', fontSize: '12px',
                      fontWeight: 600, border: 'none', cursor: 'pointer',
                    }}
                  >
                    {savingUsername ? '...' : 'Save'}
                  </button>
                  <button
                    onClick={() => setEditingUsername(false)}
                    style={{
                      padding: '8px 12px', background: 'transparent',
                      color: 'var(--ink-tertiary)',
                      fontFamily: 'var(--font-body)', fontSize: '9px',
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      border: '1px solid var(--void-05)', cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <h1 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(32px,5vw,56px)',
                    fontWeight: 700, letterSpacing: '-0.04em',
                    color: 'var(--ink-primary)', margin: 0, lineHeight: 1,
                  }}>
                    {displayName}<span style={{ color: '#FACC15' }}>.</span>
                  </h1>
                  <button
                    onClick={() => { setNewUsername(displayName); setEditingUsername(true); }}
                    style={{
                      padding: '6px 12px', background: 'transparent',
                      color: 'var(--ink-tertiary)',
                      fontFamily: 'var(--font-body)', fontSize: '8px',
                      letterSpacing: '0.14em', textTransform: 'uppercase',
                      border: '1px solid var(--void-05)', cursor: 'pointer',
                      marginBottom: '4px',
                    }}
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>

            {walletAddress && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: 'var(--void-02)', border: '1px solid var(--void-05)' }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00FF9D', flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '8px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-tertiary)', marginBottom: '2px' }}>
                    {wallet.walletClientType === 'privy' ? 'Embedded Wallet' : wallet.walletClientType}
                  </div>
                  <div style={{ fontFamily: 'var(--font-accent)', fontSize: '13px', fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--ink-primary)' }}>
                    {shortWallet}
                  </div>
                </div>
                <a
                  href={`https://basescan.org/address/${walletAddress}`}
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '8px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9D6FFF', textDecoration: 'none', marginLeft: '4px' }}
                >↗</a>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Resume session banner */}
        {activeSession && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginBottom: '24px', padding: '16px 20px',
              background: 'rgba(157,111,255,0.08)',
              border: '1px solid rgba(157,111,255,0.28)',
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '8px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9D6FFF', marginBottom: '4px' }}>
                ⚡ Session in progress
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--ink-primary)' }}>
                {activeSession.difficulty.charAt(0).toUpperCase() + activeSession.difficulty.slice(1)} — {activeSession.lives} {activeSession.lives === 1 ? 'life' : 'lives'} left · {activeSession.stability}% stability
              </div>
            </div>
            <Link
              href={`/learn/${activeSession.difficulty}`}
              style={{ flexShrink: 0, padding: '10px 20px', background: '#9D6FFF', color: '#050508', fontFamily: 'var(--font-display)', fontSize: '13px', fontWeight: 600, letterSpacing: '-0.01em', textDecoration: 'none' }}
            >
              Continue →
            </Link>
          </motion.div>
        )}

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.45 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '3px', marginBottom: '48px', background: 'var(--void-05)', border: '1px solid var(--void-05)' }}
        >
          {[
            { label: 'Total Passed', value: totalPassed, color: 'var(--ink-primary)' },
            { label: 'Easy',   value: stats.easy,   color: DIFF_COLOR.easy   },
            { label: 'Medium', value: stats.medium, color: DIFF_COLOR.medium },
            { label: 'Hard',   value: stats.hard,   color: DIFF_COLOR.hard   },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ background: 'var(--void-02)', padding: '24px 20px' }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-tertiary)', marginBottom: '10px' }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-accent)', fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, letterSpacing: '-0.03em', color, lineHeight: 1 }}>{value}</div>
            </div>
          ))}
        </motion.div>

        {/* Action cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.45 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px', marginBottom: '48px', background: 'var(--void-05)', border: '1px solid var(--void-05)' }}
        >
          {[
            { href: '/learn',       label: 'Start Learning', sub: 'Pick a difficulty and pull blocks',       accent: '#7C3AED', icon: '⬡' },
            { href: '/leaderboard', label: 'Leaderboard',    sub: 'See how you rank globally',               accent: '#FACC15', icon: '◆' },
            { href: '/certificate', label: 'Certificates',   sub: 'View and mint your NFT certs',            accent: '#9D6FFF', icon: '◈' },
            { href: '/elite',       label: 'Elite Mode',     sub: 'Slang Jenga — prove you speak degen',     accent: '#FF3B5C', icon: '◇' },
          ].map(({ href, label, sub, accent, icon }) => (
            <Link key={label} href={href} style={{ textDecoration: 'none', display: 'block' }}>
              <motion.div
                whileHover={{ background: 'var(--void-03)' }}
                style={{ background: 'var(--void-02)', padding: '28px 24px', cursor: 'pointer', transition: 'background 0.2s', height: '100%', borderBottom: '2px solid transparent' }}
                onMouseEnter={e => (e.currentTarget.style.borderBottomColor = accent)}
                onMouseLeave={e => (e.currentTarget.style.borderBottomColor = 'transparent')}
              >
                <div style={{ fontFamily: 'var(--font-accent)', fontSize: '22px', color: accent, marginBottom: '16px' }}>{icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16px,2vw,22px)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--ink-primary)', marginBottom: '6px' }}>{label}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '10px', color: 'var(--ink-tertiary)', lineHeight: 1.7 }}>{sub}</div>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Recent progress */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.45 }}
        >
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-tertiary)', marginBottom: '16px' }}>
            Recent Progress
          </div>

          {progress.length === 0 ? (
            <div style={{ padding: '32px', textAlign: 'center', border: '1px solid var(--void-05)', background: 'var(--void-02)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--ink-tertiary)' }}>
                No progress yet.{' '}
                <Link href="/learn" style={{ color: '#9D6FFF', textDecoration: 'none' }}>Start learning →</Link>
              </p>
            </div>
          ) : (
            <div style={{ border: '1px solid var(--void-05)', overflow: 'hidden' }}>
              {progress.slice(0, 6).map((p, i) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', background: i % 2 === 0 ? 'var(--void-02)' : 'var(--void-01)', borderBottom: i < 5 ? '1px solid var(--void-05)' : 'none' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--ink-primary)', marginBottom: '2px' }}>
                      {resolveTopicName(p.topic_id)}
                    </div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: DIFF_COLOR[p.difficulty] ?? 'var(--ink-tertiary)' }}>{p.difficulty}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-accent)', fontSize: '14px', fontWeight: 700, color: '#FACC15' }}>{p.quiz_score ?? '—'}/4</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: p.status === 'passed' ? '#9D6FFF' : 'var(--ink-tertiary)' }}>{p.status}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          style={{ marginTop: '48px', display: 'flex', justifyContent: 'flex-end' }}
        >
          <button
            onClick={() => logout().then(() => router.push('/login'))}
            style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-tertiary)', background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0' }}
          >
            Sign out →
          </button>
        </motion.div>
      </div>
    </div>
  );
}
