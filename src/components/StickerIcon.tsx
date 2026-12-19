import {
  Coffee,
  Croissant,
  Crown,
  Flame,
  Heart,
  MapPin,
  Music,
  Sun,
} from 'lucide-react';
import { Sticker } from '../types/swarm';

export function StickerIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: Sticker['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'coffee':
      return <Coffee className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'map':
      return <MapPin className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'croissant':
      return <Croissant className={className} />;
    case 'heart':
      return <Heart className={className} />;
  }
}
