import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — PullChain',
  description: 'Privacy Policy for PullChain — the gamified Web3 education platform on Base.',
};

const LAST_UPDATED = 'May 10, 2026';

const SECTIONS = [
  {
    title: '1. Overview',
    body: `PullChain ("we", "us", "our") is operated by BlindspotLab. This Privacy Policy explains what data we collect, how we use it, and your rights regarding your data. We are committed to minimal data collection — we only collect what is necessary to operate the Platform.`,
  },
  {
    title: '2. Data We Collect',
    body: `We collect the following data when you use PullChain:\n\n• Wallet address (if you connect a wallet via Privy)\n• Email address (if you authenticate via email)\n• Username (set during profile setup)\n• Game progress data: topics attempted, quiz scores, difficulty completions\n• Session data: lives used, stability, time taken\n• Leaderboard scores\n• Certificate issuance records\n• Basic usage analytics (page views, feature usage — no personal identifiers)`,
  },
  {
    title: '3. Data We Do Not Collect',
    body: `We do not collect:\n\n• Private keys or seed phrases (we never ask for these)\n• Payment card information\n• Government-issued ID or KYC documents\n• Precise geolocation\n• Browsing history outside of PullChain\n\nWe do not sell your data to third parties. Ever.`,
  },
  {
    title: '4. How We Use Your Data',
    body: `We use your data to:\n\n• Authenticate you and maintain your session\n• Save and display your game progress\n• Generate and store certificate records\n• Display leaderboard rankings\n• Improve the Platform's educational content and game mechanics\n\nWe do not use your data for targeted advertising.`,
  },
  {
    title: '5. Authentication — Privy',
    body: `PullChain uses Privy for authentication. Privy handles wallet connections and email-based login. When you authenticate, Privy creates a unique user ID that we store alongside your game data. Privy's own privacy policy applies to data processed by their service. You can review Privy's privacy policy at privy.io.`,
  },
  {
    title: '6. Blockchain Data',
    body: `When you mint a certificate on Base, your wallet address and the transaction hash are recorded on-chain permanently. Blockchain data is public and immutable — we have no ability to delete or modify on-chain records. This includes your certificate token ID, minting timestamp, and associated difficulty tier.`,
  },
  {
    title: '7. Database and Storage',
    body: `Game progress, user profiles, leaderboard data, and certificate records are stored in a PostgreSQL database hosted by Supabase. Certificate metadata (JSON files for NFT display) is stored in Supabase Storage. Both services are subject to Supabase's own privacy and security practices.`,
  },
  {
    title: '8. Cookies and Local Storage',
    body: `PullChain uses cookies set by Privy for authentication session management (the privy-token cookie). We do not use advertising cookies or third-party tracking cookies. You can clear these cookies at any time through your browser settings, which will log you out of the Platform.`,
  },
  {
    title: '9. Data Retention',
    body: `We retain your data for as long as your account is active. If you would like your account data deleted, contact us at mojeeb.eth@gmail.com. Note that on-chain data (your certificate NFTs and transaction history) cannot be deleted — it is permanently recorded on the Base blockchain.`,
  },
  {
    title: '10. Your Rights',
    body: `Depending on your jurisdiction, you may have rights to:\n\n• Access the data we hold about you\n• Request correction of inaccurate data\n• Request deletion of your off-chain data\n• Object to certain uses of your data\n\nTo exercise any of these rights, contact us at mojeeb.eth@gmail.com.`,
  },
  {
    title: '11. Security',
    body: `We implement reasonable security measures to protect your data, including encrypted connections (HTTPS), authentication via Privy, and access controls on our database. However, no system is perfectly secure. We encourage you to use a strong, unique password for any email authentication and to keep your wallet private keys secure.`,
  },
  {
    title: '12. Children\'s Privacy',
    body: `PullChain is not directed at children under 18 years of age. We do not knowingly collect personal data from children. If you believe a child has provided us with personal data, please contact us and we will delete it promptly.`,
  },
  {
    title: '13. Changes to This Policy',
    body: `We may update this Privacy Policy from time to time. We will update the "Last Updated" date when changes are made. Continued use of the Platform after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: '14. Contact',
    body: `For privacy-related questions or requests, contact us at hello@pullchain.fun or reach out on X at @PullChainFun.`,
  },
];

export default function PrivacyPage() {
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
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link href="/terms" style={{
            fontFamily: 'var(--font-body)', fontSize: '10px',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', textDecoration: 'none',
          }}>Terms</Link>
          <Link href="/learn" style={{
            fontFamily: 'var(--font-body)', fontSize: '10px',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', textDecoration: 'none',
          }}>Play →</Link>
        </div>
      </nav>

      <div style={{
        maxWidth: '720px', margin: '0 auto',
        padding: 'clamp(48px,8vh,96px) clamp(20px,5vw,48px)',
      }}>

        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', marginBottom: '16px',
            display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <span style={{ width: '16px', height: '1px', background: 'var(--ink-tertiary)', display: 'block' }} />
            Legal
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px,5vw,56px)',
            fontWeight: 700, letterSpacing: '-0.04em',
            color: 'var(--ink-primary)', margin: '0 0 16px', lineHeight: 1,
          }}>Privacy Policy</h1>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '11px',
            color: 'var(--ink-tertiary)', letterSpacing: '0.04em',
          }}>Last updated: {LAST_UPDATED}</div>
        </div>

        {/* Intro note */}
        <div style={{
          padding: '16px 20px', marginBottom: '40px',
          border: '1px solid rgba(124,58,237,0.2)',
          background: 'rgba(124,58,237,0.04)',
          borderLeft: '2px solid #7C3AED',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '11px',
            color: 'var(--ink-secondary)', lineHeight: 1.8, margin: 0,
          }}>
            Short version: We collect only what we need to run the game. We don't sell your data.
            We don't track you across the web. On-chain data is public and permanent by design.
          </p>
        </div>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {SECTIONS.map(({ title, body }) => (
            <div key={title} style={{
              padding: '24px 0',
              borderTop: '1px solid var(--void-05)',
            }}>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(15px,2vw,18px)',
                fontWeight: 600, letterSpacing: '-0.02em',
                color: 'var(--ink-primary)', margin: '0 0 10px',
              }}>{title}</h2>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: '12px',
                color: 'var(--ink-tertiary)', lineHeight: 1.9,
                whiteSpace: 'pre-line',
              }}>{body}</div>
            </div>
          ))}
          <div style={{ height: '1px', background: 'var(--void-05)' }} />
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
            { label: 'About', href: '/about' },
            { label: 'Terms', href: '/terms' },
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
