'use client';

import './countdown.css';
import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// ── TYPES ──────────────────────────────────────────────
type MilestoneStatus = 'done' | 'active' | 'pending';

interface Milestone {
  id: number;
  title: string;
  sub: string;
  status: MilestoneStatus;
  date: string;
  tag: string;
}

// ── DATA ───────────────────────────────────────────────
const MILESTONES: Milestone[] = [
  {
    id: 1,
    title: 'Domain & Brand Locked',
    sub: 'pullchain.fun secured · @PullChainFun live on X',
    status: 'done',
    date: 'May 6, 2026',
    tag: 'IDENTITY',
  },
  {
    id: 2,
    title: 'Logo & Visual System',
    sub: 'Pull Blocks. Master Crypto. — identity finalized',
    status: 'done',
    date: 'May 6, 2026',
    tag: 'DESIGN',
  },
  {
    id: 3,
    title: 'Full Word Database',
    sub: '500 Easy (done) · 500 Medium (in progress) · 500 Hard (soon) — 1,200 topic cards',
    status: 'active',
    date: 'in Progress',
    tag: 'CONTENT',
  },
  {
    id: 4,
    title: 'Core Jenga Engine',
    sub: 'Block physics · Topic cards · Quiz system · Lives & stability',
    status: 'active',
    date: 'in Progress',
    tag: 'GAME',
  },
  {
    id: 5,
    title: 'Auth & Profile System',
    sub: 'Privy wallet + email · Username · Progress tracking',
    status: 'pending',
    date: 'Coming Soon',
    tag: 'INFRA',
  },
  {
    id: 6,
    title: 'Leaderboard + Elite Mode',
    sub: 'Global rankings · Slang Jenga · Reward eligibility',
    status: 'pending',
    date: 'Coming Soon',
    tag: 'SOCIAL',
  },
  {
    id: 7,
    title: 'NFT Certificate Mint',
    sub: 'Soulbound ERC-721 on Base · Proof of knowledge on-chain',
    status: 'pending',
    date: 'Coming Soon',
    tag: 'WEB3',
  },
  {
    id: 8,
    title: 'Farcaster Frame Integration',
    sub: 'Mini app on Base · Frame-native quiz challenges',
    status: 'pending',
    date: 'Coming Soon',
    tag: 'FRAME',
  },
  {
    id: 9,
    title: 'Public Launch on Base',
    sub: 'Official launch · Base Grants submission · Community open',
    status: 'pending',
    date: 'TBA',
    tag: 'LAUNCH',
  },
];

// LAUNCH TARGET — update this to your actual date
const LAUNCH_DATE = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

const doneCount = MILESTONES.filter(m => m.status === 'done').length;
const activeCount = MILESTONES.filter(m => m.status === 'active').length;
const progress = ((doneCount + activeCount * 0.5) / MILESTONES.length) * 100;

// ── COUNTDOWN HOOK ─────────────────────────────────────
function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

// ── FLIP DIGIT ─────────────────────────────────────────
function FlipDigit({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center gap-2">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={str}
          className="digit-box"
          initial={{ y: -20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {str}
        </motion.div>
      </AnimatePresence>
      <span className="digit-label">{label}</span>
    </div>
  );
}

// ── PAGE ───────────────────────────────────────────────
export default function PullChainCountdown() {
  const { days, hours, minutes, seconds } = useCountdown(LAUNCH_DATE);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  return (
    <div ref={containerRef} className="relative min-h-screen" style={{ position: 'relative' }} suppressHydrationWarning>

      {/* Grid background */}
      <div className="grid-bg" style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }} />

      {/* Glow blobs */}
      <div className="glow-purple" style={{ top: '-200px', left: '-200px' }} />
      <div className="glow-yellow" style={{ top: '200px', right: '-100px' }} />

      {/* ── NAV ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(5,5,8,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(124,58,237,0.15)',
        padding: '14px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '18px',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--ink)',
        }}>
          Pull<span style={{ color: 'var(--purple)' }}>Chain</span>
          <span style={{ color: 'var(--yellow)', marginLeft: '2px' }}>.</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div className="live-pill">
            <div className="live-dot" />
            Building in Public
          </div>
          <a
            href="https://x.com/PullChainFun"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              color: 'var(--ink-2)',
              textDecoration: 'none',
              textTransform: 'uppercase',
            }}
          >
            @PullChainFun ↗
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        position: 'relative',
        padding: 'clamp(60px, 10vh, 120px) clamp(24px, 5vw, 80px)',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-label" style={{ marginBottom: '24px' }}>
            Gamified Web3 Education · Base Network
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(52px, 9vw, 112px)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            marginBottom: '24px',
            color: 'var(--ink)',
          }}>
            PULL<br />
            <span style={{ color: 'var(--purple)' }}>CHAIN</span>
            <span style={{ color: 'var(--yellow)' }}>.</span>
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(12px, 1.4vw, 14px)',
            color: 'var(--ink-2)',
            lineHeight: 1.8,
            maxWidth: '480px',
            marginBottom: '48px',
          }}>
            Pull blocks. Learn crypto. Earn certificates on Base.<br />
            The first Jenga-powered Web3 education game.
          </p>

          {/* Progress bar */}
          <div style={{
            marginBottom: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ink-3)',
            }}>
              Build Progress
            </span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '10px',
              color: 'var(--purple)',
              fontWeight: 700,
            }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: '48px' }}>
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </motion.div>

        {/* ── COUNTDOWN ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-label" style={{ marginBottom: '20px' }}>
            Estimated Launch Countdown
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 'clamp(6px, 1.5vw, 16px)',
            flexWrap: 'wrap',
            marginBottom: '64px',
          }}>
            <FlipDigit value={days} label="Days" />
            <span className="digit-sep">:</span>
            <FlipDigit value={hours} label="Hours" />
            <span className="digit-sep">:</span>
            <FlipDigit value={minutes} label="Minutes" />
            <span className="digit-sep">:</span>
            <FlipDigit value={seconds} label="Seconds" />
          </div>
        </motion.div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '0 clamp(24px, 5vw, 80px) 120px',
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <div className="section-label" style={{ marginBottom: '32px' }}>
            Build Timeline — {MILESTONES.length} Milestones
          </div>
        </motion.div>

        <div style={{ position: 'relative' }}>
          <div className="connector" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.id}
                className="milestone-row"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.1 + i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="milestone-num">
                  {String(m.id).padStart(2, '0')}
                </div>

                <div className={`milestone-card ${m.status}`}>
                  <div className="milestone-inner" style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1 }}>
                      <div className={`status-dot ${m.status}`} />
                      <div>
                        <div className="milestone-title">{m.title}</div>
                        <div className="milestone-sub">{m.sub}</div>
                      </div>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      gap: '6px',
                      flexShrink: 0,
                    }}>
                      <span className={`milestone-tag ${m.status}`}>{m.tag}</span>
                      <span className={`milestone-date ${m.status}`}>{m.date}</span>
                    </div>
                  </div>

                  {/* Status strip */}
                  {m.status === 'done' && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(124,58,237,0.15)',
                    }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6L5 9L10 3" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '10px',
                        color: 'var(--purple)',
                        letterSpacing: '0.1em',
                      }}>
                        SHIPPED
                      </span>
                    </div>
                  )}

                  {m.status === 'active' && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(250,204,21,0.12)',
                    }}>
                      <div style={{
                        flex: 1,
                        height: '2px',
                        background: 'var(--void-4)',
                        position: 'relative',
                        overflow: 'hidden',
                      }}>
                        <motion.div
                          style={{
                            height: '100%',
                            background: 'linear-gradient(90deg, var(--yellow), transparent)',
                            width: '60%',
                            position: 'absolute',
                          }}
                          animate={{ x: ['-60%', '200%'] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                      <span style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '10px',
                        color: 'var(--yellow)',
                        letterSpacing: '0.1em',
                        flexShrink: 0,
                      }}>
                        LIVE NOW
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOLLOW SECTION ── */}
      <section style={{
        borderTop: '1px solid rgba(124,58,237,0.15)',
        padding: 'clamp(48px, 8vh, 80px) clamp(24px, 5vw, 80px)',
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '28px',
        textAlign: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: 'var(--ink)',
            marginBottom: '12px',
          }}>
            Follow the build live
          </div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            color: 'var(--ink-3)',
            letterSpacing: '0.04em',
            lineHeight: 1.8,
          }}>
            Every milestone ships in public. Watch the game get built from zero.
          </p>
        </motion.div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { handle: '@PullChainFun', href: 'https://x.com/PullChainFun', primary: true },
            { handle: '@mojeebeth', href: 'https://x.com/mojeebeth', primary: false },
          ].map(({ handle, href, primary }) => (
            <motion.a
              key={handle}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 28px',
                background: primary ? 'var(--purple)' : 'transparent',
                border: `1px solid ${primary ? 'var(--purple)' : 'var(--void-4)'}`,
                color: primary ? 'white' : 'var(--ink-2)',
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
                letterSpacing: '-0.01em',
                transition: 'all 0.2s',
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {handle}
              <span style={{ opacity: 0.6, fontSize: '12px' }}>↗</span>
            </motion.a>
          ))}
        </div>

        <div style={{
          marginTop: '40px',
          fontFamily: 'var(--font-body)',
          fontSize: '10px',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'var(--ink-3)',
        }}>
          PullChain · Built by{' '}
          <a
            href="https://x.com/mojeebeth"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--purple)', textDecoration: 'none' }}
          >
            @mojeebeth
          </a>
          {' '}· BlindspotLab · Lagos 🇳🇬
        </div>
      </section>

    </div>
  );
}