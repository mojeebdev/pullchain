'use client';

import { useLogin, usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';

const FEATURES = [
  { icon: '⬡', label: 'Pull blocks', sub: 'Jenga-powered learning' },
  { icon: '◈', label: 'Pass quizzes', sub: '4 questions per block' },
  { icon: '◆', label: 'Mint certs', sub: 'Soulbound NFT on Base' },
];

type LandingAuthProps = {
  /**
   * When true (login page), authenticated users are sent to /learn.
   * When false (public root), unauthenticated users stay on /; authenticated
   * users are also guided to /learn so they are not stuck on the marketing shell.
   */
  redirectIfAuthenticated?: boolean;
};

export default function LandingAuth({
  redirectIfAuthenticated = false,
}: LandingAuthProps) {
  const { ready, authenticated } = usePrivy();
  const { login } = useLogin();
  const router = useRouter();

  useEffect(() => {
    if (ready && authenticated && redirectIfAuthenticated) {
      router.push('/learn');
    }
  }, [ready, authenticated, redirectIfAuthenticated, router]);

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'var(--void-01)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dot grid */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          backgroundImage:
            'radial-gradient(circle, rgba(44,44,58,0.7) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Glow */}
      <div
        style={{
          position: 'fixed',
          top: '-200px',
          left: '-200px',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="login-grid" style={{ position: 'relative', zIndex: 2, minHeight: '100dvh' }}>
        {/* Left — brand panel */}
        <div
          className="brand-panel"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 'clamp(32px,5vh,72px) clamp(24px,5vw,72px)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--ink-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-mark.png"
              alt=""
              style={{ width: '24px', height: '24px', objectFit: 'contain' }}
            />
            Pull<span style={{ color: '#9D6FFF' }}>Chain</span>
            <span style={{ color: '#FACC15' }}>.</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ margin: 'clamp(32px,4vh,48px) 0' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#9D6FFF',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span
                style={{ width: '20px', height: '1px', background: '#9D6FFF', display: 'block' }}
              />
              Gamified Web3 Education · Base
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px,5vw,80px)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 0.92,
                margin: '0 0 20px',
                color: 'var(--ink-primary)',
              }}
            >
              Pull blocks.
              <br />
              <span style={{ color: '#9D6FFF' }}>Master</span>{' '}
              <span style={{ color: '#FACC15' }}>crypto.</span>
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                color: 'var(--ink-tertiary)',
                lineHeight: 1.9,
                maxWidth: '360px',
              }}
            >
              The first Jenga-powered Web3 education game. Pull a block, learn a term, pass the
              quiz, earn a soulbound certificate on Base.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
          >
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.08, duration: 0.4 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '14px 16px',
                  border: '1px solid var(--void-05)',
                  background: 'var(--void-02)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '18px',
                    color: '#7C3AED',
                    flexShrink: 0,
                  }}
                >
                  {f.icon}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '13px',
                      fontWeight: 600,
                      letterSpacing: '-0.01em',
                      color: 'var(--ink-primary)',
                      marginBottom: '2px',
                    }}
                  >
                    {f.label}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '10px',
                      color: 'var(--ink-tertiary)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {f.sub}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right — auth panel */}
        <div
          className="auth-panel"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(32px,5vh,72px) clamp(24px,5vw,72px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%', maxWidth: '360px' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--ink-tertiary)',
                marginBottom: '28px',
              }}
            >
              Enter the Trenches
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(26px,4vw,44px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--ink-primary)',
                lineHeight: 1,
                marginBottom: '12px',
              }}
            >
              Connect &amp;
              <br />
              start learning
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                color: 'var(--ink-tertiary)',
                lineHeight: 1.8,
                marginBottom: '32px',
              }}
            >
              Use your wallet or email. Your progress and certificates live on-chain.
            </p>

            {ready && authenticated && !redirectIfAuthenticated ? (
              <motion.button
                onClick={() => router.push('/learn')}
                whileHover={{ opacity: 0.88 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: '#7C3AED',
                  color: 'white',
                  fontFamily: 'var(--font-display)',
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: '10px',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                Continue Learning →
              </motion.button>
            ) : (
              <motion.button
                onClick={() => login()}
                whileHover={{ opacity: 0.88 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: '#7C3AED',
                  color: 'white',
                  fontFamily: 'var(--font-display)',
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: '10px',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                Connect Wallet or Email →
              </motion.button>
            )}

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '9px',
                color: 'var(--ink-tertiary)',
                textAlign: 'center',
                lineHeight: 1.8,
                letterSpacing: '0.04em',
              }}
            >
              Powered by Privy · Base Mainnet · Non-custodial
            </p>

            <div
              style={{
                marginTop: '36px',
                paddingTop: '28px',
                borderTop: '1px solid var(--void-05)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              {[
                { label: 'Chain', value: 'Base Mainnet' },
                { label: 'Certificate', value: 'Soulbound ERC-721' },
                { label: 'Words', value: '1,500+ topics' },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '9px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--ink-tertiary)',
                    }}
                  >
                    {label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '10px',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .login-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .brand-panel {
          border-right: 1px solid var(--void-05);
        }
        @media (max-width: 768px) {
          .login-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto;
          }
          .auth-panel  { order: 1; }
          .brand-panel { order: 2; border-right: none; border-top: 1px solid var(--void-05); }
        }
      `}</style>
    </div>
  );
}
