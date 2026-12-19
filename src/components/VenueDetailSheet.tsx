import { useState } from 'react';
import {
  Camera,
  Compass,
  Crown,
  Flame,
  Gift,
  Heart,
  Lock,
  MapPin,
  MessageCircle,
  MessageSquarePlus,
  Music2,
  Play,
  Radio,
  Send,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { CheckIn, Venue } from '../types/swarm';
import { formatDistance, formatRelativeTime } from '../utils/storage';
import { VenueImage } from './VenueImage';

interface VenueDetailSheetProps {
  venue: Venue;
  recentCheckIns: CheckIn[];
  onClose: () => void;
  onCheckIn: (venueId: string) => void;
  onClaimDeal: (venueId: string, dealId: string) => void;
  onVotePoll: (venueId: string, optionId: string) => void;
  onAddTip: (venueId: string, text: string, isSecretMenu: boolean) => void;
  onToggleTipLike: (venueId: string, tipId: string) => void;
  onOpenMoment: (venueId: string) => void;
  onOpenVenueScreen: (
    screen:
      | 'lounge'
      | 'radar'
      | 'pulse'
      | 'wall'
      | 'music'
      | 'perks'
      | 'secret'
      | 'search'
      | 'reels',
    venueId: string
  ) => void;
}

export function VenueDetailSheet({
  venue,
  recentCheckIns,
  onClose,
  onCheckIn,
  onClaimDeal,
  onVotePoll,
  onAddTip,
  onToggleTipLike,
  onOpenMoment,
  onOpenVenueScreen,
}: VenueDetailSheetProps) {
  const [tipText, setTipText] = useState('');
  const [isSecretMenu, setIsSecretMenu] = useState(false);

  const totalVotes = venue.poll
    ? venue.poll.options.reduce((sum, o) => sum + o.votes, 0)
    : 0;

  const handleTipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = tipText.trim();
    if (!cleaned) return;
    onAddTip(venue.id, cleaned, isSecretMenu);
    setTipText('');
    setIsSecretMenu(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl max-h-[92vh] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-t-[28px] sm:rounded-[20px] flex flex-col animate-surface-enter overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image */}
        <div className="relative shrink-0">
          <VenueImage
            src={venue.image}
            alt={venue.name}
            category={venue.category}
            className="w-full h-48 sm:h-52 rounded-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <p className="text-xs opacity-90">
              {venue.category} · {venue.district} ·{' '}
              <span className="font-mono-num">{formatDistance(venue.distanceMeters)}</span>
            </p>
            <h2 className="font-display font-extrabold text-2xl leading-tight mt-0.5">
              {venue.name}
            </h2>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Address & Key Stats */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-[14px] bg-[var(--surface-low)]">
              <div className="font-mono-num text-lg font-bold text-[var(--text-main)] flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-[#FF9F1C]" />%{venue.energyLevel}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">Canlı enerji</div>
            </div>
            <div className="p-3 rounded-[14px] bg-[var(--surface-low)]">
              <div className="font-mono-num text-lg font-bold text-[var(--text-main)]">
                {venue.totalCheckIns}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">Check-in</div>
            </div>
            <div className="p-3 rounded-[14px] bg-[var(--surface-low)]">
              <div className="font-mono-num text-lg font-bold text-[var(--text-main)]">
                {venue.myVisits}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">Ziyaretin</div>
            </div>
          </div>

          <div className="flex items-start justify-between gap-3 py-3 border-y border-[var(--outline-variant)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#FFB800]/20 text-[#7C5800] dark:text-[#FFDB9D] flex items-center justify-center shrink-0">
                <Crown className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="text-xs text-[var(--text-muted)]">Mekân Başkanı</div>
                <div className="text-sm font-bold text-[var(--text-main)] truncate">
                  {venue.mayorName} · <span className="font-mono-num">{venue.mayorVisits}</span> ziyaret
                </div>
              </div>
            </div>
            <div className="text-right text-xs text-[var(--text-muted)] max-w-[45%]">
              <MapPin className="w-3.5 h-3.5 inline mr-1" />
              {venue.address}
            </div>
          </div>

          {/* Connected Venue Sub-Screens */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'lounge', label: 'Canlı Oda', icon: MessageCircle, color: 'text-[#C25300] dark:text-[#FFB691]' },
                { id: 'radar', label: 'Tanışma Radarı', icon: Radio, color: 'text-[#00609B] dark:text-[#9BCBFF]' },
                { id: 'pulse', label: 'Canlı Enerji', icon: Flame, color: 'text-[#FF9F1C]' },
                { id: 'wall', label: 'Mekân Duvarı', icon: MessageSquarePlus, color: 'text-[#C25300] dark:text-[#FFB691]' },
                { id: 'music', label: 'Müzik Kutusu', icon: Music2, color: 'text-[#7C5800] dark:text-[#FFDB9D]' },
                { id: 'perks', label: 'Fırsatlar', icon: Gift, color: 'text-[#00609B] dark:text-[#9BCBFF]' },
                { id: 'secret', label: 'Gizli Menü', icon: Lock, color: 'text-[#9A4100] dark:text-[#FFB691]' },
                { id: 'search', label: 'Sosyal Keşif', icon: Compass, color: 'text-[#00609B] dark:text-[#9BCBFF]' },
                { id: 'reels', label: 'Mekân Klipleri', icon: Play, color: 'text-[#C25300] dark:text-[#FEB700]' },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenVenueScreen(item.id, venue.id)}
                  className="p-2.5 rounded-[14px] bg-[var(--surface-low)] hover:bg-[var(--surface)] border border-[var(--outline-variant)] flex flex-col items-center gap-1 text-center cursor-pointer transition-colors"
                >
                  <Icon className={`w-4.5 h-4.5 ${item.color}`} />
                  <span className="text-[11px] font-bold text-[var(--text-main)] leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Deals & Rewards */}
          {venue.deals.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="font-display font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-[var(--primary)]" />
                Mekân Fırsatları
              </h3>
              {venue.deals.map((deal) => (
                <div
                  key={deal.id}
                  className="p-3.5 rounded-[14px] bg-[var(--surface-low)] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-main)]">
                      {deal.title}
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">{deal.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onClaimDeal(venue.id, deal.id)}
                    disabled={deal.claimed}
                    className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:cursor-default ${
                      deal.claimed
                        ? 'bg-[var(--surface)] text-[var(--text-muted)]'
                        : 'bg-[#FFB800] text-[#412D00] hover:bg-[#FF9F1C]'
                    }`}
                  >
                    {deal.claimed ? 'Alındı' : 'Fırsatı Al'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Venue Wall Poll */}
          {venue.poll && (
            <div className="space-y-2.5">
              <h3 className="font-display font-bold text-sm text-[var(--text-main)]">
                Mekân Duvarı Anketi
              </h3>
              <p className="text-sm text-[var(--text-muted)]">{venue.poll.question}</p>
              <div className="space-y-2">
                {venue.poll.options.map((opt) => {
                  const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                  const voted = venue.poll?.votedOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onVotePoll(venue.id, opt.id)}
                      className={`relative w-full overflow-hidden rounded-[12px] border text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                        voted
                          ? 'border-[#C25300] bg-[#FFF1EB] dark:bg-[#342721]'
                          : 'border-[var(--outline-variant)] bg-[var(--surface-lowest)] hover:bg-[var(--surface-low)]'
                      }`}
                    >
                      <div
                        style={{ width: `${venue.poll?.votedOptionId ? pct : 0}%` }}
                        className="absolute inset-y-0 left-0 bg-[#FF9F1C]/20 transition-all duration-300"
                      />
                      <div className="relative flex items-center justify-between gap-2 text-sm">
                        <span className="font-bold text-[var(--text-main)]">{opt.label}</span>
                        {venue.poll?.votedOptionId && (
                          <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                            %{pct} ({opt.votes})
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Secret Menu & Tips */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#FFB800]" />
              Gizli Menü ve İpuçları
            </h3>

            <div className="space-y-2.5">
              {venue.tips.map((tip) => (
                <div
                  key={tip.id}
                  className="p-3.5 rounded-[14px] bg-[var(--surface-low)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span>
                      <strong className="text-[var(--text-main)]">{tip.authorName}</strong>
                      {tip.isSecretMenu && ' · Gizli menü'}
                      {' · '}
                      {formatRelativeTime(tip.createdAt)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleTipLike(venue.id, tip.id)}
                      className={`inline-flex items-center gap-1 font-bold cursor-pointer ${
                        tip.likedByMe ? 'text-[#C25300] dark:text-[#FFB691]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${tip.likedByMe ? 'fill-current' : ''}`} />
                      <span className="font-mono-num">{tip.likes}</span>
                    </button>
                  </div>
                  <p className="text-sm text-[var(--text-main)] leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleTipSubmit} className="space-y-2 pt-1">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tipText}
                  onChange={(e) => setTipText(e.target.value)}
                  placeholder="Yeni bir ipucu veya gizli menü notu bırak..."
                  className="flex-1 min-w-0 h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] placeholder:text-[var(--outline)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                />
                <button
                  type="submit"
                  disabled={!tipText.trim()}
                  className="h-11 px-4 rounded-[12px] bg-[#C25300] hover:bg-[#9A4100] disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Ekle
                </button>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isSecretMenu}
                  onChange={(e) => setIsSecretMenu(e.target.checked)}
                  className="rounded accent-[#C25300]"
                />
                Gizli menü önerisi olarak işaretle
              </label>
            </form>
          </div>

          {/* Recent Check-ins at this venue */}
          {recentCheckIns.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-display font-bold text-sm text-[var(--text-main)]">
                Son Check-in’ler
              </h3>
              <div className="space-y-2">
                {recentCheckIns.slice(0, 3).map((ci) => (
                  <div
                    key={ci.id}
                    className="flex items-start justify-between gap-3 py-2 border-b border-[var(--outline-variant)] last:border-b-0"
                  >
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-[var(--text-main)]">
                        {ci.authorName}
                      </span>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-2">
                        {ci.note}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--text-muted)] shrink-0">
                      {formatRelativeTime(ci.createdAt)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Bottom CTA */}
        <div className="p-4 border-t border-[var(--outline-variant)] bg-[var(--surface-lowest)] pb-safe flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenMoment(venue.id)}
            className="h-12 px-4 rounded-full bg-[#FEB700] hover:bg-[#FFB800] text-[#6B4B00] font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            Anlık Kare
          </button>
          <button
            type="button"
            onClick={() => onCheckIn(venue.id)}
            className="flex-1 h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-extrabold text-[15px] shadow-md shadow-[#C25300]/20 transition-colors cursor-pointer"
          >
            Burada Check-in Yap
          </button>
        </div>
      </div>
    </div>
  );
}
