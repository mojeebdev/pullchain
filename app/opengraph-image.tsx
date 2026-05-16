import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'PullChain — Pull blocks. Master crypto. Own your knowledge.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          background: '#07070F',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 80px',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(157,111,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(157,111,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            display: 'flex',
          }}
        />

        {/* Hexagon glow top-right */}
        <div
          style={{
            position: 'absolute',
            top: '-60px',
            right: '-60px',
            width: '380px',
            height: '380px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)',
            display: 'flex',
          }}
        />

        {/* Bottom dot row */}
        <div
          style={{
            position: 'absolute',
            bottom: '28px',
            left: '80px',
            right: '80px',
            display: 'flex',
            flexDirection: 'row',
            gap: '10px',
            alignItems: 'center',
          }}
        >
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: i % 5 === 2 ? '#FACC15' : 'rgba(157,111,255,0.25)',
                display: 'flex',
              }}
            />
          ))}
        </div>

        {/* LEFT — Logo + tagline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0px', flex: 1 }}>
          {/* Eyebrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '20px',
            }}
          >
            <div style={{ width: '20px', height: '1px', background: '#9D6FFF', display: 'flex' }} />
            <span
              style={{
                fontSize: '13px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#9D6FFF',
              }}
            >
              Gamified Web3 Education
            </span>
          </div>

          {/* Wordmark */}
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, marginBottom: '28px' }}>
            <span style={{ fontSize: '110px', fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.04em' }}>
              Pull
            </span>
            <span style={{ fontSize: '110px', fontWeight: 900, color: '#9D6FFF', letterSpacing: '-0.04em', marginTop: '-16px' }}>
              Chain
              <span style={{ color: '#FACC15', marginLeft: '6px' }}>.</span>
            </span>
          </div>

          {/* Taglines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '22px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
              PULL BLOCKS.{' '}
              <span style={{ color: '#9D6FFF' }}>MASTER CRYPTO.</span>
            </span>
            <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.38)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              pullchain.fun · Built on Base
            </span>
          </div>
        </div>

        {/* RIGHT — Stats panel */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            width: '260px',
            flexShrink: 0,
          }}
        >
          {/* Metadata tag */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginBottom: '8px' }}>
            <span style={{ fontSize: '10px', color: 'rgba(157,111,255,0.5)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              BLK_0000001
            </span>
            <span style={{ fontSize: '10px', color: 'rgba(157,111,255,0.5)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              NET_PULLCHAIN
            </span>
          </div>

          {/* Stat cards */}
          {[
            { label: 'Topics', value: '1,500+' },
            { label: 'Difficulties', value: 'Easy · Mid · Hard · Elite' },
            { label: 'Certs', value: 'Soulbound on Base' },
          ].map(({ label, value }) => (
            <div
              key={label}
              style={{
                padding: '14px 16px',
                background: 'rgba(157,111,255,0.07)',
                border: '1px solid rgba(157,111,255,0.18)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                {label}
              </span>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
                {value}
              </span>
            </div>
          ))}

          {/* Base badge */}
          <div
            style={{
              marginTop: '4px',
              padding: '10px 14px',
              background: 'rgba(0,82,255,0.12)',
              border: '1px solid rgba(0,82,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#0052FF',
                display: 'flex',
              }}
            />
            <span style={{ fontSize: '11px', color: '#6B9FFF', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Base Mainnet
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}