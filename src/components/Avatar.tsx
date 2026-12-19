import { useState } from 'react';
import { Crown } from 'lucide-react';

interface AvatarProps {
  src?: string;
  initials: string;
  color?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  frame?: 'none' | 'gold' | 'ember' | 'sea';
  isMayor?: boolean;
}

const SIZE_MAP = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl',
};

const FRAME_MAP = {
  none: '',
  gold: 'ring-2 ring-[#FFB800] ring-offset-2 ring-offset-[var(--surface-lowest)]',
  ember: 'ring-2 ring-[#EA6B19] ring-offset-2 ring-offset-[var(--surface-lowest)]',
  sea: 'ring-2 ring-[#1D8FE1] ring-offset-2 ring-offset-[var(--surface-lowest)]',
};

export function Avatar({
  src,
  initials,
  color = '#C25300',
  alt,
  size = 'md',
  frame = 'none',
  isMayor = false,
}: AvatarProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative inline-flex shrink-0">
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`${SIZE_MAP[size]} ${FRAME_MAP[frame]} rounded-full object-cover bg-[#FFEAE1] dark:bg-[#342721]`}
        />
      ) : (
        <div
          aria-label={alt}
          style={{ backgroundColor: color }}
          className={`${SIZE_MAP[size]} ${FRAME_MAP[frame]} rounded-full flex items-center justify-center font-display font-bold text-white select-none`}
        >
          {initials}
        </div>
      )}
      {isMayor && (
        <span
          title="Mekân Başkanı"
          className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#FFB800] text-[#412D00] flex items-center justify-center shadow-sm ring-2 ring-[var(--surface-lowest)]"
        >
          <Crown className="w-3 h-3 fill-current" />
        </span>
      )}
    </div>
  );
}
