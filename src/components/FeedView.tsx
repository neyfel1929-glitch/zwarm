import { useState } from 'react';
import {
  Bookmark,
  Camera,
  Coffee,
  Compass,
  Crown,
  Flame,
  Hand,
  Heart,
  MapPin,
  Megaphone,
  MessageCircle,
  Navigation,
  Play,
  Send,
  Sparkles,
  Calendar,
} from 'lucide-react';
import {
  CheckIn,
  Friend,
  MiniEvent,
  Sticker,
  UserProfile,
  Venue,
} from '../types/swarm';
import { formatDistance, formatRelativeTime } from '../utils/storage';
import { Avatar } from './Avatar';
import { VenueImage } from './VenueImage';
import { StickerIcon } from './StickerIcon';

interface FeedViewProps {
  profile: UserProfile;
  friends: Friend[];
  venues: Venue[];
  checkIns: CheckIn[];
  stickers: Sticker[];
  miniEvents: MiniEvent[];
  onToggleLike: (checkInId: string) => void;
  onOpenComments: (checkInId: string) => void;
  onOpenVenue: (venueId: string) => void;
  onWaveFriend: (friendId: string) => void;
  onSendCoffee: (checkInId: string) => void;
  onUpdateStatusNote: (note: string) => void;
  onToggleEventJoin: (eventId: string) => void;
  onOpenCheckIn: (venueId?: string) => void;
  onOpenVenueMoment: (venueId: string) => void;
  onOpenMicroMeetups: () => void;
  onOpenCityEvents: () => void;
  onOpenMapTab: () => void;
  onOpenSocialTab: (sub: 'leaderboard' | 'messages' | 'notifications' | 'radar') => void;
  onOpenStreaks: () => void;
  onOpenFriends: () => void;
  onOpenFriendProfile: (friendId: string) => void;
  onOpenReels: () => void;
  onOpenSocialSearch: () => void;
  onOpenCuratedLists: () => void;
  onOpenTasteMatches: () => void;
  onOpenPlans: () => void;
  onOpenCheckInDetail: (checkInId: string) => void;
}

type FeedFilter = 'all' | 'nearby' | 'photo' | 'mayor';

export function FeedView({
  profile,
  friends,
  venues,
  checkIns,
  stickers,
  miniEvents,
  onToggleLike,
  onOpenComments,
  onOpenVenue,
  onWaveFriend,
  onSendCoffee,
  onUpdateStatusNote,
  onToggleEventJoin,
  onOpenCheckIn,
  onOpenVenueMoment,
  onOpenMicroMeetups,
  onOpenCityEvents,
  onOpenMapTab,
  onOpenSocialTab,
  onOpenStreaks,
  onOpenFriends,
  onOpenFriendProfile,
  onOpenReels,
  onOpenSocialSearch,
  onOpenCuratedLists,
  onOpenTasteMatches,
  onOpenPlans,
  onOpenCheckInDetail,
}: FeedViewProps) {
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(profile.statusNote);

  const venueMap = new Map(venues.map((v) => [v.id, v]));
  const stickerMap = new Map(stickers.map((s) => [s.id, s]));
  const nearbyFriendsCount = friends.filter((f) => f.isOnlineNearby).length;

  const filtered = checkIns.filter((ci) => {
    const venue = venueMap.get(ci.venueId);
    if (filter === 'nearby') return venue ? venue.distanceMeters <= 1000 : false;
    if (filter === 'photo') return Boolean(ci.photo);
    if (filter === 'mayor') return Boolean(ci.isMayorCheckIn);
    return true;
  });

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = noteDraft.trim();
    if (!cleaned) return;
    onUpdateStatusNote(cleaned);
    setEditingNote(false);
  };

  return (
    <div className="space-y-4">
      {/* Mini Map Strip (Classic Swarm Nearby Friends) */}
      <section
        aria-label="Yakındaki arkadaşlar haritası"
        className="relative w-full h-36 rounded-[16px] overflow-hidden border border-[var(--outline-variant)] bg-[#EFE6DC] dark:bg-[#291D17]"
      >
        <svg
          viewBox="0 0 800 240"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <rect width="800" height="240" className="fill-[#F3E9DF] dark:fill-[#2B1F19]" />
          <g className="stroke-[#E3D3C5] dark:stroke-[#3F2E25]" strokeWidth="2">
            <line x1="0" y1="68" x2="800" y2="54" />
            <line x1="0" y1="150" x2="800" y2="170" />
            <line x1="160" y1="0" x2="140" y2="240" />
            <line x1="610" y1="0" x2="640" y2="240" />
          </g>
          <path
            d="M360,-10 C340,65 320,125 365,250 L465,250 C425,130 440,60 455,-10 Z"
            className="fill-[#BFE0F5] dark:fill-[#1A3548]"
          />
          <circle cx="670" cy="180" r="46" className="fill-[#DCE9D5] dark:fill-[#263424]" />
        </svg>

        {/* Map Friend Pins */}
        {friends[0] && (
          <button
            type="button"
            onClick={() => onOpenVenue(friends[0].lastVenueId)}
            aria-label={`${friends[0].name} konumunu aç`}
            className="absolute top-5 left-12 cursor-pointer transition-transform hover:scale-105"
          >
            <Avatar initials={friends[0].initials} color={friends[0].color} alt={friends[0].name} size="md" />
          </button>
        )}
        {friends[1] && (
          <button
            type="button"
            onClick={() => onOpenVenue(friends[1].lastVenueId)}
            aria-label={`${friends[1].name} konumunu aç`}
            className="absolute top-7 right-16 cursor-pointer transition-transform hover:scale-105"
          >
            <Avatar initials={friends[1].initials} color={friends[1].color} alt={friends[1].name} size="md" />
          </button>
        )}
        {friends[2] && (
          <button
            type="button"
            onClick={() => onOpenVenue(friends[2].lastVenueId)}
            aria-label={`${friends[2].name} konumunu aç`}
            className="absolute bottom-11 left-1/2 -translate-x-1/2 cursor-pointer transition-transform hover:scale-105"
          >
            <Avatar initials={friends[2].initials} color={friends[2].color} alt={friends[2].name} size="sm" />
          </button>
        )}

        {/* Scrimmed Nearby Summary & Plans Links */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenMapTab}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#3B2D27] text-[#FFEDE6] text-xs font-bold shadow-sm hover:opacity-95 cursor-pointer"
          >
            <Navigation className="w-3.5 h-3.5 text-[#FFB800]" />
            <span className="font-mono-num">Yakınında {nearbyFriendsCount} arkadaş · Harita</span>
          </button>

          <button
            type="button"
            onClick={onOpenPlans}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FEB700] text-[#6B4B00] text-xs font-bold shadow-sm hover:opacity-95 cursor-pointer"
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>Planlar</span>
          </button>
        </div>
      </section>

      {/* Quick-Access Stories, Notes & Social Discovery Strip */}
      <section aria-label="Hızlı keşif ve durum notları" className="flex items-center justify-between gap-3 overflow-x-auto no-scrollbar py-0.5 px-1">
        <button
          type="button"
          onClick={onOpenStreaks}
          className="flex flex-col items-center gap-1.5 w-16 shrink-0 cursor-pointer group"
        >
          <div className="relative w-14 h-14 rounded-full p-0.5 bg-[#FEB700] border-2 border-[#FFB800]">
            <img
              src={profile.avatar}
              alt="Serin"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover"
            />
            <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#9A4100] text-white font-mono-num text-[10px] leading-none shadow-sm">
              {profile.streakWeeks}h
            </span>
          </div>
          <span className="text-xs font-bold text-[var(--text-main)] leading-tight">Seriler</span>
        </button>

        <button
          type="button"
          onClick={onOpenReels}
          className="flex flex-col items-center gap-1.5 w-16 shrink-0 cursor-pointer group"
        >
          <div className="relative w-14 h-14 rounded-full p-0.5 bg-[var(--surface)] border-2 border-[#C25300]">
            <img
              src={venues[0]?.image ?? profile.avatar}
              alt="Mekân klipleri"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover"
            />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#C25300] text-white flex items-center justify-center shadow-sm">
              <Play className="w-3 h-3 fill-current" />
            </span>
          </div>
          <span className="text-xs font-bold text-[var(--text-main)] leading-tight">Klipler</span>
        </button>

        <button
          type="button"
          onClick={onOpenSocialSearch}
          className="flex flex-col items-center gap-1.5 w-16 shrink-0 cursor-pointer"
        >
          <div className="w-14 h-14 rounded-full bg-[#FEB700] text-[#6B4B00] border border-[var(--outline-variant)] flex items-center justify-center shadow-sm">
            <Compass className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-[var(--text-main)] leading-tight whitespace-nowrap">Sosyal Ara</span>
        </button>

        <button
          type="button"
          onClick={onOpenCuratedLists}
          className="flex flex-col items-center gap-1.5 w-16 shrink-0 cursor-pointer"
        >
          <div className="w-14 h-14 rounded-full bg-[#C25300] text-white border border-[var(--outline-variant)] flex items-center justify-center shadow-sm">
            <Bookmark className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-[var(--text-main)] leading-tight">Listeler</span>
        </button>

        <button
          type="button"
          onClick={onOpenTasteMatches}
          className="flex flex-col items-center gap-1.5 w-16 shrink-0 cursor-pointer"
        >
          <div className="w-14 h-14 rounded-full bg-[var(--surface-lowest)] text-[var(--primary)] border border-[var(--outline-variant)] flex items-center justify-center shadow-sm">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-[var(--text-main)] leading-tight whitespace-nowrap">Zevk İkizi</span>
        </button>
      </section>

      {/* Status Notes Strip (arkadaslik serileri ve durum notu) */}
      <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-display font-bold text-[15px] text-[var(--text-main)]">
            Bugün kim nerede
          </h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenStreaks}
              className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Seriler →
            </button>
            <button
              type="button"
              onClick={() => {
                setNoteDraft(profile.statusNote);
                setEditingNote((v) => !v);
              }}
              className="text-xs font-bold text-[var(--primary)] hover:underline whitespace-nowrap shrink-0 min-h-[32px] px-1 cursor-pointer"
            >
              {editingNote ? 'Vazgeç' : 'Notunu güncelle'}
            </button>
          </div>
        </div>

        {editingNote && (
          <form onSubmit={handleSaveNote} className="flex items-center gap-2 mb-3">
            <input
              type="text"
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              maxLength={90}
              placeholder="Bugün planın ne?"
              className="flex-1 min-w-0 h-11 px-3 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] placeholder:text-[var(--outline)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
            />
            <button
              type="submit"
              className="h-11 px-4 rounded-[12px] bg-[#C25300] hover:bg-[#9A4100] text-white text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Paylaş
            </button>
          </form>
        )}

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          <div className="w-24 shrink-0 flex flex-col items-center text-center gap-1.5">
            <Avatar
              src={profile.avatar}
              initials={profile.initials}
              alt={profile.name}
              size="lg"
              frame={profile.activeFrame}
            />
            <span className="text-xs font-bold text-[var(--text-main)] truncate w-full">
              Sen
            </span>
            <span className="text-[11px] text-[var(--text-muted)] line-clamp-2 leading-tight">
              {profile.statusNote}
            </span>
          </div>

          {friends.map((friend) => {
            const lastVenue = venueMap.get(friend.lastVenueId);
            return (
              <div
                key={friend.id}
                className="w-24 shrink-0 flex flex-col items-center text-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => lastVenue && onOpenVenue(lastVenue.id)}
                  className="cursor-pointer transition-transform active:scale-95"
                  aria-label={`${friend.name} son durağını aç`}
                >
                  <Avatar
                    src={friend.avatar}
                    initials={friend.initials}
                    color={friend.color}
                    alt={friend.name}
                    size="lg"
                  />
                </button>
                <span className="text-xs font-bold text-[var(--text-main)] truncate w-full">
                  {friend.name.split(' ')[0]}
                </span>
                <span className="text-[11px] text-[var(--text-muted)] line-clamp-1 leading-tight">
                  {lastVenue ? lastVenue.district : 'Yakında'} ·{' '}
                  <span className="font-mono-num">{friend.streakWeeks}h</span>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Anlık Mekân Karesi Banner */}
      {venues[0] && (
        <section className="bg-[#C25300] text-white rounded-[16px] p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-11 h-11 rounded-full bg-[#FEB700] text-[#6B4B00] flex items-center justify-center shrink-0">
              <Camera className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display font-extrabold text-sm text-white truncate">
                Anlık Mekân Karesi Başladı
              </h3>
              <p className="text-xs text-white/90 truncate mt-0.5">
                {venues[0].name} · Filtresiz kare paylaş, +30 altın kazan
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenVenueMoment(venues[0].id)}
            className="min-h-[40px] px-4 rounded-full bg-[#FEB700] hover:bg-[#FFB800] text-[#6B4B00] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kare Çek
          </button>
        </section>
      )}

      {/* Mini Events Strip + Mikro Buluşmalar link */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-1">
          <h2 className="font-display font-bold text-sm text-[var(--text-main)]">
            Mini Etkinlikler
          </h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCityEvents}
              className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline cursor-pointer"
            >
              Bu Akşam →
            </button>
            <button
              type="button"
              onClick={onOpenMicroMeetups}
              className="text-xs font-bold text-[var(--primary)] hover:underline cursor-pointer"
            >
              Mikro Buluşmalar →
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {miniEvents.map((ev) => {
          const v = venueMap.get(ev.venueId);
          return (
            <div
              key={ev.id}
              className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                  <span className="truncate">{ev.timeLabel}</span>
                </div>
                <h3 className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                  {ev.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                  {v?.name} · <span className="font-mono-num">{ev.attendeeCount}</span> kişi
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleEventJoin(ev.id)}
                className={`min-h-[40px] px-3.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  ev.joined
                    ? 'bg-[var(--surface)] text-[var(--text-main)] hover:bg-[var(--surface-high)]'
                    : 'bg-[#C25300] text-white hover:bg-[#9A4100]'
                }`}
              >
                {ev.joined ? 'Katıldın' : 'Katıl'}
              </button>
            </div>
          );
        })}
        </div>
      </section>

      {/* Filter Segmented Controls */}
      <div className="flex items-center gap-1 p-1 bg-[var(--surface-low)] border border-[var(--outline-variant)] rounded-[14px] overflow-x-auto no-scrollbar">
        {(
          [
            { id: 'all', label: 'Tümü' },
            { id: 'nearby', label: 'Yakınımda' },
            { id: 'photo', label: 'Fotoğraflılar' },
            { id: 'mayor', label: 'Başkanlar' },
          ] as { id: FeedFilter; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`flex-1 min-h-[38px] px-3 rounded-[10px] text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-[var(--surface-lowest)] text-[var(--primary)] shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Feed Cards */}
      {filtered.length === 0 ? (
        <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-8 text-center">
          <p className="font-display font-bold text-base text-[var(--text-main)] mb-1">
            Bu filtrede henüz check-in yok
          </p>
          <p className="text-sm text-[var(--text-muted)] mb-4">
            İlk durağı sen paylaşarak akışı canlandırabilirsin.
          </p>
          <button
            type="button"
            onClick={() => onOpenCheckIn()}
            className="min-h-[44px] px-5 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            Check-in Yap
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((ci) => {
            const venue = venueMap.get(ci.venueId);
            const sticker = ci.stickerId ? stickerMap.get(ci.stickerId) : undefined;
            const friendObj = friends.find((f) => f.id === ci.userId);

            return (
              <article
                key={ci.id}
                className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 animate-surface-enter"
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {ci.userId !== 'me' && friendObj ? (
                      <button
                        type="button"
                        onClick={() => onOpenFriendProfile(friendObj.id)}
                        aria-label={`${ci.authorName} profilini aç`}
                        className="shrink-0 cursor-pointer transition-transform active:scale-95"
                      >
                        <Avatar
                          src={ci.authorAvatar}
                          initials={ci.authorInitials}
                          color={ci.authorColor}
                          alt={ci.authorName}
                          isMayor={Boolean(ci.isMayorCheckIn)}
                        />
                      </button>
                    ) : (
                      <Avatar
                        src={ci.userId === 'me' ? profile.avatar : ci.authorAvatar}
                        initials={ci.authorInitials}
                        color={ci.authorColor}
                        alt={ci.authorName}
                        frame={ci.userId === 'me' ? profile.activeFrame : 'none'}
                        isMayor={Boolean(ci.isMayorCheckIn)}
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {ci.userId !== 'me' && friendObj ? (
                          <button
                            type="button"
                            onClick={() => onOpenFriendProfile(friendObj.id)}
                            className="font-display font-bold text-[15px] text-[var(--text-main)] hover:text-[#C25300] dark:hover:text-[#FFB691] hover:underline truncate cursor-pointer text-left"
                          >
                            {ci.authorName}
                          </button>
                        ) : (
                          <span className="font-display font-bold text-[15px] text-[var(--text-main)] truncate">
                            {ci.authorName}
                          </span>
                        )}
                        {ci.withFriends && ci.withFriends.length > 0 && (
                          <span className="text-xs text-[var(--text-muted)]">
                            + {ci.withFriends.join(', ')}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => venue && onOpenVenue(venue.id)}
                        className="flex items-center gap-1 text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline text-left mt-0.5 cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{venue?.name ?? 'Bilinmeyen Mekân'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs text-[var(--text-muted)] whitespace-nowrap">
                      {formatRelativeTime(ci.createdAt)}
                    </div>
                    <div className="font-mono-num text-xs font-semibold text-[#7C5800] dark:text-[#FFDB9D] mt-0.5">
                      +{ci.coinsEarned} altın
                    </div>
                  </div>
                </div>

                {/* Unboxed metadata line */}
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mt-3 flex-wrap">
                  <span>{venue?.district}</span>
                  <span aria-hidden="true">·</span>
                  <span>{venue?.category}</span>
                  {venue && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{formatDistance(venue.distanceMeters)}</span>
                    </>
                  )}
                  {ci.isMayorCheckIn && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#7C5800] dark:text-[#FFDB9D]">
                        <Crown className="w-3 h-3" />
                        Mekân Başkanı
                      </span>
                    </>
                  )}
                </div>

                {/* Note */}
                {ci.note && (
                  <p className="text-[15px] leading-relaxed text-[var(--text-main)] mt-2.5">
                    {ci.note}
                  </p>
                )}

                {/* Photo & sticker */}
                {ci.photo && (
                  <button
                    type="button"
                    onClick={() => venue && onOpenVenue(venue.id)}
                    className="relative block w-full mt-3 text-left cursor-pointer group overflow-hidden rounded-[12px]"
                  >
                    <VenueImage
                      src={ci.photo}
                      alt={venue?.name ?? 'Mekân fotoğrafı'}
                      category={venue?.category ?? 'Kafe'}
                      className="w-full h-52 sm:h-60 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    {sticker && (
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-bold">
                        <StickerIcon icon={sticker.icon} className="w-3.5 h-3.5 text-[#FFB800]" />
                        <span>{sticker.name}</span>
                      </div>
                    )}
                  </button>
                )}

                {!ci.photo && sticker && (
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#9A4100] dark:text-[#FFB691]">
                    <StickerIcon icon={sticker.icon} className="w-4 h-4" />
                    <span>{sticker.name}</span>
                  </div>
                )}

                {/* Action bar */}
                <div className="flex items-center justify-between gap-2 mt-3.5 pt-3 border-t border-[var(--outline-variant)]">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleLike(ci.id)}
                      className={`min-h-[40px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        ci.likedByMe
                          ? 'bg-[#FFEAE1] dark:bg-[#40322B] text-[#C25300] dark:text-[#FFB691]'
                          : 'text-[var(--text-muted)] hover:bg-[var(--surface-low)]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${ci.likedByMe ? 'fill-current' : ''}`}
                      />
                      <span className="font-mono-num">{ci.likeCount}</span>
                      <span className="hidden sm:inline">Beğen</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenCheckInDetail(ci.id)}
                      className="min-h-[40px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:bg-[var(--surface-low)] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="font-mono-num">{ci.comments.length}</span>
                      <span className="hidden sm:inline">Yorum</span>
                    </button>
                  </div>

                  {ci.userId !== 'me' && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSendCoffee(ci.id)}
                        disabled={ci.coffeeSent}
                        className={`min-h-[40px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer disabled:cursor-default ${
                          ci.coffeeSent
                            ? 'text-[#7C5800] dark:text-[#FFDB9D] bg-[var(--surface-low)]'
                            : 'text-[var(--text-muted)] hover:bg-[var(--surface-low)] hover:text-[#9A4100]'
                        }`}
                        title="Kahve ısmarla (15 altın)"
                      >
                        <Coffee className="w-4 h-4" />
                        <span className="hidden sm:inline">
                          {ci.coffeeSent ? 'İkram edildi' : 'Kahve'}
                        </span>
                      </button>

                      {friendObj && (
                        <button
                          type="button"
                          onClick={() => onWaveFriend(friendObj.id)}
                          className="min-h-[40px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:bg-[var(--surface-low)] hover:text-[#C25300] transition-colors cursor-pointer"
                        >
                          <Hand className="w-4 h-4" />
                          <span>{friendObj.wavedToday ? 'Selamlandı' : 'El Salla'}</span>
                        </button>
                      )}
                    </div>
                  )}

                  {ci.userId === 'me' && (
                    <div className="inline-flex items-center gap-1 text-xs text-[#9A4100] dark:text-[#FFB691] font-bold">
                      <Flame className="w-4 h-4" />
                      <span className="font-mono-num">{profile.streakWeeks} hafta seri</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
