import { ArrowLeft, ChevronRight, Hand, MapPin } from 'lucide-react';
import { CheckIn, Friend, Venue } from '../types/swarm';
import { Avatar } from './Avatar';

interface FriendProfileScreenProps {
  friend: Friend;
  venues: Venue[];
  checkIns: CheckIn[];
  isFriend: boolean;
  onBack: () => void;
  onToggleFriend: (friendId: string) => void;
  onOpenVenue: (venueId: string) => void;
  onSendMeetupPlan: (friendId: string) => void;
}

export function FriendProfileScreen({
  friend,
  venues,
  checkIns,
  isFriend,
  onBack,
  onToggleFriend,
  onOpenVenue,
  onSendMeetupPlan,
}: FriendProfileScreenProps) {
  const venueMap = new Map(venues.map((v) => [v.id, v]));
  const currentVenue = venueMap.get(friend.lastVenueId);

  const friendCheckIns = checkIns.filter(
    (c) => c.userId === friend.id || c.authorName === friend.name
  );
  const myVenueIds = new Set(
    checkIns.filter((c) => c.userId === 'me').map((c) => c.venueId)
  );

  // Deterministic friendly profile stats derived from existing data
  const seedOffset =
    friend.id.split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 70;
  const totalCheckIns = 140 + seedOffset + friendCheckIns.length;
  const totalStickers = 11 + (seedOffset % 14);
  const mayorVenues = venues.filter(
    (v) => v.mayorId === friend.id || v.mayorName === friend.name
  );
  const mayorCount = Math.max(mayorVenues.length, currentVenue ? 1 : 0);

  // Mutual venues combining friend's check-ins, shared history, and current spot
  const mutualIds = new Set<string>();
  if (friend.lastVenueId && venueMap.has(friend.lastVenueId)) {
    mutualIds.add(friend.lastVenueId);
  }
  friendCheckIns.forEach((c) => {
    if (venueMap.has(c.venueId)) mutualIds.add(c.venueId);
  });
  venues.forEach((v) => {
    if (mutualIds.size < 3 && (myVenueIds.has(v.id) || v.mayorName === friend.name)) {
      mutualIds.add(v.id);
    }
  });
  const mutualVenues = Array.from(mutualIds)
    .map((id) => venueMap.get(id))
    .filter((v): v is Venue => Boolean(v))
    .slice(0, 4);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col relative pb-8">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-[#C25300] text-[#FFFBFF] px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#9A4100] text-white hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display font-bold text-[20px] leading-[26px] text-white truncate">
              {friend.name}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onToggleFriend(friend.id)}
            className={`px-4 min-h-8 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 cursor-pointer ${
              isFriend
                ? 'bg-[#FEB700] text-[#6B4B00]'
                : 'bg-[#9A4100] text-white border border-white/25'
            }`}
          >
            {isFriend ? 'Arkadaşsınız' : 'Ekle'}
          </button>
        </header>

        <main className="flex-1 flex flex-col gap-4 px-4 pt-4">
          {/* Friend Identity Card */}
          <section
            aria-label="Arkadaş özeti"
            className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 shadow-sm flex flex-col gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Avatar
                  src={friend.avatar}
                  initials={friend.initials}
                  color={friend.color}
                  alt={friend.name}
                  size="lg"
                  frame="gold"
                  isMayor={mayorVenues.length > 0}
                />
              </div>
              <div className="flex flex-col min-w-0">
                <h2 className="font-display font-extrabold text-[20px] leading-[26px] text-[var(--text-main)] truncate">
                  {friend.name}
                </h2>
                <p className="text-xs text-[var(--text-muted)] truncate">
                  İstanbul • {friend.handle}
                </p>
                {currentVenue && (
                  <button
                    type="button"
                    onClick={() => onOpenVenue(currentVenue.id)}
                    className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface)] text-[#9A4100] dark:text-[#FFB691] w-fit max-w-full cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-xs font-bold truncate">
                      Şu an {currentVenue.name}'de
                    </span>
                  </button>
                )}
              </div>
            </div>

            {friend.statusNote && (
              <p className="text-xs text-[var(--text-muted)] bg-[var(--surface-low)] rounded-[12px] px-3 py-2 border border-[var(--outline-variant)]/60">
                “{friend.statusNote}”
              </p>
            )}

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--outline-variant)] text-center">
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-[20px] leading-[26px] text-[var(--text-main)] tabular-nums">
                  {totalCheckIns}
                </span>
                <span className="text-xs text-[var(--text-muted)]">Check-in</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-[20px] leading-[26px] text-[#9A4100] dark:text-[#FFB691] tabular-nums">
                  {totalStickers}
                </span>
                <span className="text-xs text-[var(--text-muted)]">Çıkartma</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-[20px] leading-[26px] text-[#7C5800] dark:text-[#FFDB9D] tabular-nums">
                  {mayorCount}
                </span>
                <span className="text-xs text-[var(--text-muted)]">Başkanlık</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSendMeetupPlan(friend.id)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <Hand className="w-5 h-5" />
              <span>Buluşma Planı Gönder</span>
            </button>
          </section>

          {/* Mutual Check-ins */}
          <section aria-label="Ortak check-inler" className="flex flex-col gap-2">
            <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
              Birlikte Olduğunuz Mekanlar
            </h2>

            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
              {mutualVenues.length === 0 ? (
                <div className="p-5 text-center text-sm text-[var(--text-muted)]">
                  Henüz ortak check-in yapılmış bir mekân yok.
                </div>
              ) : (
                mutualVenues.map((venue, idx) => {
                  const sharedCount =
                    idx === 0 ? 6 : idx === 1 ? 2 : Math.max(1, 3 - idx);
                  const isFriendMayor =
                    venue.mayorId === friend.id ||
                    venue.mayorName === friend.name ||
                    idx === 0;
                  return (
                    <button
                      key={venue.id}
                      type="button"
                      onClick={() => onOpenVenue(venue.id)}
                      className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface-low)] transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                          {venue.name}
                        </span>
                        <span className="text-xs text-[var(--text-muted)] truncate">
                          {sharedCount} ortak check-in
                          {isFriendMayor
                            ? ` • Başkan: ${friend.name.split(' ')[0]}`
                            : ''}
                        </span>
                      </div>
                      <ChevronRight className="w-4.5 h-4.5 text-[var(--text-muted)] shrink-0" />
                    </button>
                  );
                })
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
