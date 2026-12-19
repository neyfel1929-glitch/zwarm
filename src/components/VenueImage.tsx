import { useState } from 'react';
import { Coffee, Compass, Landmark, Music, Trees, UtensilsCrossed } from 'lucide-react';
import { VenueCategory } from '../types/swarm';

interface VenueImageProps {
  src?: string;
  alt: string;
  category: VenueCategory;
  className?: string;
}

function CategoryGlyph({ category }: { category: VenueCategory }) {
  switch (category) {
    case 'Kafe':
      return <Coffee className="w-7 h-7 opacity-80" />;
    case 'Bar':
      return <Music className="w-7 h-7 opacity-80" />;
    case 'Park':
      return <Trees className="w-7 h-7 opacity-80" />;
    case 'Fırın':
    case 'Restoran':
      return <UtensilsCrossed className="w-7 h-7 opacity-80" />;
    case 'Kültür':
      return <Landmark className="w-7 h-7 opacity-80" />;
    default:
      return <Compass className="w-7 h-7 opacity-80" />;
  }
}

export function VenueImage({ src, alt, category, className = 'w-full h-44' }: VenueImageProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} object-cover rounded-[12px] bg-[#FFEAE1] dark:bg-[#342721]`}
      />
    );
  }

  return (
    <div
      className={`${className} rounded-[12px] bg-gradient-to-br from-[#FFEAE1] to-[#F5DED4] dark:from-[#342721] dark:to-[#251913] text-[#9A4100] dark:text-[#FFB691] flex flex-col items-center justify-center gap-2 p-3 text-center`}
    >
      <CategoryGlyph category={category} />
      <span className="text-xs font-bold leading-tight line-clamp-2">{alt}</span>
    </div>
  );
}
