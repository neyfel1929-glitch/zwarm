import { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Flame,
  Search,
  Sparkles,
} from 'lucide-react';
import { Friend, Venue } from '../types/swarm';
import { formatRelativeTime } from '../utils/storage';
import { Avatar } from './Avatar';

interface FriendsDiscoverScreenProps {
  friends: Friend[];
  venues: Venue[];
  requestedIds: string[];
  onBack: () => void;
  onToggleAddFriend: (suggestedId: string, name: string) => void;
  onOpenStreaks: () => void;
  onOpenTasteRadar: () => void;
  onOpenFriendProfile: (friendId: string) => void;
}

const SUGGESTED_FRIENDS = [
  { id: 'sg1', initials: 'AY', name: 'Arda Yıldız', mutual: '4 ortak arkadaş' },
  { id: 'sg2', initials: 'ZK', name: 'Zeynep Kurt', mutual: '2 ortak arkadaş' },
  { id: 'sg3', initials: 'BC', name: 'Burak Can', mutual: '3 ortak arkadaş' },
];

export function FriendsDiscoverScreen({
  friends,
  venues,
  requestedIds,
  onBack,
  onToggleAddFriend,
  onOpenStreaks,
  onOpenTasteRadar,
  onOpenFriendProfile,
}: FriendsDiscoverScreenProps) {
  const [query, setQuery] = useState('');
  const venueMap = new Map(venues.map((v) => [v.id, v]));

  const q = query.trim().toLowerCase();
  const filteredFriends = friends.filter(
    (f) =>
      !q ||
      f.name.toLowerCase().includes(q) ||
      f.handle.toLowerCase().includes(q)
  );

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col relative pb-8">
        {/* Contextual Header + Friend Search */}
        <header className="sticky top-0 z-30 bg-[#C25300] text-[#FFFBFF] px-4 py-3 shadow-sm flex flex-col gap-3 pt-safe">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                aria-label="Geri dön"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#9A4100] text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="font-display font-bold text-[20px] leading-[26px] text-white">
                Arkadaşlar
              </h1>
            </div>
            <span className="font-mono-num text-xs font-semibold text-white/95">
              {friends.length} arkadaş
            </span>
          </div>

          <div className="relative flex items-center">
            <Search className="w-4.5 h-4.5 text-[var(--outline)] absolute left-3.5 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="İsim veya kullanıcı adı ara..."
              className="w-full h-11 rounded-full bg-[var(--surface-lowest)] text-[var(--text-main)] placeholder:text-[var(--outline)] pl-10 pr-4 text-sm border border-[var(--outline-variant)] focus:outline-none focus:ring-2 focus:ring-[#FEB700]"
            />
          </div>
        </header>

        <main className="flex-1 flex flex-col gap-5 px-4 pt-4">
          {/* Active Friends List */}
          <section aria-label="Arkadaş listen" className="flex flex-col gap-2.5">
            <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
              Şu An Aktif
            </h2>

            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
              {filteredFriends.length === 0 ? (
                <div className="p-6 text-center text-sm text-[var(--text-muted)]">
                  Aramana uygun arkadaş bulunamadı.
                </div>
              ) : (
                filteredFriends.map((fr) => {
                  const lastVenue = venueMap.get(fr.lastVenueId);
                  return (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => onOpenFriendProfile(fr.id)}
                      className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface-low)] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar
                          src={fr.avatar}
                          initials={fr.initials}
                          color={fr.color}
                          alt={fr.name}
                          size="md"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                            {fr.name}
                          </span>
                          <span className="text-xs text-[#00609B] dark:text-[#9BCBFF] truncate">
                            {lastVenue?.name ?? 'Yakında'} · {formatRelativeTime(fr.lastSeenAt)}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono-num text-xs font-semibold text-[#7C5800] dark:text-[#FFDB9D] shrink-0">
                        {fr.distanceLabel}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </section>

          {/* Discovery Banners */}
          <section aria-label="Sosyal keşif kısayolları" className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onOpenTasteRadar}
              className="w-full rounded-[16px] bg-[var(--surface-low)] border border-[var(--outline-variant)] p-4 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface)] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#FEB700] text-[#6B4B00] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-display font-bold text-sm text-[var(--text-main)]">
                    Ortak Zevk Eşleşmeleri
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Aynı mekânlara giden 3 yeni kişi keşfet
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[var(--primary)] shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenStreaks}
              className="w-full rounded-[16px] bg-[var(--surface-low)] border border-[var(--outline-variant)] p-4 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface)] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#C25300] text-white flex items-center justify-center shrink-0">
                  <Flame className="w-5 h-5 fill-current" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-display font-bold text-sm text-[var(--text-main)]">
                    Seriler & 24s Durum Notu
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    3 aktif check-in serisi · Anlık not bırak
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[var(--primary)] shrink-0" />
            </button>
          </section>

          {/* Suggested Friends */}
          <section aria-label="Önerilen arkadaşlar" className="flex flex-col gap-2.5">
            <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
              Tanıyor Olabileceğin Kişiler
            </h2>

            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
              {SUGGESTED_FRIENDS.map((person) => {
                const requested = requestedIds.includes(person.id);
                return (
                  <div
                    key={person.id}
                    className="p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[var(--surface-high)] text-[var(--text-main)] flex items-center justify-center font-display font-bold text-sm shrink-0">
                        {person.initials}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                          {person.name}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          {person.mutual}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleAddFriend(person.id, person.name)}
                      className={`px-4 min-h-9 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        requested
                          ? 'bg-[var(--surface)] text-[var(--text-muted)]'
                          : 'bg-[#9A4100] hover:bg-[#C25300] text-white'
                      }`}
                    >
                      {requested ? 'İstek Gönderildi' : 'Ekle'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
