'use client';

import { motion } from 'framer-motion';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  /** Display name — used to generate initials fallback */
  name: string;
  /** Optional image URL */
  src?: string;
  size?: AvatarSize;
  /** Show a coloured online / verified dot */
  dot?: 'online' | 'verified' | 'none';
  className?: string;
}

const SIZES: Record<AvatarSize, { outer: string; text: string; dot: string }> = {
  xs: { outer: 'w-6 h-6',   text: 'text-[9px]',  dot: 'w-1.5 h-1.5 border' },
  sm: { outer: 'w-8 h-8',   text: 'text-[11px]', dot: 'w-2 h-2 border' },
  md: { outer: 'w-10 h-10', text: 'text-sm',      dot: 'w-2.5 h-2.5 border-2' },
  lg: { outer: 'w-14 h-14', text: 'text-lg',      dot: 'w-3 h-3 border-2' },
  xl: { outer: 'w-20 h-20', text: 'text-2xl',     dot: 'w-4 h-4 border-2' },
};

const DOT_COLORS = {
  online:   'bg-green-400',
  verified: 'bg-yellow-400',
  none:     '',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

// Deterministic background from name so the same person always gets the same colour
function getGradient(name: string): string {
  const gradients = [
    'from-purple-600 to-purple-900',
    'from-yellow-500 to-orange-700',
    'from-blue-500 to-indigo-800',
    'from-pink-500 to-rose-800',
    'from-emerald-500 to-teal-800',
    'from-red-500 to-rose-900',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xffff;
  return gradients[hash % gradients.length];
}

export default function Avatar({
  name,
  src,
  size = 'md',
  dot = 'none',
  className = '',
}: AvatarProps) {
  const s = SIZES[size];

  return (
    <div className={`relative shrink-0 ${className}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className={[
          s.outer,
          'rounded-full overflow-hidden select-none',
          'ring-1 ring-white/[0.08]',
        ].join(' ')}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${getGradient(name)}`}
          >
            <span className={`font-display font-bold text-white ${s.text}`}>
              {getInitials(name)}
            </span>
          </div>
        )}
      </motion.div>

      {dot !== 'none' && (
        <span
          className={[
            'absolute bottom-0 right-0 rounded-full border-[#050508]',
            s.dot,
            DOT_COLORS[dot],
          ].join(' ')}
        />
      )}
    </div>
  );
}
