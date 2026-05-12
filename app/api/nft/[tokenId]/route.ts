import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

const BASE_URL = 'https://pullchain.fun';

const DIFF_META: Record<string, {
  name: string;
  description: string;
  tier: string;
  color: string;
  difficulty: string;
}> = {
  easy: {
    name: 'PullChain — Crypto Basics Certificate',
    description: 'Soulbound certificate of completion for the Crypto Basics tier on PullChain. Earned by pulling blocks and mastering foundational crypto knowledge on Base.',
    tier: 'Crypto Basics',
    color: '#7C3AED',
    difficulty: 'Easy',
  },
  medium: {
    name: 'PullChain — DeFi & Protocols Certificate',
    description: 'Soulbound certificate of completion for the DeFi & Protocols tier on PullChain. Earned by pulling blocks and mastering DeFi concepts on Base.',
    tier: 'DeFi & Protocols',
    color: '#FACC15',
    difficulty: 'Medium',
  },
  hard: {
    name: 'PullChain — Trenches Only Certificate',
    description: 'Soulbound certificate of completion for the Trenches Only tier on PullChain. Earned by the most battle-hardened crypto natives on Base.',
    tier: 'Trenches Only',
    color: '#EF4444',
    difficulty: 'Hard',
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ tokenId: string }> }
) {
  try {
    const { tokenId: tokenIdStr } = await params;
    const tokenId = parseInt(tokenIdStr);

    if (isNaN(tokenId)) {
      return NextResponse.json({ error: 'Invalid token ID' }, { status: 400 });
    }

    const cert = await db.certificate.findFirst({
      where: { nft_token_id: tokenId },
      include: { user: true },
    });

    if (!cert) {
      return NextResponse.json({
        name: `PullChain Certificate #${tokenId}`,
        description: 'Soulbound certificate of completion on PullChain — Pull blocks. Master crypto.',
        image: `${BASE_URL}/api/nft/image/generic`,
        external_url: BASE_URL,
        attributes: [],
      });
    }

    const diffKey = cert.difficulty as string;
    const meta    = DIFF_META[diffKey];
    const pct     = Math.round((cert.score / (cert.words_learned * 5)) * 100);

    const playerName = cert.user.username.startsWith('anon_')
      ? `${cert.user.wallet?.slice(0, 6) ?? '0x????'}…${cert.user.wallet?.slice(-4) ?? '????'}`
      : cert.user.username;

    return NextResponse.json({
      name: `${meta.name} — ${playerName}`,
      description: meta.description,
      image: `${BASE_URL}/api/nft/image/${tokenId}`,
      external_url: `${BASE_URL}/certificate`,
      attributes: [
        { trait_type: 'Difficulty',     value: meta.difficulty },
        { trait_type: 'Tier',           value: meta.tier },
        { trait_type: 'Player',         value: playerName },
        { trait_type: 'Score',          value: cert.score },
        { trait_type: 'Score Percent',  value: `${pct}%` },
        { trait_type: 'Blocks Cleared', value: cert.words_learned },
        { trait_type: 'Network',        value: 'Base' },
        { trait_type: 'Type',           value: 'Soulbound' },
        {
          trait_type:   'Issued',
          display_type: 'date',
          value:        Math.floor(new Date(cert.issued_at).getTime() / 1000),
        },
      ],
    });
  } catch (error) {
    console.error('NFT metadata error:', error);
    return NextResponse.json({ error: 'Failed to fetch metadata' }, { status: 500 });
  }
}