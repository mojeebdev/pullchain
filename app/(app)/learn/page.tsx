'use client';

import { useUser } from '@/hooks/useUser';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AppNav, Loader } from '@/components/AppShell';

const DIFFICULTIES = [
  {
    id: 'easy', label: 'Easy',
    desc: 'Foundational crypto terms. Wallets, gas, NFTs, slang, market basics.',
    words: '500 topics', num: '01',
    color: '#9D6FFF', border: 'rgba(157,111,255,0.28)', glow: 'rgba(157,111,255,0.07)',
  },
  {
    id: 'medium', label: 'Medium',
    desc: 'DeFi mechanics, protocol internals, AMMs, liquidations, MEV, oracles.',
    words: '500 topics', num: '02',
    color: '#FACC15', border: 'rgba(250,204,21,0.28)', glow: 'rgba(250,204,21,0.06)',
  },
  {
    id: 'hard', label: 'Hard',
    desc: 'ZK proofs, EVM internals, consensus research. Builders and researchers only.',
    words: '500 topics', num: '03',
    color: '#FF3B5C', border: 'rgba(255,59,92,0.28)', glow: 'rgba(255,59,92,0.06)',
  },
];

const HOW = [
  { n: '01', t: 'Pull a block', d: 'Click any block in the Jenga tower to open its topic card.' },
  { n: '02', t: 'Learn the term', d: 'Read the definition, use case, and trench example.' },
  { n: '03', t: 'Pass the quiz', d: 'Answer 4 MCQs. Score 3/4 or higher to solidify the block.' },
  { n: '04', t: 'Earn your cert', d: 'Clear the tier and mint your soulbound NFT on Base.' },
];

export default function LearnPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  if (loading) return <Loader />;

  const isGenericUsername = user?.username?.startsWith('anon_');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--void-01)' }}>
      <AppNav />

      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        padding: 'clamp(40px,6vh,72px) clamp(20px,4vw,56px)',
      }}>

        {/* Username Setup Banner */}
        {isGenericUsername && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: '#FACC15',
              color: '#050508',
              padding: '16px 24px',
              borderRadius: '12px',
              marginBottom: '40px',
              textAlign: 'center',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            👋 Set your username in{' '}
            <Link 
              href="/dashboard" 
              style={{ 
                color: '#050508', 
                textDecoration: 'underline', 
                fontWeight: 700 
              }}
            >
              Dashboard
            </Link>{' '}
            to appear on the leaderboard
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#9D6FFF', marginBottom: '16px',
            display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <span style={{ width: '16px', height: '1px', background: '#9D6FFF', display: 'block' }} />
            Choose your difficulty
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px,5.5vw,72px)',
            fontWeight: 700, letterSpacing: '-0.04em',
            lineHeight: 0.92, color: 'var(--ink-primary)', margin: 0,
          }}>
            Pick a tier.<br />
            <span style={{ color: '#9D6FFF' }}>Pull blocks.</span>
          </h1>
        </motion.div>

        {/* Difficulty grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
          gap: '3px', background: 'var(--void-05)',
          border: '1px solid var(--void-05)',
          marginBottom: '48px',
        }}>
          {DIFFICULTIES.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.08, duration: 0.45 }}
            >
              <Link href={`/learn/${d.id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div
                  style={{
                    background: 'var(--void-02)', padding: '32px 28px',
                    height: '100%', cursor: 'pointer',
                    transition: 'background 0.2s, border-bottom-color 0.2s',
                    borderBottom: '2px solid transparent',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = d.glow;
                    e.currentTarget.style.borderBottomColor = d.color;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'var(--void-02)';
                    e.currentTarget.style.borderBottomColor = 'transparent';
                  }}
                >
                  <div>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'flex-start', marginBottom: '24px',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-body)', fontSize: '8px',
                        letterSpacing: '0.16em', textTransform: 'uppercase',
                        color: d.color, border: `1px solid ${d.border}`,
                        padding: '3px 8px',
                      }}>{d.words}</span>
                      <span style={{
                        fontFamily: 'var(--font-accent)', fontSize: '10px',
                        fontWeight: 700, color: 'var(--void-07)',
                      }}>{d.num}</span>
                    </div>

                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(28px,3.5vw,44px)',
                      fontWeight: 700, letterSpacing: '-0.03em',
                      color: d.color, lineHeight: 1,
                      marginBottom: '14px',
                    }}>{d.label}</div>

                    <div style={{
                      fontFamily: 'var(--font-body)', fontSize: '11px',
                      color: 'var(--ink-tertiary)', lineHeight: 1.8,
                      marginBottom: '28px',
                    }}>{d.desc}</div>
                  </div>

                  <div style={{
                    paddingTop: '16px', borderTop: '1px solid var(--void-05)',
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-body)', fontSize: '9px',
                      letterSpacing: '0.12em', textTransform: 'uppercase',
                      color: d.color,
                    }}>Start →</span>
                    <span style={{
                      fontFamily: 'var(--font-body)', fontSize: '9px',
                      color: 'var(--ink-tertiary)',
                    }}>3 lives · Quiz gated</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', marginBottom: '16px',
          }}>How it works</div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
            gap: '3px', background: 'var(--void-05)',
            border: '1px solid var(--void-05)',
          }}>
            {HOW.map(({ n, t, d }) => (
              <div key={n} style={{ background: 'var(--void-02)', padding: '24px 20px' }}>
                <div style={{
                  fontFamily: 'var(--font-accent)', fontSize: '10px',
                  fontWeight: 900, color: '#7C3AED',
                  marginBottom: '12px',
                }}>{n}</div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '14px',
                  fontWeight: 600, letterSpacing: '-0.01em',
                  color: 'var(--ink-primary)', marginBottom: '6px',
                }}>{t}</div>
                <div style={{
                  fontFamily: 'var(--font-body)', fontSize: '10px',
                  color: 'var(--ink-tertiary)', lineHeight: 1.8,
                }}>{d}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}