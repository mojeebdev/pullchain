import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import { db } from '@/lib/db';

const DIFF_STYLES: Record<string, { accent: string; label: string; bg: string }> = {
  easy:   { accent: '#7C3AED', label: 'Crypto Basics',    bg: '#0D0B14' },
  medium: { accent: '#FACC15', label: 'DeFi & Protocols', bg: '#0D0C08' },
  hard:   { accent: '#EF4444', label: 'Trenches Only',    bg: '#140808' },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ tokenId: string }> }
) {
  const { tokenId: tokenIdStr } = await params;
  const tokenId = parseInt(tokenIdStr);

  let playerName = 'anon';
  let difficulty = 'easy';
  let score      = 0;
  let blocks     = 0;

  if (!isNaN(tokenId) && tokenIdStr !== 'generic') {
    try {
      const cert = await db.certificate.findFirst({
        where: { nft_token_id: tokenId },
        include: { user: true },
      });

      if (cert) {
        difficulty = cert.difficulty as string;
        score      = cert.score;
        blocks     = cert.words_learned;
        playerName = cert.user.username.startsWith('anon_')
          ? `${cert.user.wallet?.slice(0, 6) ?? '0x????'}…${cert.user.wallet?.slice(-4) ?? '????'}`
          : cert.user.username;
      }
    } catch {}
  }

  const style = DIFF_STYLES[difficulty] ?? DIFF_STYLES.easy;
  const pct   = blocks > 0 ? Math.round((score / (blocks * 5)) * 100) : 0;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: style.bg,
          padding: '48px',
          fontFamily: 'monospace',
          position: 'relative',
        }}
      >
        {/* Top accent bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '4px',
          background: `linear-gradient(90deg, ${style.accent}, transparent)`,
          display: 'flex',
        }} />

        {/* Watermark */}
        <div style={{
          position: 'absolute', top: '24px', right: '48px',
          fontSize: '11px', color: 'rgba(255,255,255,0.12)',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          display: 'flex',
        }}>
          pullchain.fun
        </div>

        {/* Label */}
        <div style={{
          fontSize: '11px', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: style.accent,
          marginBottom: '24px', display: 'flex',
        }}>
          Certificate of Completion
        </div>

        {/* Player name */}
        <div style={{
          fontSize: '52px', fontWeight: 700,
          color: '#ffffff', letterSpacing: '-0.03em',
          lineHeight: 1, marginBottom: '8px', display: 'flex',
        }}>
          {playerName}
        </div>

        <div style={{
          fontSize: '16px', color: 'rgba(255,255,255,0.4)',
          marginBottom: '32px', display: 'flex',
        }}>
          completed the tower
        </div>

        {/* Tier badge */}
        <div style={{
          display: 'flex', alignItems: 'center',
          gap: '8px', marginBottom: '40px',
        }}>
          <div style={{
            fontSize: '12px', letterSpacing: '0.12em',
            textTransform: 'uppercase', color: style.accent,
            border: `1px solid ${style.accent}44`,
            padding: '4px 12px', display: 'flex',
          }}>
            {difficulty.toUpperCase()} — {style.label}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '24px', marginTop: 'auto' }}>
          {[
            { label: 'Score',   value: `${pct}%` },
            { label: 'Correct', value: `${score}` },
            { label: 'Cleared', value: `${blocks}` },
          ].map(({ label, value }) => (
            <div key={label} style={{
              display: 'flex', flexDirection: 'column',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
              padding: '16px 24px', minWidth: '100px',
            }}>
              <div style={{
                fontSize: '9px', letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)', marginBottom: '8px',
                display: 'flex',
              }}>{label}</div>
              <div style={{
                fontSize: '28px', fontWeight: 900,
                color: style.accent, display: 'flex',
              }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          position: 'absolute', bottom: '48px', right: '48px',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.15)', display: 'flex' }}>
            ⚡ PULLCHAIN · BASE MAINNET
          </div>
        </div>
      </div>
    ),
    { width: 800, height: 400 }
  );
}