import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — PullChain',
  description: 'PullChain is the first Jenga-powered Web3 education game. Pull blocks, learn crypto, earn soulbound NFT certificates on Base.',
};

const STATS = [
  { value: '1,500+', label: 'Topic Cards' },
  { value: '3',      label: 'Difficulty Tiers' },
  { value: 'Base',   label: 'Network' },
  { value: 'ERC-721', label: 'Certificate Standard' },
];

const TEAM = [
  {
    name: 'Mojeeb Titilayo',
    role: 'Founder & Builder',
    handle: '@MojeebMotion',
    href: 'https://x.com/MojeebMotion',
    bio: 'Full-stack Web3 and AI Product Engineer. Founder of BlindspotLab. I design and ship production applications across smart contracts, embedded wallets, authentication, backend systems and user-facing products.',
  },
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--void-01)' }}>

      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        height: '56px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(20px,5vw,64px)',
        background: 'rgba(5,5,8,0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--void-05)',
      }}>
        <Link href="/" style={{
          fontFamily: 'var(--font-display)', fontSize: '17px',
          fontWeight: 700, letterSpacing: '-0.03em',
          color: 'var(--ink-primary)', textDecoration: 'none',
        }}>
          Pull<span style={{ color: '#9D6FFF' }}>Chain</span>
          <span style={{ color: '#FACC15' }}>.</span>
        </Link>
        <Link href="/learn" style={{
          fontFamily: 'var(--font-body)', fontSize: '10px',
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--ink-tertiary)', textDecoration: 'none',
        }}>
          Start Learning →
        </Link>
      </nav>

      <div style={{
        maxWidth: '720px', margin: '0 auto',
        padding: 'clamp(48px,8vh,96px) clamp(20px,5vw,48px)',
      }}>

        {/* Eyebrow */}
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: '9px',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#9D6FFF', marginBottom: '16px',
          display: 'flex', alignItems: 'center', gap: '10px',
        }}>
          <span style={{ width: '16px', height: '1px', background: '#9D6FFF', display: 'block' }} />
          About PullChain
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(36px,6vw,72px)',
          fontWeight: 700, letterSpacing: '-0.04em',
          lineHeight: 0.92, color: 'var(--ink-primary)',
          margin: '0 0 32px',
        }}>
          Learn crypto<br />
          <span style={{ color: '#9D6FFF' }}>the hard way.</span>
        </h1>

        {/* Intro */}
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '13px',
          color: 'var(--ink-secondary)', lineHeight: 1.9,
          marginBottom: '48px', maxWidth: '560px',
        }}>
          PullChain is a gamified Web3 education platform built around a Jenga mechanic.
          Every block in the tower represents a topic. Pull it, read the lesson, pass the quiz.
          Miss the quiz and the tower gets weaker. Collapse it and you lose a life.
          Clear the tier and earn a soulbound NFT certificate on Base — proof that you actually know your stuff.
        </p>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
          gap: '3px', background: 'var(--void-05)',
          border: '1px solid var(--void-05)',
          marginBottom: '64px',
        }}>
          {STATS.map(({ value, label }) => (
            <div key={label} style={{ background: 'var(--void-02)', padding: '20px 16px' }}>
              <div style={{
                fontFamily: 'var(--font-accent)',
                fontSize: 'clamp(18px,3vw,28px)',
                fontWeight: 900, letterSpacing: '-0.03em',
                color: '#9D6FFF', lineHeight: 1, marginBottom: '6px',
              }}>{value}</div>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: '9px',
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'var(--ink-tertiary)',
              }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Why section */}
        <div style={{ marginBottom: '64px' }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', marginBottom: '20px',
          }}>Why PullChain</div>

          {[
            {
              title: 'Most crypto education is passive.',
              body: 'You read a thread, watch a video, forget it in 48 hours. PullChain forces you to recall — if you can\'t answer 4 out of 5 questions, you don\'t move on. That\'s the difference between knowing and knowing.',
            },
            {
              title: 'The Jenga mechanic is intentional.',
              body: 'Crypto knowledge is fragile and interconnected. Remove the wrong block and everything falls. Master the right ones and you build something solid. The game mirrors the reality of navigating Web3.',
            },
            {
              title: 'Certificates should mean something.',
              body: 'Every PullChain certificate is a soulbound ERC-721 on Base — non-transferable, permanently tied to your wallet. It\'s not a PDF you download. It\'s on-chain proof that you completed the tier.',
            },
          ].map(({ title, body }) => (
            <div key={title} style={{
              padding: '20px 0',
              borderTop: '1px solid var(--void-05)',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(16px,2.2vw,20px)',
                fontWeight: 600, letterSpacing: '-0.02em',
                color: 'var(--ink-primary)', marginBottom: '8px',
              }}>{title}</div>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '12px',
                color: 'var(--ink-tertiary)', lineHeight: 1.9, margin: 0,
              }}>{body}</p>
            </div>
          ))}
          <div style={{ height: '1px', background: 'var(--void-05)' }} />
        </div>

        {/* Team */}
        <div style={{ marginBottom: '64px' }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', marginBottom: '20px',
          }}>Builder</div>

          {TEAM.map(({ name, role, handle, href, bio }) => (
            <div key={name} style={{
              padding: '24px',
              border: '1px solid var(--void-05)',
              background: 'var(--void-02)',
              display: 'flex', gap: '20px', alignItems: 'flex-start',
            }}>
              {/* Avatar placeholder */}
              <div style={{
                width: '48px', height: '48px', flexShrink: 0,
                background: 'var(--void-04)',
                border: '1px solid rgba(124,58,237,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontSize: '18px',
                fontWeight: 700, color: '#9D6FFF',
              }}>M</div>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px', fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: 'var(--ink-primary)', marginBottom: '2px',
                }}>{name}</div>
                <div style={{
                  fontFamily: 'var(--font-body)', fontSize: '9px',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: '#9D6FFF', marginBottom: '10px',
                }}>{role}</div>
                <p style={{
                  fontFamily: 'var(--font-body)', fontSize: '11px',
                  color: 'var(--ink-tertiary)', lineHeight: 1.8,
                  margin: '0 0 10px',
                }}>{bio}</p>
                <a href={href} target="_blank" rel="noopener noreferrer" style={{
                  fontFamily: 'var(--font-body)', fontSize: '9px',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: '#9D6FFF', textDecoration: 'none',
                  borderBottom: '1px solid rgba(124,58,237,0.3)',
                }}>{handle} ↗</a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          padding: '32px', textAlign: 'center',
          border: '1px solid rgba(124,58,237,0.2)',
          background: 'rgba(124,58,237,0.04)',
        }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(20px,3vw,32px)',
            fontWeight: 700, letterSpacing: '-0.03em',
            color: 'var(--ink-primary)', marginBottom: '8px',
          }}>Pull your first block.</div>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '11px',
            color: 'var(--ink-tertiary)', lineHeight: 1.8,
            marginBottom: '20px',
          }}>Start with easy tier. 500 topics. No wallet needed to begin.</p>
          <Link href="/learn" style={{
            display: 'inline-block', padding: '14px 32px',
            background: '#7C3AED', color: 'white',
            fontFamily: 'var(--font-display)', fontSize: '13px',
            fontWeight: 600, letterSpacing: '-0.01em',
            textDecoration: 'none',
          }}>Start Learning →</Link>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--void-05)',
        padding: '20px clamp(20px,5vw,64px)',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '12px',
      }}>
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: '9px',
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'var(--ink-tertiary)',
        }}>© {new Date().getFullYear()} PullChain · BlindspotLab</span>
        <div style={{ display: 'flex', gap: '20px' }}>
          {[
            { label: 'Terms', href: '/terms' },
            { label: 'Privacy', href: '/privacy' },
          ].map(({ label, href }) => (
            <Link key={label} href={href} style={{
              fontFamily: 'var(--font-body)', fontSize: '9px',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--ink-tertiary)', textDecoration: 'none',
            }}>{label}</Link>
          ))}
        </div>
        {/* PullChain's Arcapush listing. The badge is an SVG drawn by arcapush.com (dark version); the image loads
            with no referrer, and the link keeps its referrer so Arcapush can count the visits PullChain sends. */}
        <a
          href="https://arcapush.com/startup/edtech/pullchain-pull-blocks-master-crypto"
          target="_blank"
          rel="noopener"
          style={{ display: 'block', lineHeight: 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a remote SVG badge; next/image would only pass it through */}
          <img
            src="https://arcapush.com/badge/product/pullchain-pull-blocks-master-crypto?theme=dark"
            alt="PullChain on Arcapush"
            height={28}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ display: 'block', height: '28px', width: 'auto' }}
          />
        </a>
      </footer>
    </div>
  );
}
