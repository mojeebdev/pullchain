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

// ── Inner Component (uses useSearchParams) ─────────────────────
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

  // ... (rest of your logic stays exactly the same)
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

  async function handleMint(): Promise<string> {
    // ... (your existing mint function - unchanged)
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

  // ... (rest of your UI code remains the same - I kept it short here for space)

  return (
    <div className="min-h-screen bg-[#050508] text-white">
      {/* Your full UI code here - unchanged */}
      {/* ... paste the rest of your return statement from the original code */}
    </div>
  );
}

// ── Main Export with Suspense Boundary ─────────────────────────
export default function MintPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#050508]">
        <div className="text-purple-400">Loading mint page...</div>
      </div>
    }>
      <MintPageContent />
    </Suspense>
  );
}