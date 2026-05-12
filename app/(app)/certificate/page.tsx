'use client';
import { useUser } from '@/hooks/useUser';
import { usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AppNav, Loader } from '@/components/AppShell';

interface Certificate {
  id: string; difficulty: string; score: number;
  words_learned: number; issued_at: string;
  nft_token_id: number | null; minted_at: string | null;
}

const DIFF: Record<string, { color: string; border: string; bg: string; label: string }> = {
  easy:   { color: '#9D6FFF', border: 'rgba(157,111,255,0.28)', bg: 'rgba(157,111,255,0.07)', label: 'Trench Initiate' },
  medium: { color: '#FACC15', border: 'rgba(250,204,21,0.28)',  bg: 'rgba(250,204,21,0.06)',  label: 'Degen Scholar' },
  hard:   { color: '#FF3B5C', border: 'rgba(255,59,92,0.28)',   bg: 'rgba(255,59,92,0.06)',   label: 'Protocol Maxi' },
};

const CONTRACT          = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS ?? '';
const NFT_CONTRACT      = '0x5b9e85bbee0ba7abc3f69833bf97ea8799e0e3b3';
const OPENSEA_COLLECTION = 'https://opensea.io/collection/pullchain-certificate';

export default function CertificatePage() {
  const { user, loading } = useUser();
  const { getAccessToken } = usePrivy();
  const router = useRouter();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) { router.push('/login'); return; }
    if (user) fetchCerts();
  }, [user, loading]);

  const fetchCerts = async () => {
    try {
      const token = await getAccessToken();
      const r = await fetch('/api/certificate/mint', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (r.ok) { const d = await r.json(); setCerts(d.certificates ?? []); }
    } catch {} finally { setFetching(false); }
  };

  if (loading || fetching) return <Loader />;

  const hasEasyCert = certs.some(c => c.difficulty === 'easy' && c.minted_at);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--void-01)' }}>
      <AppNav />

      <div style={{
        maxWidth: '1000px', margin: '0 auto',
        padding: 'clamp(40px,6vh,72px) clamp(20px,4vw,56px)',
      }}>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: '9px',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: '#9D6FFF', marginBottom: '12px',
            display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <span style={{ width: '16px', height: '1px', background: '#9D6FFF', display: 'block' }} />
            Proof of Knowledge
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px,5vw,60px)',
            fontWeight: 700, letterSpacing: '-0.04em',
            color: 'var(--ink-primary)', margin: 0, lineHeight: 1,
          }}>
            Your<br />
            <span style={{ color: '#9D6FFF' }}>Certificates</span>
          </h1>
        </motion.div>

        {certs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              padding: '56px 32px', textAlign: 'center',
              border: '1px solid var(--void-05)',
              background: 'var(--void-02)',
            }}
          >
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: '32px',
              fontWeight: 700, letterSpacing: '-0.03em',
              color: 'var(--ink-tertiary)', marginBottom: '12px',
            }}>None yet.</div>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '11px',
              color: 'var(--ink-tertiary)', lineHeight: 1.8, marginBottom: '24px',
            }}>Complete a difficulty tier to earn your first certificate.</p>
            <Link href="/learn" style={{
              fontFamily: 'var(--font-body)', fontSize: '10px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: '#9D6FFF', textDecoration: 'none',
              borderBottom: '1px solid rgba(124,58,237,0.3)',
            }}>Start Learning →</Link>
          </motion.div>
        ) : (
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '3px', background: 'var(--void-05)',
            border: '1px solid var(--void-05)',
            marginBottom: '48px',
          }}>
            {certs.map((cert, i) => {
              const d = DIFF[cert.difficulty] ?? DIFF.easy;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    background: 'var(--void-02)', padding: '32px 28px',
                    display: 'flex', flexDirection: 'column',
                    justifyContent: 'space-between', gap: '24px',
                  }}
                >
                  <div>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'flex-start', marginBottom: '20px',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-body)', fontSize: '8px',
                        letterSpacing: '0.16em', textTransform: 'uppercase',
                        color: d.color, border: `1px solid ${d.border}`,
                        background: d.bg, padding: '3px 8px',
                      }}>{cert.difficulty.toUpperCase()}</span>
                      {cert.minted_at && (
                        <span style={{
                          fontFamily: 'var(--font-body)', fontSize: '8px',
                          letterSpacing: '0.12em', textTransform: 'uppercase',
                          color: '#00FF9D',
                        }}>✓ On-chain</span>
                      )}
                    </div>

                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(22px,3vw,32px)',
                      fontWeight: 700, letterSpacing: '-0.03em',
                      color: 'var(--ink-primary)', lineHeight: 1.1,
                      marginBottom: '4px',
                    }}>
                      {cert.difficulty.charAt(0).toUpperCase() + cert.difficulty.slice(1)} Certificate
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-body)', fontSize: '10px',
                      color: d.color, letterSpacing: '0.06em',
                      marginBottom: '20px',
                    }}>{d.label}</div>

                    <div style={{ display: 'flex', gap: '24px' }}>
                      {[
                        { label: 'Words', value: cert.words_learned },
                        { label: 'Score', value: `${cert.score}/5` },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <div style={{
                            fontFamily: 'var(--font-body)', fontSize: '9px',
                            letterSpacing: '0.14em', textTransform: 'uppercase',
                            color: 'var(--ink-tertiary)', marginBottom: '4px',
                          }}>{label}</div>
                          <div style={{
                            fontFamily: 'var(--font-accent)',
                            fontSize: '20px', fontWeight: 900,
                            letterSpacing: '-0.02em', color: d.color,
                          }}>{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{
                      paddingTop: '16px', borderTop: '1px solid var(--void-05)',
                      marginBottom: '16px',
                      display: 'flex', justifyContent: 'space-between',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-body)', fontSize: '9px',
                        color: 'var(--ink-tertiary)',
                      }}>{new Date(cert.issued_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      {cert.nft_token_id && (
                        <span style={{
                          fontFamily: 'var(--font-body)', fontSize: '9px',
                          color: 'var(--ink-tertiary)',
                        }}>Token #{cert.nft_token_id}</span>
                      )}
                    </div>

                    {cert.minted_at ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <a
                          href={`https://opensea.io/item/base/${NFT_CONTRACT}/${cert.nft_token_id}`}
                          target="_blank" rel="noopener noreferrer"
                          style={{
                            display: 'block', width: '100%', padding: '12px',
                            textAlign: 'center',
                            background: '#2081E2',
                            color: '#ffffff',
                            fontFamily: 'var(--font-display)', fontSize: '13px',
                            fontWeight: 600, letterSpacing: '-0.01em',
                            textDecoration: 'none',
                          }}
                        >
                          View on OpenSea ↗
                        </a>
                        <a
                          href={`https://basescan.org/token/${CONTRACT}?a=${user?.wallet}`}
                          target="_blank" rel="noopener noreferrer"
                          style={{
                            display: 'block', width: '100%', padding: '12px',
                            textAlign: 'center',
                            background: 'transparent',
                            border: `1px solid ${d.border}`,
                            color: d.color,
                            fontFamily: 'var(--font-body)', fontSize: '9px',
                            letterSpacing: '0.14em', textTransform: 'uppercase',
                            textDecoration: 'none',
                          }}
                        >
                          View on Basescan ↗
                        </a>
                      </div>
                    ) : (
                      <Link
                        href={`/certificate/mint?difficulty=${cert.difficulty}&certId=${cert.id}&score=${cert.score}&blocks=${cert.words_learned}&total=${cert.words_learned}`}
                        style={{
                          display: 'block', width: '100%', padding: '12px',
                          textAlign: 'center',
                          background: d.color, color: '#050508',
                          fontFamily: 'var(--font-display)', fontSize: '13px',
                          fontWeight: 600, letterSpacing: '-0.01em',
                          textDecoration: 'none',
                        }}
                      >
                        Mint NFT →
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Elite Mode Gate */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            padding: '32px 28px',
            background: hasEasyCert ? 'rgba(255,59,92,0.06)' : 'var(--void-02)',
            border: `1px solid ${hasEasyCert ? 'rgba(255,59,92,0.28)' : 'var(--void-05)'}`,
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px',
          }}
        >
          <div>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '8px',
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: hasEasyCert ? '#FF3B5C' : 'var(--ink-tertiary)',
              marginBottom: '8px',
            }}>
              {hasEasyCert ? '⚡ Unlocked' : '🔒 Locked'}
            </div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(20px,3vw,28px)',
              fontWeight: 700, letterSpacing: '-0.03em',
              color: hasEasyCert ? 'var(--ink-primary)' : 'var(--ink-tertiary)',
              marginBottom: '6px',
            }}>Elite Mode</div>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '10px',
              color: 'var(--ink-tertiary)', lineHeight: 1.8, maxWidth: '400px',
            }}>
              {hasEasyCert
                ? 'Slang Jenga — test your trench vocabulary. Pull blocks, decode crypto slang, survive the chaos.'
                : 'Mint your Easy certificate to unlock Elite Mode — Slang Jenga.'}
            </div>
          </div>

          {hasEasyCert ? (
            <Link
              href="/learn/elite"
              style={{
                flexShrink: 0, padding: '14px 28px',
                background: '#FF3B5C', color: '#050508',
                fontFamily: 'var(--font-display)', fontSize: '14px',
                fontWeight: 600, letterSpacing: '-0.01em', textDecoration: 'none',
              }}
            >
              Enter Elite →
            </Link>
          ) : (
            <Link
              href="/learn/easy"
              style={{
                flexShrink: 0, padding: '14px 28px',
                background: 'transparent', color: 'var(--ink-tertiary)',
                fontFamily: 'var(--font-display)', fontSize: '14px',
                fontWeight: 600, letterSpacing: '-0.01em',
                textDecoration: 'none', border: '1px solid var(--void-05)',
              }}
            >
              Complete Easy First →
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
}