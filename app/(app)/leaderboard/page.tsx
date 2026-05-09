'use client';
import { Suspense } from 'react';
import { useUser } from '@/hooks/useUser';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AppNav, Loader } from '@/components/AppShell';

interface LeaderboardEntry {
  id: string; rank: number; score: number; time_taken: number;
  user: { id: string; username: string; avatar_seed: string };
}

const DIFF_COLOR: Record<string, string> = {
  easy: '#9D6FFF', medium: '#FACC15', hard: '#FF3B5C',
};

function LeaderboardContent() {
  const { user, loading } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [difficulty, setDifficulty] = useState('easy');
  const [mode, setMode] = useState('learning');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading]);

  useEffect(() => {
    setDifficulty(searchParams.get('difficulty') || 'easy');
    setMode(searchParams.get('mode') || 'learning');
  }, [searchParams]);

  useEffect(() => { fetchLeaderboard(); }, [difficulty, mode]);

  const fetchLeaderboard = async () => {
    try {
      setIsLoading(true);
      const r = await fetch(`/api/leaderboard?difficulty=${difficulty}&mode=${mode}&limit=50`);
      if (r.ok) { const d = await r.json(); setEntries(d.leaderboard || []); }
    } catch {} finally { setIsLoading(false); }
  };

  if (loading) return <Loader />;

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--void-01)' }}>
      <AppNav />

      <div style={{
        maxWidth: '860px', margin: '0 auto',
        padding: 'clamp(40px,6vh,72px) clamp(20px,4vw,56px)',
      }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '40px' }}
        >
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#FACC15', marginBottom: '12px',
            display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <span style={{ width: '16px', height: '1px', background: '#FACC15', display: 'block' }} />
            Global Rankings
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px,5vw,60px)',
            fontWeight: 700, letterSpacing: '-0.04em',
            color: 'var(--ink-primary)', margin: 0, lineHeight: 1,
          }}>
            Leader<span style={{ color: '#FACC15' }}>board</span>
          </h1>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{ display: 'flex', gap: '3px', marginBottom: '32px', flexWrap: 'wrap' }}
        >
          {['easy', 'medium', 'hard'].map(d => (
            <button key={d} onClick={() => setDifficulty(d)} style={{
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '8px 16px',
              background: difficulty === d ? DIFF_COLOR[d] : 'var(--void-02)',
              color: difficulty === d ? '#050508' : 'var(--ink-tertiary)',
              border: `1px solid ${difficulty === d ? DIFF_COLOR[d] : 'var(--void-05)'}`,
              cursor: 'pointer', transition: 'all 0.2s',
            }}>{d}</button>
          ))}
          <div style={{ width: '1px', background: 'var(--void-05)', margin: '0 4px' }} />
          {['learning', 'elite'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '8px 16px',
              background: mode === m ? 'var(--void-04)' : 'var(--void-02)',
              color: mode === m ? 'var(--ink-primary)' : 'var(--ink-tertiary)',
              border: `1px solid ${mode === m ? 'var(--void-07)' : 'var(--void-05)'}`,
              cursor: 'pointer', transition: 'all 0.2s',
            }}>{m}</button>
          ))}
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          style={{ border: '1px solid var(--void-05)', overflow: 'hidden' }}
        >
          {/* Table header */}
          <div style={{
            display: 'grid', gridTemplateColumns: '48px 1fr 80px 80px',
            padding: '12px 20px',
            background: 'var(--void-03)',
            borderBottom: '1px solid var(--void-05)',
          }}>
            {['#', 'Player', 'Score', 'Time'].map(h => (
              <div key={h} style={{
                fontFamily: 'var(--font-body)', fontSize: '9px',
                letterSpacing: '0.16em', textTransform: 'uppercase',
                color: 'var(--ink-tertiary)',
              }}>{h}</div>
            ))}
          </div>

          {isLoading ? (
            <div style={{ padding: '48px', textAlign: 'center' }}>
              <motion.div
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '10px',
                  letterSpacing: '0.16em', textTransform: 'uppercase',
                  color: 'var(--ink-tertiary)',
                }}
              >Loading…</motion.div>
            </div>
          ) : entries.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center' }}>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '11px',
                color: 'var(--ink-tertiary)', lineHeight: 1.8,
              }}>
                No entries yet.{' '}
                <Link href="/learn" style={{ color: '#9D6FFF', textDecoration: 'none' }}>
                  Start learning →
                </Link>
              </p>
            </div>
          ) : (
            entries.map((entry, i) => {
              const isMe = entry.user.id === user?.id;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  style={{
                    display: 'grid', gridTemplateColumns: '48px 1fr 80px 80px',
                    padding: '14px 20px', alignItems: 'center',
                    background: isMe ? 'rgba(124,58,237,0.08)' : i % 2 === 0 ? 'var(--void-02)' : 'var(--void-01)',
                    borderBottom: i < entries.length - 1 ? '1px solid var(--void-05)' : 'none',
                    borderLeft: isMe ? '2px solid #7C3AED' : '2px solid transparent',
                    transition: 'background 0.15s',
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: i < 3 ? '16px' : '12px',
                    fontWeight: 700, color: i < 3 ? DIFF_COLOR[difficulty] : 'var(--ink-tertiary)',
                  }}>
                    {i < 3 ? medals[i] : `${i + 1}`}
                  </div>
                  <div>
                    <span style={{
                      fontFamily: 'var(--font-body)', fontSize: '12px',
                      color: isMe ? '#9D6FFF' : 'var(--ink-primary)',
                    }}>
                      {entry.user.username}
                      {isMe && <span style={{ color: '#9D6FFF', fontSize: '9px', marginLeft: '8px', letterSpacing: '0.1em' }}>YOU</span>}
                    </span>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '14px', fontWeight: 700,
                    color: '#FACC15',
                  }}>{entry.score}</div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '10px', color: 'var(--ink-tertiary)',
                  }}>{Math.floor(entry.time_taken / 60)}m {entry.time_taken % 60}s</div>
                </motion.div>
              );
            })
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default function LeaderboardPage() {
  return (
    <Suspense fallback={<Loader />}>
      <LeaderboardContent />
    </Suspense>
  );
}