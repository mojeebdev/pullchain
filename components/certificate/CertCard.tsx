'use client';

type Difficulty = 'easy' | 'medium' | 'hard';

interface CertCardProps {
  playerName: string;
  difficulty: Difficulty;
  score: number;
  totalQuestions: number;
  blocksCleared: number;
  totalBlocks: number;
  date?: string;
  compact?: boolean;
}

const DIFF_STYLES: Record<Difficulty, { label: string; badge: string; glow: string; accent: string }> = {
  easy: {
    label: 'Crypto Basics',
    badge: 'text-purple-300 bg-purple-500/10 border-purple-500/25',
    glow:  'shadow-[0_0_64px_rgba(124,58,237,0.18)]',
    accent: '#7C3AED',
  },
  medium: {
    label: 'DeFi & Protocols',
    badge: 'text-yellow-300 bg-yellow-400/10 border-yellow-400/25',
    glow:  'shadow-[0_0_64px_rgba(250,204,21,0.12)]',
    accent: '#FACC15',
  },
  hard: {
    label: 'Trenches Only',
    badge: 'text-red-300 bg-red-500/10 border-red-500/25',
    glow:  'shadow-[0_0_64px_rgba(239,68,68,0.14)]',
    accent: '#EF4444',
  },
};

export default function CertCard({
  playerName,
  difficulty,
  score,
  totalQuestions,
  blocksCleared,
  totalBlocks,
  date,
  compact = false,
}: CertCardProps) {
  const style = DIFF_STYLES[difficulty];
  const pct   = Math.round((score / totalQuestions) * 100);
  const displayDate = date ?? new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div
      className={[
        'relative w-full rounded-2xl bg-[#0D0D14] border border-white/[0.08] overflow-hidden',
        style.glow,
        compact ? 'max-w-xs' : 'max-w-sm',
      ].join(' ')}
      style={{ transform: 'translateZ(0)', willChange: 'auto' }}
    >
      <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, ${style.accent}88, ${style.accent}22)` }} />

      <div className="absolute top-4 right-4 text-[10px] font-mono text-white/10 uppercase tracking-widest select-none">
        pullchain.fun
      </div>

      <div className={compact ? 'px-5 py-4' : 'px-6 py-6'}>

        <div className="mb-5">
          <p className="text-[11px] font-mono text-white/25 uppercase tracking-widest mb-3">
            Certificate of Completion
          </p>
          <h2 className={[
            'font-display font-bold text-white tracking-tight leading-tight',
            compact ? 'text-xl' : 'text-2xl',
          ].join(' ')}>
            {playerName}
          </h2>
          <p className="mt-1 text-sm text-white/40">completed the tower</p>
        </div>

        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${style.badge} mb-5`}>
          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} — {style.label}
        </span>

        <div className="grid grid-cols-3 gap-2 mb-5">
          <StatCell label="Score" value={`${pct}%`} accent={style.accent} />
          <StatCell label="Correct" value={`${score}/${totalQuestions}`} />
          <StatCell label="Cleared" value={`${blocksCleared}/${totalBlocks}`} />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
          <p className="text-[10px] font-mono text-white/20">{displayDate}</p>
          <div className="flex items-center gap-1">
            <span className="text-yellow-400/60 text-xs">⚡</span>
            <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">PullChain</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCell({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5 text-center">
      <p className="text-[9px] font-mono text-white/25 uppercase tracking-widest mb-1">{label}</p>
      <p
        className="text-lg font-display font-bold"
        style={accent ? { color: accent } : { color: 'white' }}
      >
        {value}
      </p>
    </div>
  );
}
