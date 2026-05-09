'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { href: '/learn',       label: 'Learn'       },
  { href: '/leaderboard', label: 'Leaderboard' },
  { href: '/certificate', label: 'Certs'       },
  { href: '/dashboard',   label: 'Profile'     },
];

export function AppNav() {
  const path = usePathname();
  const { logout, user } = usePrivy();

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      height: '56px',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 clamp(20px,4vw,56px)',
      background: 'rgba(5,5,8,0.88)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(124,58,237,0.14)',
    }}>
      <Link href="/learn" style={{
        fontFamily: 'var(--font-display)',
        fontSize: '17px', fontWeight: 700,
        letterSpacing: '-0.03em',
        color: 'var(--ink-primary)',
        textDecoration: 'none',
        display: 'flex', alignItems: 'center', gap: '2px',
      }}>
        <img src="/logo-mark.png" alt="" style={{ width: '22px', height: '22px', objectFit: 'contain', marginRight: '6px' }} />
        Pull<span style={{ color: '#9D6FFF' }}>Chain</span><span style={{ color: '#FACC15' }}>.</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {NAV_LINKS.map(l => (
          <Link key={l.href} href={l.href} style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px', letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: path.startsWith(l.href) ? '#9D6FFF' : 'var(--ink-tertiary)',
            textDecoration: 'none',
            padding: '6px 12px',
            transition: 'color 0.2s',
            borderBottom: path.startsWith(l.href) ? '1px solid #7C3AED' : '1px solid transparent',
          }}>
            {l.label}
          </Link>
        ))}
        <button onClick={() => logout()} style={{
          marginLeft: '8px',
          fontFamily: 'var(--font-body)',
          fontSize: '9px', letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--ink-tertiary)',
          background: 'none',
          border: '1px solid rgba(44,44,58,0.8)',
          padding: '5px 12px',
          cursor: 'pointer',
          transition: 'border-color 0.2s, color 0.2s',
        }}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export function Loader() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: 'var(--void-01)',
    }}>
      <motion.div
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        style={{
          fontFamily: 'var(--font-body)', fontSize: '10px',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--ink-tertiary)',
        }}
      >
        Loading…
      </motion.div>
    </div>
  );
}

export function Empty({ message, cta }: { message: string; cta?: { label: string; href: string } }) {
  return (
    <div style={{
      padding: '56px 32px', textAlign: 'center',
      border: '1px solid var(--void-05)',
      background: 'var(--void-02)',
    }}>
      <p style={{
        fontFamily: 'var(--font-body)', fontSize: '12px',
        color: 'var(--ink-tertiary)', lineHeight: 1.8,
        marginBottom: cta ? '20px' : 0,
      }}>{message}</p>
      {cta && (
        <Link href={cta.href} style={{
          fontFamily: 'var(--font-body)', fontSize: '10px',
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: '#9D6FFF', textDecoration: 'none',
          borderBottom: '1px solid rgba(124,58,237,0.3)',
        }}>
          {cta.label} →
        </Link>
      )}
    </div>
  );
}