import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';

export const metadata: Metadata = {
  title: {
    default: 'PullChain — Pull Blocks. Master Crypto.',
    template: '%s · PullChain',
  },
  description:
    'The first Jenga-powered Web3 education game. Pull blocks, learn crypto, earn soulbound NFT certificates on Base.',
  keywords: [
    'crypto education',
    'web3 learning',
    'blockchain game',
    'jenga crypto',
    'base network',
    'NFT certificate',
    'DeFi education',
    'PullChain',
  ],
  authors: [{ name: 'Mojeeb Titilayo', url: 'https://mojeeb.xyz' }],
  creator: 'BlindspotLab',
  metadataBase: new URL('https://pullchain.fun'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pullchain.fun',
    siteName: 'PullChain',
    title: 'PullChain — Pull Blocks. Master Crypto.',
    description:
      'The first Jenga-powered Web3 education game. Pull blocks, learn crypto, earn soulbound NFT certificates on Base.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PullChain — Pull Blocks. Master Crypto.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PullChain — Pull Blocks. Master Crypto.',
    description:
      'The first Jenga-powered Web3 education game on Base.',
    images: ['/og-image.png'],
    creator: '@PullChainFun',
    site: '@PullChainFun',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/apple-icon.png',
    other: [
      {
        rel: 'apple-touch-icon',
        url: '/apple-icon.png',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#04040A',
};

// ── LAYOUT ─────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Fontshare — Clash Display */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Unbounded:wght@400;700;900&display=swap"
          rel="stylesheet"
        />

        {/* Umami Analytics */}
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="434d6e8b-66c5-43a4-8325-4bf4a3a1d31b"
        />
      </head>
      <body>
        <Providers>
          {/* Content sits above the dot grid fixed layers in globals.css */}
          <div className="z-above">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}