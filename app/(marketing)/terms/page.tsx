import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service — PullChain',
  description: 'Terms of Service for PullChain — the gamified Web3 education platform on Base.',
};

const LAST_UPDATED = 'May 10, 2026';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using PullChain ("the Platform"), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the Platform. PullChain is operated by BlindspotLab. These terms apply to all users of the Platform, including users who connect wallets, mint certificates, or participate in the leaderboard.`,
  },
  {
    title: '2. Description of Service',
    body: `PullChain is a gamified Web3 education platform. Users pull blocks from a virtual Jenga tower, learn crypto and Web3 terminology, answer quiz questions, and earn soulbound NFT certificates on the Base network upon completing difficulty tiers. The Platform does not provide financial advice, investment recommendations, or any form of regulated financial service.`,
  },
  {
    title: '3. Eligibility',
    body: `You must be at least 18 years old to use the Platform. By using PullChain, you represent that you meet this age requirement. You are responsible for ensuring that your use of the Platform complies with all laws and regulations applicable in your jurisdiction.`,
  },
  {
    title: '4. Wallet Connection and Authentication',
    body: `PullChain uses Privy for authentication. You may connect using a cryptocurrency wallet or an email address. You are solely responsible for maintaining the security of your wallet private keys and seed phrases. PullChain does not have access to, custody of, or control over your wallet or funds. Loss of access to your wallet is your responsibility.`,
  },
  {
    title: '5. NFT Certificates',
    body: `Upon completing a difficulty tier, users may mint a soulbound ERC-721 certificate on Base Mainnet. These certificates are non-transferable and permanently associated with the minting wallet address. Minting requires gas fees paid in ETH on the Base network. PullChain does not guarantee the monetary value of certificates. They are proof-of-knowledge credentials only.`,
  },
  {
    title: '6. Educational Content',
    body: `All content on PullChain — including word definitions, use cases, and examples — is provided for educational purposes only. Nothing on the Platform constitutes financial advice, trading advice, or investment recommendations. Crypto assets involve significant risk. Always conduct your own research before making any financial decisions.`,
  },
  {
    title: '7. User Conduct',
    body: `You agree not to: attempt to manipulate the leaderboard, exploit bugs or vulnerabilities in the Platform, use automated tools or bots to interact with the game, impersonate other users, or engage in any activity that disrupts the Platform or other users' experience. PullChain reserves the right to suspend or terminate accounts that violate these terms.`,
  },
  {
    title: '8. Intellectual Property',
    body: `All content on PullChain — including but not limited to the game design, word database, UI, logo, and branding — is the property of BlindspotLab and protected by applicable intellectual property laws. You may not copy, reproduce, or distribute any content from the Platform without express written permission.`,
  },
  {
    title: '9. Third-Party Services',
    body: `PullChain integrates with third-party services including Privy (authentication), Supabase (database), and the Base network (blockchain). These services have their own terms and privacy policies. PullChain is not responsible for the availability, accuracy, or actions of these third-party services.`,
  },
  {
    title: '10. Disclaimer of Warranties',
    body: `PullChain is provided "as is" and "as available" without warranties of any kind. We do not warrant that the Platform will be uninterrupted, error-free, or free of harmful components. We do not guarantee the accuracy of educational content, though we strive to maintain quality standards.`,
  },
  {
    title: '11. Limitation of Liability',
    body: `To the fullest extent permitted by law, BlindspotLab shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Platform, including loss of funds, loss of data, or loss of access to NFTs or wallet assets.`,
  },
  {
    title: '12. Changes to Terms',
    body: `PullChain reserves the right to update these Terms of Service at any time. Continued use of the Platform after changes constitutes acceptance of the updated terms. We will update the "Last Updated" date at the top of this page when changes are made.`,
  },
  {
    title: '13. Contact',
    body: `For questions about these Terms, contact us at hello@pullchain.fun or reach out on X at @PullChainFun.`,
  },
];

export default function TermsPage() {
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
          <Link href="/privacy" style={{
            fontFamily: 'var(--font-body)', fontSize: '10px',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--ink-tertiary)', textDecoration: 'none',
          }}>Privacy</Link>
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
          }}>Terms of Service</h1>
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
            PullChain is an educational game. We don't give financial advice and we don't hold your funds.
            Read these terms to understand what you're agreeing to when you use the Platform.
          </p>
        </div>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {SECTIONS.map(({ title, body }, i) => (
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
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '12px',
                color: 'var(--ink-tertiary)', lineHeight: 1.9, margin: 0,
              }}>{body}</p>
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
