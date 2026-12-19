import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Bookmark,
  CheckCircle2,
  Coins,
  Copy,
  Crown,
  Flame,
  Heart,
  MapPin,
  MessageCircle,
  Search,
  Send,
  Share2,
  ShoppingBag,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  CheckIn,
  CuratedList,
  Quest,
  ShopItem,
  Sticker,
  UserProfile,
  Venue,
} from '../types/swarm';
import { Avatar } from './Avatar';
import { StickerIcon } from './StickerIcon';
import { VenueImage } from './VenueImage';

/* ============================================================================
 * 3_3218c848.html — Başkanlıklar ve Yarış
 * ============================================================================ */
export function MayorshipsScreen({
  venues,
  onBack,
  onOpenCheckIn,
  onOpenVenue,
}: {
  venues: Venue[];
  onBack: () => void;
  onOpenCheckIn: (venueId: string) => void;
  onOpenVenue: (venueId: string) => void;
}) {
  const mine = venues.filter((v) => v.mayorId === 'me');
  const races = venues.filter((v) => v.mayorId !== 'me' && v.myVisits > 0);
  const lost = venues.filter((v) => v.mayorId !== 'me' && v.myVisits === 0).slice(0, 2);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display font-bold text-lg leading-tight">Başkanlıklar & Yarış</h1>
            <p className="text-[11px] text-[#FEB700] font-bold">{mine.length} aktif tacın var</p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-5">
          {/* Active Mayorships */}
          <section className="space-y-2.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              AKTİF BAŞKANLIKLAR ({mine.length})
            </h2>
            {mine.length === 0 ? (
              <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 text-xs text-[var(--text-muted)]">
                Henüz başkanlığın yok. Favori mekânında düzenli check-in yaparak tacını al!
              </div>
            ) : (
              mine.map((v) => (
                <div
                  key={v.id}
                  className="rounded-[18px] bg-[var(--surface-lowest)] border-2 border-[#FEB700] p-4 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenVenue(v.id)}
                    className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
                  >
                    <Crown className="w-7 h-7 text-[#FEB700] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-display font-extrabold text-sm truncate">{v.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {v.district} • {v.myVisits} ziyaretinle lidersin
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCheckIn(v.id)}
                    className="px-3 min-h-8 rounded-full bg-[#FEB700] text-[#5B4000] text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Koru
                  </button>
                </div>
              ))
            )}
          </section>

          {/* Close Races */}
          <section className="space-y-2.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              YAKIN YARIŞLAR ({races.length})
            </h2>
            {races.map((v) => {
              const gap = Math.max(1, v.mayorVisits - v.myVisits + 1);
              const pct = Math.min(95, Math.round((v.myVisits / Math.max(1, v.mayorVisits)) * 100));
              return (
                <div
                  key={v.id}
                  className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenVenue(v.id)}
                      className="font-display font-bold text-sm truncate hover:underline cursor-pointer"
                    >
                      {v.name}
                    </button>
                    <span className="text-[11px] font-bold text-[#C25300] dark:text-[#FFB691] shrink-0">
                      {gap} giriş kaldı
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
                    <div style={{ width: `${pct}%` }} className="h-full rounded-full bg-[#C25300]" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span>Sen: {v.myVisits} • Başkan: {v.mayorName} ({v.mayorVisits})</span>
                    <button
                      type="button"
                      onClick={() => onOpenCheckIn(v.id)}
                      className="font-bold text-[#00609B] dark:text-[#9BCBFF] cursor-pointer"
                    >
                      Check-in Yap
                    </button>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Recently Lost */}
          {lost.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
                GERİ ALINABİLİR TAÇLAR
              </h2>
              {lost.map((v) => (
                <div
                  key={v.id}
                  className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm truncate">{v.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Şu anki Başkan: {v.mayorName}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCheckIn(v.id)}
                    className="px-3 min-h-8 rounded-full bg-[#C25300] text-white text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Geri Al
                  </button>
                </div>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 8_3de921f9.html — Check-in Geçmişi
 * ============================================================================ */
export function CheckInHistoryScreen({
  checkIns,
  venues,
  onBack,
  onOpenCheckInDetail,
}: {
  checkIns: CheckIn[];
  venues: Venue[];
  onBack: () => void;
  onOpenCheckInDetail: (checkInId: string) => void;
}) {
  const [query, setQuery] = useState('');
  const filtered = checkIns.filter((ci) => {
    const v = venues.find((item) => item.id === ci.venueId);
    return `${v?.name ?? ''} ${v?.district ?? ''} ${ci.note}`
      .toLowerCase()
      .includes(query.toLowerCase());
  });

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-lg">Check-in Geçmişi</h1>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mekân, semt veya not ara..."
              className="w-full h-11 pl-10 pr-4 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)]"
            />
          </div>

          {/* 1 Year Ago Banner */}
          <section className="rounded-[18px] bg-gradient-to-r from-[#251913] to-[#6E2D00] text-white p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold text-[#FEB700]">1 YIL ÖNCE BUGÜN</div>
              <div className="font-display font-extrabold text-sm mt-0.5">
                {venues[0]?.name ?? 'Moda Sahil'} keşfin!
              </div>
              <div className="text-xs text-white/80">
                3 arkadaşınla güneşli bir öğleden sonra kahvesi
              </div>
            </div>
            <Sparkles className="w-6 h-6 text-[#FEB700] shrink-0" />
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              BU AY ({filtered.length})
            </h2>
            {filtered.map((ci) => {
              const v = venues.find((item) => item.id === ci.venueId);
              return (
                <button
                  key={ci.id}
                  type="button"
                  onClick={() => onOpenCheckInDetail(ci.id)}
                  className="w-full text-left rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3.5 flex items-center gap-3 hover:bg-[var(--surface-low)] cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                    <VenueImage
                      src={ci.photo ?? v?.image}
                      category={v?.category ?? 'Kafe'}
                      alt={v?.name ?? 'Mekân'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-bold text-sm truncate">
                      {v?.name ?? 'Mekân'}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] truncate">
                      {ci.note || `${v?.district ?? 'İstanbul'} check-in`}
                    </div>
                  </div>
                  <span className="font-mono-num text-[11px] font-bold text-[#9A4100] dark:text-[#FFDB9D] shrink-0">
                    +{ci.coinsEarned}
                  </span>
                </button>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 10_6acfcf01.html — Şehir Keşif Pasaportu
 * ============================================================================ */
export function CityPassportScreen({
  city,
  onBack,
  onNotify,
}: {
  city: string;
  onBack: () => void;
  onNotify: (msg: string) => void;
}) {
  const districts = [
    { name: 'Moda', visits: 18, unlocked: true, badge: 'Kahve Ustası' },
    { name: 'Karaköy', visits: 9, unlocked: true, badge: 'Gün Batımı Avcısı' },
    { name: 'Cihangir', visits: 6, unlocked: true, badge: 'Plak & Sanat' },
    { name: 'Beşiktaş', visits: 4, unlocked: true, badge: 'Sabah Fırını' },
    { name: 'Bebek', visits: 0, unlocked: false, badge: 'Boğaz Rotası' },
    { name: 'Kuzguncuk', visits: 0, unlocked: false, badge: 'Tarihi Sokak' },
  ];

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#00609B] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-lg">Şehir Keşif Pasaportu</h1>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <section className="rounded-[20px] bg-gradient-to-br from-[#00609B] to-[#003F68] text-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display font-extrabold text-xl">{city}</span>
              <span className="font-mono-num text-sm font-extrabold text-[#FEB700]">%34</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-[34%] rounded-full bg-[#FEB700]" />
            </div>
            <p className="text-xs text-white/85">
              6 semt damgasından 4’ünü topladın. Yeni damga için Bebek veya Kuzguncuk’ta check-in yap!
            </p>
          </section>

          <div className="grid grid-cols-2 gap-3">
            {districts.map((d) => (
              <button
                key={d.name}
                type="button"
                onClick={() =>
                  onNotify(
                    d.unlocked
                      ? `${d.name}: ${d.visits} ziyaret ile damga açıldı!`
                      : `${d.name} damgasını açmak için burada 1 check-in yap.`
                  )
                }
                className={`rounded-[18px] p-4 border text-left space-y-2 cursor-pointer ${
                  d.unlocked
                    ? 'bg-[var(--surface-lowest)] border-[#FEB700]'
                    : 'bg-[var(--surface-low)] border-[var(--outline-variant)] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <MapPin
                    className={`w-5 h-5 ${d.unlocked ? 'text-[#C25300]' : 'text-[var(--outline)]'}`}
                  />
                  {d.unlocked && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEB700]/25 text-[#5B4000] dark:text-[#FFDB9D]">
                      {d.visits} giriş
                    </span>
                  )}
                </div>
                <div className="font-display font-extrabold text-base">{d.name}</div>
                <div className="text-[11px] text-[var(--text-muted)]">{d.badge}</div>
              </button>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 16_36865dba.html — Haftalık Şehir Özeti (Wrapped)
 * ============================================================================ */
export function CityWrappedScreen({
  profile,
  onBack,
  onClaimShareBonus,
}: {
  profile: UserProfile;
  onBack: () => void;
  onClaimShareBonus: () => void;
}) {
  const [theme, setTheme] = useState<'orange' | 'gold' | 'navy'>('orange');
  const [shared, setShared] = useState(false);

  const bgClass =
    theme === 'gold'
      ? 'from-[#FEB700] to-[#C25300] text-[#251913]'
      : theme === 'navy'
      ? 'from-[#00609B] to-[#1C110B] text-white'
      : 'from-[#C25300] to-[#5B270A] text-white';

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#251913] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-lg">Haftalık Şehir Özeti</h1>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Theme Switcher */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'orange', label: 'Swarm Turuncu' },
                { id: 'gold', label: 'Altın' },
                { id: 'navy', label: 'Gece Mavisi' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`min-h-9 rounded-full text-xs font-bold cursor-pointer ${
                  theme === t.id
                    ? 'bg-[#C25300] text-white'
                    : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Shareable Story Card */}
          <section
            className={`rounded-[26px] bg-gradient-to-br ${bgClass} p-7 space-y-6 shadow-xl`}
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-90">
              <span>SWARM HAFTALIK ÖZET</span>
              <span>{profile.handle}</span>
            </div>

            <div className="space-y-1">
              <h2 className="font-display font-extrabold text-3xl leading-tight">
                Bu hafta şehrin nabzını tuttun!
              </h2>
              <p className="text-sm opacity-85">{profile.city} • 7 Günlük Keşif Raporun</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-black/15 p-3">
                <div className="font-mono-num text-2xl font-extrabold">19</div>
                <div className="text-[11px] opacity-85">Check-in</div>
              </div>
              <div className="rounded-2xl bg-black/15 p-3">
                <div className="font-mono-num text-2xl font-extrabold">14,2</div>
                <div className="text-[11px] opacity-85">km rota</div>
              </div>
              <div className="rounded-2xl bg-black/15 p-3">
                <div className="font-mono-num text-2xl font-extrabold">4</div>
                <div className="text-[11px] opacity-85">Yeni tanışma</div>
              </div>
            </div>

            <div className="text-xs font-bold opacity-90">
              En çok uğradığın durak: Moda Kavurma & Kahve
            </div>
          </section>

          <button
            type="button"
            onClick={() => {
              if (!shared) {
                setShared(true);
                onClaimShareBonus();
              }
            }}
            className="w-full min-h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Share2 className="w-4.5 h-4.5" />
            {shared ? 'Hikâye Olarak Paylaşıldı ✓' : 'Hikâye Olarak Paylaş (+25 Altın)'}
          </button>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 17_4b646ca2.html — Haftalık Görevler ve Ödüller
 * ============================================================================ */
export function WeeklyQuestsScreen({
  quests,
  coins,
  streakWeeks,
  onBack,
  onClaimQuest,
}: {
  quests: Quest[];
  coins: number;
  streakWeeks: number;
  onBack: () => void;
  onClaimQuest: (questId: string) => void;
}) {
  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display font-bold text-lg">Haftalık Görevler</h1>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 font-mono-num text-xs font-bold">
            <Coins className="w-3.5 h-3.5 text-[#FEB700]" />
            {coins}
          </span>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <section className="rounded-[20px] bg-gradient-to-r from-[#C25300] to-[#9A4100] text-white p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-display font-extrabold text-base flex items-center gap-1.5">
                <Flame className="w-5 h-5 text-[#FEB700]" />
                {streakWeeks} Haftalık Seri Bonusu
              </span>
              <span className="font-mono-num text-xs font-bold text-[#FEB700]">5/7 gün</span>
            </div>
            <div className="h-2 rounded-full bg-white/25 overflow-hidden">
              <div className="h-full w-[71%] rounded-full bg-[#FEB700]" />
            </div>
            <p className="text-xs text-white/85">
              2 gün daha check-in yaparsan +100 Altın seri ödülünü kaparsın.
            </p>
          </section>

          <div className="space-y-3">
            {quests.map((q) => {
              const done = q.progress >= q.target;
              const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
              return (
                <article
                  key={q.id}
                  className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display font-extrabold text-sm">{q.title}</div>
                      <div className="text-xs text-[var(--text-muted)]">{q.detail}</div>
                    </div>
                    <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-full bg-[#FEB700]/25 text-[#5B4000] dark:text-[#FFDB9D] shrink-0">
                      +{q.rewardCoins}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
                    <div style={{ width: `${pct}%` }} className="h-full rounded-full bg-[#FF9F1C]" />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-num text-[var(--text-muted)]">
                      {Math.min(q.progress, q.target)}/{q.target}
                    </span>
                    <button
                      type="button"
                      disabled={!done || q.claimed}
                      onClick={() => onClaimQuest(q.id)}
                      className={`px-4 min-h-8 rounded-full text-xs font-bold cursor-pointer ${
                        q.claimed
                          ? 'bg-[var(--surface-low)] text-[var(--text-muted)]'
                          : done
                          ? 'bg-[#C25300] text-white'
                          : 'bg-[var(--surface-low)] text-[var(--text-muted)] opacity-60'
                      }`}
                    >
                      {q.claimed ? 'Alındı ✓' : done ? 'Ödülü Al' : 'Devam Ediyor'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 19_a5c71ffc.html — İstatistikler ve Kategoriler
 * ============================================================================ */
export function StatsScreen({
  profile,
  venues,
  onBack,
  onOpenVenue,
}: {
  profile: UserProfile;
  venues: Venue[];
  onBack: () => void;
  onOpenVenue: (venueId: string) => void;
}) {
  const categories = ['Kafe', 'Restoran', 'Bar', 'Park', 'Fırın', 'Kültür'] as const;
  const counts = categories.map((cat) => ({
    cat,
    total: venues.filter((v) => v.category === cat).reduce((s, v) => s + Math.max(1, v.myVisits), 0),
  }));
  const maxVal = Math.max(...counts.map((c) => c.total), 1);
  const topVenues = [...venues].sort((a, b) => b.myVisits - a.myVisits).slice(0, 4);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-lg">İstatistikler & Kategoriler</h1>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Toplam Check-in', value: profile.totalCheckIns, icon: MapPin },
              { label: 'Haftalık Seri', value: `${profile.streakWeeks}h`, icon: Flame },
              { label: 'Başkanlık', value: venues.filter((v) => v.mayorId === 'me').length, icon: Crown },
              { label: 'Altın Bakiyesi', value: profile.coins, icon: Coins },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-1"
                >
                  <Icon className="w-5 h-5 text-[#C25300] dark:text-[#FEB700]" />
                  <div className="font-mono-num text-2xl font-extrabold">{item.value}</div>
                  <div className="text-xs text-[var(--text-muted)]">{item.label}</div>
                </div>
              );
            })}
          </div>

          <section className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3">
            <h2 className="font-display font-bold text-sm flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-[#00609B]" /> Kategori Dağılımı
            </h2>
            {counts.map((c) => (
              <div key={c.cat} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{c.cat}</span>
                  <span className="font-mono-num text-[var(--text-muted)]">{c.total}</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
                  <div
                    style={{ width: `${Math.round((c.total / maxVal) * 100)}%` }}
                    className="h-full rounded-full bg-[#C25300]"
                  />
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              EN ÇOK GİTTİĞİN MEKÂNLAR
            </h2>
            {topVenues.map((v, i) => (
              <button
                key={v.id}
                type="button"
                onClick={() => onOpenVenue(v.id)}
                className="w-full rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[var(--surface-low)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#FFEAE1] dark:bg-[#342721] text-[#C25300] font-mono-num text-xs font-extrabold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm truncate">{v.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{v.district}</div>
                  </div>
                </div>
                <span className="font-mono-num text-xs font-bold text-[#9A4100] dark:text-[#FFB691] shrink-0">
                  {v.myVisits} giriş
                </span>
              </button>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 21_d221c20e.html — Kürasyon Listeler ve Koleksiyonlar
 * ============================================================================ */
export function CuratedListsScreen({
  lists,
  venues,
  onBack,
  onOpenMap,
  onOpenVenue,
  onNotify,
}: {
  lists: CuratedList[];
  venues: Venue[];
  onBack: () => void;
  onOpenMap: () => void;
  onOpenVenue: (venueId: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [tab, setTab] = useState<'popular' | 'saved' | 'mine'>('popular');
  const [savedIds, setSavedIds] = useState<string[]>([lists[0]?.id ?? '']);

  const visible =
    tab === 'saved'
      ? lists.filter((l) => savedIds.includes(l.id))
      : tab === 'mine'
      ? lists.slice(0, 1)
      : lists;

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-lg">Kürasyon Listeler</h1>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'popular', label: 'Popüler' },
                { id: 'saved', label: 'Kaydettiklerim' },
                { id: 'mine', label: 'Listelerim' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`min-h-9 rounded-full text-xs font-bold cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#C25300] text-white'
                    : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-5 text-center text-xs text-[var(--text-muted)]">
              Henüz kaydettiğin bir liste yok.
            </div>
          ) : (
            visible.map((list) => {
              const saved = savedIds.includes(list.id);
              const listVenues = list.venueIds
                .map((id) => venues.find((v) => v.id === id))
                .filter((v): v is Venue => Boolean(v));
              return (
                <article
                  key={list.id}
                  className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display font-extrabold text-base">{list.title}</h2>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{list.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedIds((prev) =>
                          prev.includes(list.id) ? prev.filter((id) => id !== list.id) : [...prev, list.id]
                        );
                        onNotify(saved ? 'Kayıtlardan çıkarıldı' : 'Liste kaydedildi!');
                      }}
                      className="w-9 h-9 rounded-full bg-[var(--surface-low)] flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-[#C25300] text-[#C25300]' : ''}`} />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {listVenues.map((v, idx) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => onOpenVenue(v.id)}
                        className="w-full text-left flex items-center justify-between text-xs py-1 hover:text-[#C25300] cursor-pointer"
                      >
                        <span className="font-bold">
                          {idx + 1}. {v.name}
                        </span>
                        <span className="text-[var(--text-muted)]">{v.district}</span>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={onOpenMap}
                      className="min-h-8 rounded-full bg-[#00609B] text-white text-[11px] font-bold cursor-pointer"
                    >
                      Haritada Aç
                    </button>
                    <button
                      type="button"
                      onClick={() => onNotify(`${list.title} rotana eklendi!`)}
                      className="min-h-8 rounded-full bg-[#FFF1EB] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFB691] text-[11px] font-bold cursor-pointer"
                    >
                      Rotaya Ekle
                    </button>
                    <button
                      type="button"
                      onClick={() => onNotify('Liste bağlantısı kopyalandı!')}
                      className="min-h-8 rounded-full bg-[var(--surface-low)] text-[var(--text-main)] text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" /> Kopyala
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 24_7d6cff01.html — Çıkartma Albümü ve Yükseltmeler
 * ============================================================================ */
export function StickerAlbumScreen({
  stickers,
  coins,
  onBack,
  onUnlockOrUpgrade,
}: {
  stickers: Sticker[];
  coins: number;
  onBack: () => void;
  onUnlockOrUpgrade: (stickerId: string) => void;
}) {
  const [cat, setCat] = useState('Tümü');
  const cats = ['Tümü', ...Array.from(new Set(stickers.map((s) => s.category)))];
  const unlockedCount = stickers.filter((s) => s.unlocked).length;
  const visible = cat === 'Tümü' ? stickers : stickers.filter((s) => s.category === cat);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display font-bold text-lg">Çıkartma Albümü</h1>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 font-mono-num text-xs font-bold">
            <Coins className="w-3.5 h-3.5 text-[#FEB700]" />
            {coins}
          </span>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <div className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span>Koleksiyon İlerlemesi</span>
              <span className="font-mono-num text-[#C25300]">
                {unlockedCount}/{stickers.length}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
              <div
                style={{ width: `${Math.round((unlockedCount / Math.max(1, stickers.length)) * 100)}%` }}
                className="h-full rounded-full bg-[#FEB700]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`shrink-0 px-3.5 min-h-8 rounded-full text-xs font-bold cursor-pointer ${
                  cat === c
                    ? 'bg-[#C25300] text-white'
                    : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {visible.map((s) => {
              const maxed = s.unlocked && s.level >= s.maxLevel;
              const cost = s.unlocked ? s.upgradeCost : s.unlockCost;
              return (
                <div
                  key={s.id}
                  className={`rounded-[18px] border p-4 space-y-2.5 ${
                    s.unlocked
                      ? 'bg-[var(--surface-lowest)] border-[#FEB700]/70'
                      : 'bg-[var(--surface-low)] border-[var(--outline-variant)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{ backgroundColor: s.unlocked ? s.accent : undefined }}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        s.unlocked ? 'text-white' : 'bg-[var(--surface)] text-[var(--outline)] opacity-60'
                      }`}
                    >
                      <StickerIcon icon={s.icon} className="w-5 h-5" />
                    </span>
                    {s.unlocked && (
                      <span className="text-[10px] font-mono-num font-bold px-2 py-0.5 rounded-full bg-[#FFEAE1] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFDB9D]">
                        Sv.{s.level}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm truncate">{s.name}</div>
                    <div className="text-[11px] text-[var(--text-muted)] line-clamp-2">{s.description}</div>
                  </div>
                  <button
                    type="button"
                    disabled={maxed}
                    onClick={() => onUnlockOrUpgrade(s.id)}
                    className={`w-full min-h-8 rounded-full text-[11px] font-bold cursor-pointer ${
                      maxed
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : 'bg-[#C25300] text-white'
                    }`}
                  >
                    {maxed ? 'Maksimum' : s.unlocked ? `Yükselt (${cost})` : `Aç (${cost})`}
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 37_6f690c05.html — Profili Düzenle
 * ============================================================================ */
export function EditProfileScreen({
  profile,
  onBack,
  onSave,
}: {
  profile: UserProfile;
  onBack: () => void;
  onSave: (name: string, handle: string, city: string, bio: string) => void;
}) {
  const [name, setName] = useState(profile.name);
  const [handle, setHandle] = useState(profile.handle.replace(/^@+/, ''));
  const [city, setCity] = useState(profile.city);
  const [bio, setBio] = useState(profile.bio);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      name.trim() || profile.name,
      handle.trim() ? `@${handle.trim()}` : profile.handle,
      city.trim() || profile.city,
      bio.trim()
    );
    onBack();
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-lg">Profili Düzenle</h1>
        </header>

        <form onSubmit={handleSubmit} className="flex-1 p-4 space-y-4">
          <div className="flex flex-col items-center gap-2 py-2">
            <Avatar src={profile.avatar} initials={profile.initials} color="#C25300" alt={profile.name} size="xl" />
            <span className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF]">
              {profile.handle}
            </span>
          </div>

          <div className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">Ad Soyad</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">Kullanıcı Adı</label>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value.replace(/^@+/, ''))}
                className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">Şehir</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">Kısa Biyografi</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm cursor-pointer"
          >
            Değişiklikleri Kaydet
          </button>
        </form>
      </div>
    </div>
  );
}

/* ============================================================================
 * 39_bbb897e5.html — Altın Dükkânı
 * ============================================================================ */
export function GoldShopScreen({
  items,
  coins,
  activeFrame,
  onBack,
  onBuyOrEquip,
}: {
  items: ShopItem[];
  coins: number;
  activeFrame: UserProfile['activeFrame'];
  onBack: () => void;
  onBuyOrEquip: (itemId: string) => void;
}) {
  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#9A4100] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display font-bold text-lg">Altın Dükkânı</h1>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 font-mono-num text-xs font-bold">
            <Coins className="w-3.5 h-3.5 text-[#FEB700]" />
            {coins}
          </span>
        </header>

        <main className="flex-1 p-4 space-y-3">
          {items.map((item) => {
            const isEquipped = item.frameValue && item.frameValue === activeFrame;
            return (
              <div
                key={item.id}
                className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF1EB] dark:bg-[#342721] flex items-center justify-center shrink-0">
                    {item.category === 'frame' ? (
                      <Award className="w-5 h-5 text-[#FEB700]" />
                    ) : item.category === 'boost' ? (
                      <Trophy className="w-5 h-5 text-[#C25300]" />
                    ) : (
                      <ShoppingBag className="w-5 h-5 text-[#00609B]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm">{item.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{item.description}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onBuyOrEquip(item.id)}
                  className={`px-3.5 min-h-9 rounded-full text-xs font-bold shrink-0 cursor-pointer ${
                    isEquipped
                      ? 'bg-emerald-600 text-white'
                      : item.owned
                      ? 'bg-[#00609B] text-white'
                      : 'bg-[#FEB700] text-[#5B4000]'
                  }`}
                >
                  {isEquipped ? 'Aktif ✓' : item.owned ? 'Kullan' : `${item.cost} Altın`}
                </button>
              </div>
            );
          })}
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7_dcc8aec6.html — Check-in Detay ve Yorumlar
 * ============================================================================ */
export function CheckInDetailScreen({
  checkIn,
  venue,
  onBack,
  onToggleLike,
  onAddComment,
  onOpenVenue,
  onNotify,
}: {
  checkIn: CheckIn;
  venue?: Venue;
  onBack: () => void;
  onToggleLike: (id: string) => void;
  onAddComment: (id: string, text: string) => void;
  onOpenVenue: (venueId: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddComment(checkIn.id, comment.trim());
    setComment('');
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display font-bold text-lg">Check-in Detayı</h1>
          </div>
          <button
            type="button"
            onClick={() => onNotify('Check-in bağlantısı kopyalandı!')}
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <Share2 className="w-4.5 h-4.5" />
          </button>
        </header>

        <main className="flex-1 p-4 space-y-4 pb-24">
          <article className="rounded-[20px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] overflow-hidden">
            {checkIn.photo && (
              <div className="h-56 w-full overflow-hidden">
                <VenueImage
                  src={checkIn.photo}
                  category={venue?.category ?? 'Kafe'}
                  alt={venue?.name ?? 'Check-in'}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Avatar
                    src={checkIn.authorAvatar}
                    initials={checkIn.authorInitials}
                    color={checkIn.authorColor}
                    alt={checkIn.authorName}
                    size="md"
                  />
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-sm flex items-center gap-1.5">
                      <span className="truncate">{checkIn.authorName}</span>
                      {checkIn.isMayorCheckIn && (
                        <Crown className="w-4 h-4 text-[#FEB700] shrink-0" />
                      )}
                    </div>
                    {venue && (
                      <button
                        type="button"
                        onClick={() => onOpenVenue(venue.id)}
                        className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline truncate cursor-pointer"
                      >
                        {venue.name} • {venue.district}
                      </button>
                    )}
                  </div>
                </div>
                <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFEAE1] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFDB9D] shrink-0">
                  +{checkIn.coinsEarned}
                </span>
              </div>

              {checkIn.note && (
                <p className="text-sm leading-relaxed">{checkIn.note}</p>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[var(--outline-variant)]">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onToggleLike(checkIn.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                      checkIn.likedByMe
                        ? 'text-[#C25300] dark:text-[#FFB691]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    <Heart className={`w-4.5 h-4.5 ${checkIn.likedByMe ? 'fill-current' : ''}`} />
                    {checkIn.likeCount}
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)]">
                    <MessageCircle className="w-4.5 h-4.5" />
                    {checkIn.comments.length}
                  </span>
                </div>
                <div className="flex -space-x-2">
                  {['SD', 'EY', 'MK'].map((ini, idx) => (
                    <span
                      key={ini}
                      className="w-6 h-6 rounded-full border-2 border-[var(--surface-lowest)] text-[9px] font-bold text-white flex items-center justify-center"
                      style={{ backgroundColor: ['#C25300', '#00609B', '#FEB700'][idx] }}
                    >
                      {ini}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <section className="space-y-2.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              YORUMLAR ({checkIn.comments.length})
            </h2>
            {checkIn.comments.length === 0 ? (
              <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 text-xs text-[var(--text-muted)]">
                İlk yorumu sen bırak!
              </div>
            ) : (
              checkIn.comments.map((cm) => (
                <div
                  key={cm.id}
                  className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3.5 flex items-start gap-2.5"
                >
                  <Avatar initials={cm.authorInitials} color={cm.authorColor} alt={cm.authorName} size="sm" />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-xs">{cm.authorName}</div>
                    <p className="text-sm mt-0.5">{cm.text}</p>
                  </div>
                </div>
              ))
            )}
          </section>
        </main>

        <form
          onSubmit={handleSubmit}
          className="sticky bottom-0 p-3 bg-[var(--surface-lowest)] border-t border-[var(--outline-variant)] flex items-center gap-2 pb-safe"
        >
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Yorum yaz..."
            className="flex-1 h-11 px-4 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)]"
          />
          <button
            type="submit"
            aria-label="Yorum gönder"
            className="w-11 h-11 rounded-full bg-[#C25300] text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
