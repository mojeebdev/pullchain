import type { Metadata } from 'next';
import LandingAuth from '@/components/auth/LandingAuth';

export const metadata: Metadata = {
  title: 'PullChain — Pull Blocks. Master Crypto.',
  description:
    'The first Jenga-powered Web3 education game. Pull blocks, learn crypto, earn soulbound NFT certificates on Base.',
};

/**
 * Public root landing. Unauthenticated visitors stay on `/`.
 * Does not redirect to /learn (that route remains protected).
 */
export default function RootPage() {
  return <LandingAuth redirectIfAuthenticated={false} />;
}
