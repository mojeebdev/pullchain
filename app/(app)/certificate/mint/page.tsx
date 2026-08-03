'use client';

import { Suspense, useState, useEffect } from 'react';
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { createPublicClient, createWalletClient, custom, http } from 'viem';
import { base } from 'viem/chains';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import CertCard from '@/components/certificate/CertCard';
import MintButton from '@/components/certificate/MintButton';
import Link from 'next/link';

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;
const NFT_CONTRACT     = '0x5b9e85bbee0ba7abc3f69833bf97ea8799e0e3b3';

const ABI = [
  { name: 'mint', type: 'function', stateMutability: 'nonpayable',
    inputs: [{ name: 'difficultyLevel', type: 'uint8' }, { name: 'score', type: 'uint256' }], outputs: [] },
  { name: 'hasCertificate', type: 'function', stateMutability: 'view',
    inputs: [{ name: 'holder', type: 'address' }, { name: 'difficulty', type: 'uint8' }], outputs: [{ type: 'bool' }] },
  { name: 'tokenIdOf', type: 'function', stateMutability: 'view',
    inputs: [{ name: 'holder', type: 'address' }, { name: 'difficulty', type: 'uint8' }], outputs: [{ type: 'uint256' }] },
] as const;

type Difficulty = 'easy' | 'medium' | 'hard';
const DIFF_TO_UINT: Record<Difficulty, number> = { easy: 0, medium: 1, hard: 2 };
const DIFF_COLOR:   Record<Difficulty, string>  = { easy: '#9D6FFF', medium: '#FACC15', hard: '#FF3B5C' };
const DIFF_LABEL:   Record<Difficulty, string>  = {
  easy:   'Crypto Basics',
  medium: 'DeFi & Protocols',
  hard:   'Trenches Only',
};

const publicClient = createPublicClient({
  chain: base,
  transport: http(process.env.NEXT_PUBLIC_BASE_RPC ?? 'https://mainnet.base.org'),
});

function MintPageContent() {
  const { ready, authenticated, user, getAccessToken } = usePrivy();
  const { wallets } = useWallets();
  const params = useSearchParams();

  const difficulty = (params.get('difficulty') ?? 'easy') as Difficulty;
  const score      = Number(params.get('score')  ?? 0);
  const blocks     = Number(params.get('blocks') ?? 0);
  const total      = Number(params.get('total')  ?? 0);
  const accent     = DIFF_COLOR[difficulty];

  const [alreadyMinted, setAlreadyMinted] = useState(false);
  const [tokenId,       setTokenId]       = useState<bigint | null>(null);
  const [checking,      setChecking]      = useState(true);
  const [eligible,      setEligible]      = useState(false);
  const [copied,        setCopied]        = useState(false);
  const [walletCopied,  setWalletCopied]  = useState(false);

  const walletAddress = wallets[0]?.address;
  const shortWallet   = walletAddress
    ? `${walletAddress.slice(0, 6)}…${walletAddress.slice(-4)}`
    : null;

  const playerName =
    user?.twitter?.username ??
    user?.farcaster?.username ??
    user?.email?.address?.split('@')[0] ??
    'anon';

  useEffect(() => {
    async function check() {
      if (!authenticated || !wallets[0]) { setChecking(false); return; }
      try {
        const token  = await getAccessToken();
        const eligibility = await fetch(`/api/certificate/eligibility?difficulty=${difficulty}`, { headers: { Authorization: `Bearer ${token}` } });
        if (eligibility.ok) setEligible(Boolean((await eligibility.json()).eligible));
        const addr   = wallets[0].address as `0x${string}`;
        const d      = DIFF_TO_UINT[difficulty];
        const minted = await publicClient.readContract({ address: CONTRACT_ADDRESS, abi: ABI, functionName: 'hasCertificate', args: [addr, d] });
        if (minted) {
          const id = await publicClient.readContract({ address: CONTRACT_ADDRESS, abi: ABI, functionName: 'tokenIdOf', args: [addr, d] });
          setAlreadyMinted(true);
          setTokenId(id as bigint);
        }
      } catch (e) { console.error(e); } finally { setChecking(false); }
    }
    if (ready) check();
  }, [ready, authenticated, wallets, difficulty, getAccessToken]);

  async function handleMint(): Promise<string> {
    if (!wallets[0]) throw new Error('No wallet connected');
    const wallet = wallets[0];
    const addr   = wallet.address as `0x${string}`;
    await wallet.switchChain(base.id);
    const provider     = await wallet.getEthereumProvider();
    const walletClient = createWalletClient({ account: addr, chain: base, transport: custom(provider) });
    const { request }  = await publicClient.simulateContract({
      address: CONTRACT_ADDRESS, abi: ABI, functionName: 'mint',
      args: [DIFF_TO_UINT[difficulty], BigInt(score)], account: addr,
    });
    const txHash = await walletClient.writeContract(request);
    await publicClient.waitForTransactionReceipt({ hash: txHash });
    const id = await publicClient.readContract({
      address: CONTRACT_ADDRESS, abi: ABI, functionName: 'tokenIdOf',
      args: [addr, DIFF_TO_UINT[difficulty]],
    });
    setAlreadyMinted(true);
    setTokenId(id as bigint);

    const token = await getAccessToken();
    const record = await fetch('/api/certificate/mint', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        difficulty,
        txHash,
      }),
    });
    if (!record.ok) throw new Error('Certificate could not be verified and recorded');

    return txHash;
  }

  function handleShare() {
    const diffLabel  = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
    const tierLabel  = DIFF_LABEL[difficulty];
    const tokenStr   = tokenId?.toString() ?? '';
    const text = `Just minted my ${diffLabel} certificate on @PullChainFun 🏆

Tier: ${tierLabel}
Token #${tokenStr} · Base Mainnet

Want to learn crypto without boring articles? Real use cases, DeFi, slang, on-chain proof — all of it.

Pull blocks. Answer questions. Earn NFTs.

pullchain.fun`;

    if (navigator.share) { navigator.share({ text, url: 'https://pullchain.fun' }).catch(() => {}); }
    else { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  }

  function handleCopyWallet() {
    if (!walletAddress) return;
    navigator.clipboard.writeText(walletAddress);
    setWalletCopied(true);
    setTimeout(() => setWalletCopied(false), 2000);
  }

  if (!ready || checking) return (
    <div style={{ minHeight: '100dvh', background: 'var(--void-01)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.4, repeat: Infinity }}
        style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-tertiary)' }}>
        Checking certificate…
      </motion.div>
    </div>
  );

  if (!authenticated) return (
    <div style={{ minHeight: '100dvh', background: 'var(--void-01)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center', gap: '20px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,5vw,44px)', fontWeight: 700, letterSpacing: '-0.04em', color: 'var(--ink-primary)', margin: 0, lineHeight: 1 }}>
        Connect your wallet<br /><span style={{ color: '#9D6FFF' }}>to claim.</span>
      </h1>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--ink-tertiary)', lineHeight: 1.8, maxWidth: '300px' }}>
        Your certificate lives on Base permanently.
      </p>
      <Link href="/login" style={{ padding: '14px 32px', background: '#7C3AED', color: 'white', fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 600, letterSpacing: '-0.01em', textDecoration: 'none' }}>
        Connect Wallet →
      </Link>
    </div>
  );

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--void-01)', display: 'flex', flexDirection: 'column', isolation: 'isolate' }}>

      <nav style={{
        position: 'sticky', top: 0, zIndex: 50, height: '52px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(16px,4vw,48px)',
        background: 'rgba(5,5,8,0.98)',
        borderBottom: '1px solid var(--void-05)',
      }}>
        <Link href="/learn" style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--ink-primary)', textDecoration: 'none' }}>
          Pull<span style={{ color: '#9D6FFF' }}>Chain</span><span style={{ color: '#FACC15' }}>.</span>
        </Link>

        {shortWallet && (
          <button
            onClick={handleCopyWallet}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'var(--void-02)', border: '1px solid var(--void-05)',
              padding: '6px 12px', cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00FF9D', flexShrink: 0 }} />
            <AnimatePresence mode="wait">
              <motion.span
                key={walletCopied ? 'copied' : 'addr'}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.04em', color: walletCopied ? '#00FF9D' : 'var(--ink-tertiary)' }}
              >
                {walletCopied ? '✓ Copied' : shortWallet}
              </motion.span>
            </AnimatePresence>
            {!walletCopied && (
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '8px', color: 'var(--ink-tertiary)', opacity: 0.5 }}>copy</span>
            )}
          </button>
        )}
      </nav>

      <div style={{
        flex: 1, maxWidth: '480px', margin: '0 auto', width: '100%',
        padding: 'clamp(32px,6vh,64px) clamp(16px,4vw,24px) clamp(48px,8vh,80px)',
        display: 'flex', flexDirection: 'column', gap: '24px', isolation: 'isolate',
      }}>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: alreadyMinted ? '#00FF9D' : accent, marginBottom: '14px' }}>
            <span style={{ width: '16px', height: '1px', background: 'currentColor', display: 'block' }} />
            {alreadyMinted ? `Token #${tokenId?.toString()} · Base Mainnet` : 'Mint your certificate'}
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,7vw,56px)', fontWeight: 700, letterSpacing: '-0.04em', color: 'var(--ink-primary)', lineHeight: 1, margin: 0 }}>
            {alreadyMinted ? 'Claimed.' : 'Tier cleared.'}<br />
            <span style={{ color: accent }}>{alreadyMinted ? 'View on Base.' : 'Claim your cert.'}</span>
          </h1>
        </motion.div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <CertCard
            playerName={playerName}
            difficulty={difficulty}
            score={score}
            totalQuestions={total * 5}
            blocksCleared={blocks}
            totalBlocks={total}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative', zIndex: 10 }}
        >
          {alreadyMinted ? (
            <>
              <a
                href={`https://opensea.io/item/base/${NFT_CONTRACT}/${tokenId?.toString()}`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'block', width: '100%', padding: '15px',
                  background: '#2081E2', color: '#ffffff',
                  fontFamily: 'var(--font-display)', fontSize: '14px',
                  fontWeight: 600, letterSpacing: '-0.01em',
                  textAlign: 'center', textDecoration: 'none',
                }}
              >
                View on OpenSea ↗
              </a>
              <a
                href={`https://basescan.org/token/${CONTRACT_ADDRESS}?a=${walletAddress}`}
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'block', width: '100%', padding: '15px',
                  background: 'transparent', color: 'var(--ink-secondary)',
                  fontFamily: 'var(--font-display)', fontSize: '13px',
                  fontWeight: 600, letterSpacing: '-0.01em',
                  textAlign: 'center', textDecoration: 'none',
                  border: '1px solid var(--void-05)',
                }}
              >
                View on Basescan ↗
              </a>
              <button
                onClick={handleShare}
                style={{
                  width: '100%', padding: '15px', background: 'transparent',
                  color: 'var(--ink-secondary)', fontFamily: 'var(--font-display)',
                  fontSize: '13px', fontWeight: 600, letterSpacing: '-0.01em',
                  border: '1px solid var(--void-05)', cursor: 'pointer',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span key={copied ? 'c' : 's'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {copied ? '✓ Copied' : 'Share on X →'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </>
          ) : (
            <>
              <MintButton
                onMint={handleMint}
                disabled={!wallets[0] || !eligible}
                mintedLabel={`${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Certificate Minted`}
              />
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-tertiary)', textAlign: 'center', lineHeight: 1.8 }}>
                Soulbound ERC-721 · Base Mainnet · Non-transferable
              </p>
            </>
          )}
        </motion.div>

        <Link
          href="/certificate"
          style={{ fontFamily: 'var(--font-body)', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-tertiary)', textDecoration: 'none', textAlign: 'center', WebkitTapHighlightColor: 'transparent' }}
        >
          ← Back to certificates
        </Link>
      </div>
    </div>
  );
}

export default function MintPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100dvh', background: 'var(--void-01)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-tertiary)' }}>Loading…</div>
      </div>
    }>
      <MintPageContent />
    </Suspense>
  );
}
