'use client';

type BadgeVariant = 'purple' | 'yellow' | 'green' | 'red' | 'blue' | 'pink' | 'ghost';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

const VARIANTS: Record<BadgeVariant, string> = {
  purple: 'text-purple-300 bg-purple-500/10 border-purple-500/25',
  yellow: 'text-yellow-300 bg-yellow-400/10 border-yellow-400/25',
  green:  'text-green-300  bg-green-500/10  border-green-500/25',
  red:    'text-red-300    bg-red-500/10    border-red-500/25',
  blue:   'text-blue-300   bg-blue-500/10   border-blue-500/25',
  pink:   'text-pink-300   bg-pink-500/10   border-pink-500/25',
  ghost:  'text-white/40   bg-white/[0.04]  border-white/[0.09]',
};

const DOT_COLORS: Record<BadgeVariant, string> = {
  purple: 'bg-purple-400',
  yellow: 'bg-yellow-400',
  green:  'bg-green-400',
  red:    'bg-red-400',
  blue:   'bg-blue-400',
  pink:   'bg-pink-400',
  ghost:  'bg-white/40',
};

export default function Badge({
  label,
  variant = 'purple',
  dot = false,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full',
        'text-[11px] font-semibold border',
        VARIANTS[variant],
        className,
      ].join(' ')}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_COLORS[variant]}`} />
      )}
      {label}
    </span>
  );
}
