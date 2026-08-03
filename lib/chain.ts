import { createPublicClient, getAddress, http, isAddress, parseEventLogs } from 'viem';
import { base } from 'viem/chains';
import type { Difficulty } from './game-config';

const ABI = [
  { type: 'function', name: 'hasCertificate', stateMutability: 'view', inputs: [{ name: 'holder', type: 'address' }, { name: 'difficulty', type: 'uint8' }], outputs: [{ type: 'bool' }] },
  { type: 'function', name: 'tokenIdOf', stateMutability: 'view', inputs: [{ name: 'holder', type: 'address' }, { name: 'difficulty', type: 'uint8' }], outputs: [{ type: 'uint256' }] },
  { type: 'event', name: 'CertificateMinted', inputs: [
    { name: 'holder', type: 'address', indexed: true },
    { name: 'tokenId', type: 'uint256', indexed: true },
    { name: 'difficulty', type: 'uint8', indexed: false },
    { name: 'score', type: 'uint256', indexed: false },
    { name: 'issuedAt', type: 'uint256', indexed: false },
  ], anonymous: false },
] as const;
const difficultyIndex: Record<Difficulty, number> = { easy: 0, medium: 1, hard: 2 };

function contractAddress() {
  const address = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;
  if (!address || !isAddress(address)) throw new Error('Certificate contract is not configured');
  return getAddress(address);
}

const client = createPublicClient({ chain: base, transport: http(process.env.NEXT_PUBLIC_BASE_RPC || 'https://mainnet.base.org') });

export async function hasOnChainCertificate(wallet: string, difficulty: Difficulty): Promise<boolean> {
  if (!isAddress(wallet)) return false;
  const expectedWallet = getAddress(wallet);
  return client.readContract({
    address: contractAddress(),
    abi: ABI,
    functionName: 'hasCertificate',
    args: [expectedWallet, difficultyIndex[difficulty]],
  });
}

export async function hasOnChainEasyCertificate(wallet: string): Promise<boolean> {
  return hasOnChainCertificate(wallet, 'easy');
}

export async function verifyMintTransaction(hash: `0x${string}`, wallet: string, difficulty: Difficulty) {
  const expectedWallet = getAddress(wallet);
  const [receipt, transaction] = await Promise.all([client.getTransactionReceipt({ hash }), client.getTransaction({ hash })]);
  if (receipt.status !== 'success' || transaction.to?.toLowerCase() !== contractAddress().toLowerCase() || transaction.from.toLowerCase() !== expectedWallet.toLowerCase()) throw new Error('Transaction verification failed');
  const mint = parseEventLogs({ abi: ABI, logs: receipt.logs, eventName: 'CertificateMinted', strict: false }).find((event) =>
    event.args.holder?.toLowerCase() === expectedWallet.toLowerCase() && Number(event.args.difficulty) === difficultyIndex[difficulty],
  );
  if (!mint?.args.tokenId) throw new Error('Certificate mint event was not found');
  const hasCertificate = await client.readContract({ address: contractAddress(), abi: ABI, functionName: 'hasCertificate', args: [expectedWallet, difficultyIndex[difficulty]] });
  if (!hasCertificate) throw new Error('Mint was not confirmed by the certificate contract');
  const tokenId = await client.readContract({ address: contractAddress(), abi: ABI, functionName: 'tokenIdOf', args: [expectedWallet, difficultyIndex[difficulty]] });
  if (tokenId !== mint.args.tokenId) throw new Error('Certificate token ID did not match the mint event');
  return Number(tokenId);
}
