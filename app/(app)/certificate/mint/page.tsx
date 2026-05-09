'use client';

import { Suspense } from 'react';
import { useState, useEffect } from 'react';
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { createPublicClient, createWalletClient, custom, http } from 'viem';
import { base } from 'viem/chains';
import { motion } from 'framer-motion';
import { useSearchParams, useRouter } from 'next/navigation';
import CertCard from '@/components/certificate/CertCard';
import MintButton from '@/components/certificate/MintButton';
import Link from 'next/link';

// ── CONTRACT ───────────────────────────────────────────
const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;

const ABI = [
  {
    name: 'mint',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'difficultyLevel', type: 'uint8' },
      { name: 'score', type: 'uint256' },
    ],
    outputs: [],
  },
  {
    name: 'hasCertificate',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'holder', type: 'address' },
      { name: 'difficulty', type: 'uint8' },
    ],
    outputs: [{ type: 'bool' }],
  },
  {
    name: 'tokenIdOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'holder', type: 'address' },
      { name: 'difficulty', type: 'uint8' },
    ],
    outputs: [{ type: 'uint256' }],
  },
] as const;

type Difficulty = 'easy' | 'medium' | 'hard';

const DIFF_TO_UINT: Record<Difficulty, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

const publicClient = createPublicClient({
  chain: base,
  transport: http(process.env.NEXT_PUBLIC_BASE_RPC ?? 'https://mainnet.base.org'),
});

// ── Inner Component ─────────────────────────────────────
function MintPageContent() {
  const { ready, authenticated, user } = usePrivy();
  const { wallets } = useWallets();
  const router = useRouter();
  const params = useSearchParams();

  const difficulty = (params.get('difficulty') ?? 'easy') as Difficulty;
  const score = Number(params.get('score') ?? 0);
  const blocks = Number(params.get('blocks') ?? 0);
  const total = Number(params.get('total') ?? 0);
  const certId = params.get('certId') ?? '';

  const [alreadyMinted, setAlreadyMinted] = useState(false);
  const [tokenId, setTokenId] = useState<bigint | null>(null);
  const [checking, setChecking] = useState(true);

  const playerName = user?.twitter?.username 
    ?? user?.farcaster?.username 
    ?? user?.email?.address?.split('@')[0] 
    ?? 'anon';

  // Check if already minted
  useEffect(() => {
    async function check() {
      if (!authenticated || !wallets[0]) {
        setChecking(false);
        return;
      }
      try {
        const address = wallets[0].address as `0x${string}`;
        const diffUint = DIFF_TO_UINT[difficulty];

        const minted = await publicClient.readContract({
          address: CONTRACT_ADDRESS,
          abi: ABI,
          functionName: 'hasCertificate',
          args: [address, diffUint],
        });

        if (minted) {
          const id = await publicClient.readContract({
            address: CONTRACT_ADDRESS,
            abi: ABI,
            functionName: 'tokenIdOf',
            args: [address, diffUint],
          });
          setAlreadyMinted(true);
          setTokenId(id as bigint);
        }
      } catch (e) {
        console.error('Check mint error:', e);
      } finally {
        setChecking(false);
      }
    }

    if (ready) check();
  }, [ready, authenticated, wallets, difficulty]);

  // Mint Handler
  async function handleMint(): Promise<string> {
    if (!wallets[0]) throw new Error('No wallet connected');

    const wallet = wallets[0];
    const address = wallet.address as `0x${string}`;

    await wallet.switchChain(base.id);
    const provider = await wallet.getEthereumProvider();

    const walletClient = createWalletClient({
      account: address,
      chain: base,
      transport: custom(provider),
    });

    const { request } = await publicClient.simulateContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: 'mint',
      args: [DIFF_TO_UINT[difficulty], BigInt(score)],
      account: address,
    });

    const txHash = await walletClient.writeContract(request);
    await publicClient.waitForTransactionReceipt({ hash: txHash });

    const id = await publicClient.readContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: 'tokenIdOf',
      args: [address, DIFF_TO_UINT[difficulty]],
    });

    setAlreadyMinted(true);
    setTokenId(id as bigint);

    if (certId) {
      await fetch('/api/certificate/mint', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          certificateId: certId,
          txHash,
          nftTokenId: Number(id),
        }),
      });
    }

    return txHash;
  }

  function handleShare() {
    const text = `Just earned my PullChain ${difficulty} tier certificate on Base 🏆\n\nPull blocks. Master crypto.\n\npullchain.fun\n\n@PullChainFun`;
    if (navigator.share) {
      navigator.share({ text, url: 'https://pullchain.fun' }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
    }
  }

  // Loading State
  if (!ready || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050508]">
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xs tracking-[0.2em] uppercase text-zinc-500"
        >
          Loading certificate...
        </motion.div>
      </div>
    );
  }

  // Not Authenticated
  if (!authenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#050508] px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Connect your wallet</h2>
        <p className="text-zinc-400 mb-8 max-w-xs">Your certificate lives on Base forever.</p>
        <Link 
          href="/login"
          className="px-8 py-4 bg-[#7C3AED] hover:bg-purple-600 transition rounded-2xl font-semibold"
        >
          Connect Wallet →
        </Link>
      </div>
    );
  }

  // Main UI
  return (
    <div className="min-h-screen bg-[#050508] text-white pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#050508]/90 backdrop-blur-xl">
        <div className="max-w-2xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link href="/learn" className="text-lg font-bold tracking-tight">
            Pull<span className="text-[#7C3AED]">Chain</span>
          </Link>
          <div className="text-sm font-mono text-zinc-500">
            {wallets[0]?.address?.slice(0, 6)}...{wallets[0]?.address?.slice(-4)}
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-3">
            {alreadyMinted ? 'Certificate Claimed' : 'Ready to Mint'}
          </h1>
          <p className="text-zinc-400 text-lg">
            {alreadyMinted ? 'Soulbound on Base Mainnet' : 'Your achievement is ready'}
          </p>
        </motion.div>

        <CertCard
          playerName={playerName}
          difficulty={difficulty}
          score={score}
          totalQuestions={total * 5}
          blocksCleared={blocks}
          totalBlocks={total}
        />

        <div className="mt-10 space-y-4">
          {alreadyMinted ? (
            <>
              <a
                href={`https://basescan.org/token/${CONTRACT_ADDRESS}?a=${wallets[0]?.address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 text-center bg-white text-black font-semibold rounded-2xl hover:bg-zinc-200 transition"
              >
                View on Basescan ↗
              </a>

              <button
                onClick={handleShare}
                className="block w-full py-4 text-center border border-white/20 hover:bg-white/5 rounded-2xl transition"
              >
                Share Achievement
              </button>
            </>
          ) : (
            <MintButton onMint={handleMint} disabled={!wallets[0]} />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Page with Suspense ─────────────────────────────
export default function MintPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#050508] flex items-center justify-center">
        <div className="text-purple-400">Loading mint page...</div>
      </div>
    }>
      <MintPageContent />
    </Suspense>
  );
}