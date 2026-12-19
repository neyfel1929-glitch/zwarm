import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  Hand,
  MapPin,
  MessageCircle,
  Navigation,
  PhoneCall,
  Send,
  Shield,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { Friend, NightRoute, NotificationItem, Venue } from '../types/swarm';
import { Avatar } from './Avatar';

/* ============================================================================
 * 13_ee93fe3d.html — Güvenli Eve Dönüş Modu
 * ============================================================================ */
interface SafeReturnScreenProps {
  friends: Friend[];
  onBack: () => void;
  onShareToChat: (friendId: string, text: string) => void;
  onNotify: (msg: string) => void;
}

export function SafeReturnScreen({
  friends,
  onBack,
  onShareToChat,
  onNotify,
}: SafeReturnScreenProps) {
  const [tracking, setTracking] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(
    friends.slice(0, 2).map((f) => f.id)
  );
  const [fakeCallRinging, setFakeCallRinging] = useState(false);

  const toggleContact = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleTracking = () => {
    if (selectedIds.length === 0) {
      onNotify('Önce en az bir güvendiğin arkadaş seç');
      return;
    }
    const next = !tracking;
    setTracking(next);
    setArrived(false);
    onNotify(
      next
        ? `${selectedIds.length} arkadaşına canlı eve dönüş bildirimi gitti`
        : 'Canlı takip durduruldu'
    );
  };

  const handleArrived = () => {
    setArrived(true);
    setTracking(false);
    selectedIds.forEach((fid) =>
      onShareToChat(fid, 'Güvenle eve vardım, merak etme!')
    );
    onNotify('Güvende vardın bildirimi seçili arkadaşlarına iletildi!');
  };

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
          <div className="min-w-0">
            <h1 className="font-display font-bold text-lg leading-tight">
              Güvenli Eve Dönüş
            </h1>
            <p className="text-[11px] text-white/80">
              Canlı rota paylaşımı & acil yardımcılar
            </p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Live ETA Card */}
          <section className="rounded-[20px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    arrived
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : tracking
                      ? 'bg-[#FEB700] text-[#5B4000]'
                      : 'bg-[#E6F2FA] dark:bg-[#193042] text-[#00609B] dark:text-[#9BCBFF]'
                  }`}
                >
                  {arrived ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <Shield className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <div className="font-display font-extrabold text-base text-[var(--text-main)]">
                    {arrived
                      ? 'Evdesin, Güvendesin!'
                      : tracking
                      ? 'Canlı Takip Açık'
                      : 'Dönüş Modu Hazır'}
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    {arrived
                      ? 'Tüm seçili arkadaşlarına varış mesajı gönderildi.'
                      : tracking
                      ? 'Tahmini varış: 18 dk • Moda → Caddebostan'
                      : 'Başlattığında seçtiğin kişiler varışına kadar görür.'}
                  </p>
                </div>
              </div>
              {tracking && (
                <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-full bg-[#FEB700] text-[#5B4000] shrink-0">
                  18 dk
                </span>
              )}
            </div>

            {tracking && (
              <div className="space-y-1.5">
                <div className="h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
                  <div className="h-full w-2/5 rounded-full bg-[#00609B] dark:bg-[#9BCBFF]" />
                </div>
                <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                  <span>Başlangıç: Moda</span>
                  <span>%40 tamamlandı</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleToggleTracking}
                className={`min-h-11 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90 ${
                  tracking
                    ? 'bg-[#FEB700] text-[#5B4000]'
                    : 'bg-[#00609B] text-white'
                }`}
              >
                <Navigation className="w-4 h-4" />
                {tracking ? 'Takibi Durdur' : 'Takibi Başlat'}
              </button>

              <button
                type="button"
                onClick={handleArrived}
                className="min-h-11 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-[var(--text-main)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[var(--surface)]"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Güvenle Vardım
              </button>
            </div>
          </section>

          {/* Trusted Contacts */}
          <section className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-bold text-[var(--text-muted)] tracking-wide">
                GÜVENDİĞİN KİŞİLER ({selectedIds.length})
              </h2>
              <span className="text-[11px] text-[var(--text-muted)]">
                Otomatik bilgilendirilir
              </span>
            </div>
            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
              {friends.slice(0, 4).map((f) => {
                const checked = selectedIds.includes(f.id);
                return (
                  <div
                    key={f.id}
                    className="p-3.5 flex items-center justify-between gap-3"
                  >
                    <label className="flex items-center gap-3 min-w-0 cursor-pointer flex-1">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleContact(f.id)}
                        className="w-4.5 h-4.5 rounded accent-[#00609B] shrink-0"
                      />
                      <Avatar
                        src={f.avatar}
                        initials={f.initials}
                        color={f.color}
                        alt={f.name}
                        size="md"
                      />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                          {f.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] truncate">
                          {f.distanceLabel} • Son konum paylaşıldı
                        </div>
                      </div>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        onShareToChat(
                          f.id,
                          'Şu an eve geçiyorum, tahmini 18 dk içinde evdeyim. Canlı konumum açık.'
                        );
                        onNotify(`${f.name.split(' ')[0]} sohbetine canlı konum atıldı`);
                      }}
                      className="px-3 min-h-8 rounded-full bg-[var(--surface-low)] text-[#00609B] dark:text-[#9BCBFF] text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Konum At
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Fake Call & Emergency Shortcuts */}
          <section className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3">
            <h2 className="font-display font-bold text-sm text-[var(--text-main)]">
              Hızlı Güvenlik Araçları
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setFakeCallRinging(true)}
                className="p-3 rounded-[14px] bg-[#FFF1EB] dark:bg-[#342721] text-left space-y-1 cursor-pointer"
              >
                <PhoneCall className="w-5 h-5 text-[#C25300] dark:text-[#FFB691]" />
                <div className="font-display font-bold text-xs text-[var(--text-main)]">
                  Sahte Arama
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Anında gelen arama aç
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedIds[0] ?? friends[0]?.id;
                  if (target) {
                    onShareToChat(
                      target,
                      'Şu an müsait misin? Beni kısa bir arayabilir misin?'
                    );
                    onNotify('Hızlı arama isteği sohbete gönderildi');
                  }
                }}
                className="p-3 rounded-[14px] bg-[#E6F2FA] dark:bg-[#193042] text-left space-y-1 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 text-[#00609B] dark:text-[#9BCBFF]" />
                <div className="font-display font-bold text-xs text-[var(--text-main)]">
                  Beni Ara İsteği
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Seçili kişiye tek tık mesaj
                </div>
              </button>
            </div>
          </section>
        </main>

        {/* Fake Call Simulation Overlay */}
        {fakeCallRinging && (
          <div className="fixed inset-0 z-50 bg-[#1C110B]/95 text-white flex flex-col items-center justify-between py-16 px-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FEB700]">
                Gelen Arama
              </span>
              <h2 className="font-display font-extrabold text-3xl">Ev / Aile</h2>
              <p className="text-sm text-white/70">Cep • 0532 ••• •• 48</p>
            </div>

            <div className="w-24 h-24 rounded-full bg-[#C25300] flex items-center justify-center animate-pulse">
              <PhoneCall className="w-10 h-10" />
            </div>

            <div className="flex items-center gap-12">
              <button
                type="button"
                onClick={() => setFakeCallRinging(false)}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center">
                  <X className="w-7 h-7" />
                </span>
                <span className="text-xs font-bold">Reddet</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setFakeCallRinging(false);
                  onNotify('Sahte arama sonlandırıldı');
                }}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center">
                  <PhoneCall className="w-7 h-7" />
                </span>
                <span className="text-xs font-bold">Yanıtla</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 36_0b8124de.html — Planlar ve Yakındaki Mesajlar
 * ============================================================================ */
interface FriendPlan {
  id: string;
  friendId: string;
  text: string;
  venueId: string;
  timeLabel: string;
  joined: boolean;
  count: number;
}

interface PlansScreenProps {
  friends: Friend[];
  venues: Venue[];
  onBack: () => void;
  onOpenSquadNight: () => void;
  onOpenCityEvents: () => void;
  onOpenChat: (friendId: string) => void;
  onOpenVenue: (venueId: string) => void;
  onNotify: (msg: string) => void;
}

export function PlansScreen({
  friends,
  venues,
  onBack,
  onOpenSquadNight,
  onOpenCityEvents,
  onOpenChat,
  onOpenVenue,
  onNotify,
}: PlansScreenProps) {
  const [note, setNote] = useState('');
  const [venueId, setVenueId] = useState(venues[0]?.id ?? 'v1');
  const [timeSlot, setTimeSlot] = useState('1 saat içinde');
  const [plans, setPlans] = useState<FriendPlan[]>([
    {
      id: 'pl1',
      friendId: friends[0]?.id ?? 'f1',
      text: 'Moda sahilde gün batımı kahvesi + kısa yürüyüş düşünen var mı?',
      venueId: venues[3]?.id ?? venues[0]?.id ?? 'v1',
      timeLabel: '45 dk sonra',
      joined: false,
      count: 3,
    },
    {
      id: 'pl2',
      friendId: friends[1]?.id ?? 'f2',
      text: 'Pencere kenarında iki kişilik masa boş, çalışmaya gelen olursa yazsın!',
      venueId: venues[0]?.id ?? 'v1',
      timeLabel: 'Şimdi burada',
      joined: true,
      count: 2,
    },
    {
      id: 'pl3',
      friendId: friends[2]?.id ?? 'f3',
      text: 'Akşam plak dinlemeye geçiyoruz, 21:00 gibi buluşalım mı?',
      venueId: venues[4]?.id ?? venues[0]?.id ?? 'v1',
      timeLabel: '21:00',
      joined: false,
      count: 4,
    },
  ]);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    const newPlan: FriendPlan = {
      id: `pl-${Date.now()}`,
      friendId: 'me',
      text: note.trim(),
      venueId,
      timeLabel: timeSlot,
      joined: true,
      count: 1,
    };
    setPlans((prev) => [newPlan, ...prev]);
    setNote('');
    onNotify('Planın yakındaki arkadaşlarına yayınlandı!');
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
          <div>
            <h1 className="font-display font-bold text-lg leading-tight">
              Planlar ve Yakındakiler
            </h1>
            <p className="text-[11px] text-white/85">
              Anlık çağrı bırak, aynı mahallede buluş
            </p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Quick launchers */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenSquadNight}
              className="rounded-[16px] bg-[#251913] text-white p-3.5 text-left space-y-1 cursor-pointer hover:opacity-95"
            >
              <Compass className="w-5 h-5 text-[#FEB700]" />
              <div className="font-display font-bold text-sm">Ekip Kur & Rota</div>
              <div className="text-[11px] text-white/75">3 duraklı gece planı</div>
            </button>
            <button
              type="button"
              onClick={onOpenCityEvents}
              className="rounded-[16px] bg-[#00609B] text-white p-3.5 text-left space-y-1 cursor-pointer hover:opacity-95"
            >
              <Sparkles className="w-5 h-5 text-[#FEB700]" />
              <div className="font-display font-bold text-sm">Mini Etkinlikler</div>
              <div className="text-[11px] text-white/80">Bugün şehirde neler var?</div>
            </button>
          </div>

          {/* Broadcast Form */}
          <form
            onSubmit={handleBroadcast}
            className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
          >
            <div className="font-display font-extrabold text-sm text-[var(--text-main)]">
              Yeni Plan Yayınla
            </div>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Örn: 19:00 gibi Moda'da kahveye iniyorum, kim geliyor?"
              className="w-full p-3 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] resize-none focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={venueId}
                onChange={(e) => setVenueId(e.target.value)}
                className="h-10 px-3 rounded-[10px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-xs font-bold text-[var(--text-main)]"
              >
                {venues.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="h-10 px-3 rounded-[10px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-xs font-bold text-[var(--text-main)]"
              >
                <option>Şimdi</option>
                <option>30 dk içinde</option>
                <option>1 saat içinde</option>
                <option>Bu akşam 20:30</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full min-h-10 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Yakındaki Arkadaşlara Duyur
            </button>
          </form>

          {/* Active Plans Feed */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              AKTİF PLANLAR ({plans.length})
            </h2>
            {plans.map((pl) => {
              const isMe = pl.friendId === 'me';
              const friend = friends.find((f) => f.id === pl.friendId);
              const venue = venues.find((v) => v.id === pl.venueId);
              return (
                <article
                  key={pl.id}
                  className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar
                        src={friend?.avatar}
                        initials={isMe ? 'SN' : friend?.initials ?? 'AR'}
                        color={isMe ? '#C25300' : friend?.color ?? '#00609B'}
                        alt={isMe ? 'Senin Planın' : friend?.name ?? 'Arkadaş'}
                        size="md"
                      />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                          {isMe ? 'Senin Planın' : friend?.name ?? 'Arkadaş'}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                          <Clock className="w-3 h-3" />
                          <span>{pl.timeLabel}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFEAE1] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFB691] shrink-0">
                      {pl.count} kişi
                    </span>
                  </div>

                  <p className="text-sm text-[var(--text-main)] leading-snug">
                    {pl.text}
                  </p>

                  {venue && (
                    <button
                      type="button"
                      onClick={() => onOpenVenue(venue.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      {venue.name} • {venue.district}
                    </button>
                  )}

                  {!isMe && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setPlans((prev) =>
                            prev.map((item) =>
                              item.id === pl.id
                                ? {
                                    ...item,
                                    joined: !item.joined,
                                    count: Math.max(1, item.count + (item.joined ? -1 : 1)),
                                  }
                                : item
                            )
                          );
                          onNotify(
                            pl.joined ? 'Katılımın iptal edildi' : 'Harika! Plana katıldın'
                          );
                        }}
                        className={`flex-1 min-h-9 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                          pl.joined
                            ? 'bg-[#FEB700] text-[#5B4000]'
                            : 'bg-[#C25300] text-white'
                        }`}
                      >
                        {pl.joined ? 'Katıldın ✓' : 'Ben de Varım'}
                      </button>
                      {friend && (
                        <button
                          type="button"
                          onClick={() => onOpenChat(friend.id)}
                          className="min-h-9 px-4 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-xs font-bold text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Mesaj
                        </button>
                      )}
                    </div>
                  )}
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
 * 11_5147345f.html — Ekip Kur ve Gece Rotası
 * ============================================================================ */
interface SquadNightScreenProps {
  route: NightRoute;
  friends: Friend[];
  venues: Venue[];
  onBack: () => void;
  onToggleJoin: (routeId: string, earnedNow: boolean) => void;
  onOpenChat: (friendId: string) => void;
  onOpenVenue: (venueId: string) => void;
  onOpenMap: () => void;
}

export function SquadNightScreen({
  route,
  friends,
  venues,
  onBack,
  onToggleJoin,
  onOpenChat,
  onOpenVenue,
  onOpenMap,
}: SquadNightScreenProps) {
  const [rewarded, setRewarded] = useState(route.joined);
  const stops = route.venueIds
    .map((id) => venues.find((v) => v.id === id))
    .filter((v): v is Venue => Boolean(v));
  const times = ['20:30', '22:00', '23:30'];

  const handleJoinClick = () => {
    const joining = !route.joined;
    const earnedNow = joining && !rewarded;
    if (earnedNow) setRewarded(true);
    onToggleJoin(route.id, earnedNow);
  };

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
          <div>
            <h1 className="font-display font-bold text-lg leading-tight">
              Ekip Kur & Gece Rotası
            </h1>
            <p className="text-[11px] text-[#FEB700] font-bold">
              +50 Altın Ekip Katılım Bonusu
            </p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Hero Route Card */}
          <section className="rounded-[20px] bg-gradient-to-br from-[#C25300] to-[#7A3200] text-white p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full bg-white/20 text-[11px] font-bold">
                {route.timeLabel}
              </span>
              <span className="text-[11px] font-bold text-[#FEB700]">
                {route.members.length} kişi katılıyor
              </span>
            </div>
            <h2 className="font-display font-extrabold text-xl leading-tight">
              {route.title}
            </h2>
            <p className="text-xs text-white/85">
              Düzenleyen: {route.hostName} • 3 duraklı akşam keşif planı
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleJoinClick}
                className={`flex-1 min-h-11 rounded-full text-sm font-bold cursor-pointer transition-colors ${
                  route.joined
                    ? 'bg-[#FEB700] text-[#5B4000]'
                    : 'bg-white text-[#C25300]'
                }`}
              >
                {route.joined ? 'Ekiptesin ✓' : 'Ekibe Katıl (+50 Altın)'}
              </button>
              <button
                type="button"
                onClick={onOpenMap}
                className="min-h-11 px-4 rounded-full bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                Harita
              </button>
            </div>
          </section>

          {/* Squad Members */}
          <section className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#C25300] dark:text-[#FFB691]" />
                Ekip Üyeleri
              </h3>
              <button
                type="button"
                onClick={() => friends[0] && onOpenChat(friends[0].id)}
                className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline cursor-pointer"
              >
                Ekip Sohbeti
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {route.members.map((m, idx) => (
                <div
                  key={`${m}-${idx}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-xs font-bold text-[var(--text-main)]"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {m}
                </div>
              ))}
            </div>
          </section>

          {/* 3-Stop Timeline */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              ROTA DURAKLARI
            </h3>
            <div className="relative pl-6 space-y-3 before:content-[''] before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-0.5 before:bg-[#C25300]/30">
              {stops.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onOpenVenue(v.id)}
                  className="relative w-full text-left rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3.5 hover:bg-[var(--surface-low)] transition-colors cursor-pointer"
                >
                  <span className="absolute -left-6 top-4 w-5.5 h-5.5 rounded-full bg-[#C25300] text-white text-[11px] font-mono-num font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-display font-bold text-sm text-[var(--text-main)]">
                      {v.name}
                    </div>
                    <span className="font-mono-num text-[11px] font-bold text-[#9A4100] dark:text-[#FFB691]">
                      {times[idx] ?? '00:00'}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    {v.district} • {v.category} • Enerji %{v.energyLevel}
                  </div>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4_a354890c.html — Bildirimler ve İstekler
 * ============================================================================ */
interface NotificationsScreenProps {
  notifications: NotificationItem[];
  friends: Friend[];
  onBack: () => void;
  onMarkAllRead: () => void;
  onAcceptWave: (id: string) => void;
  onOpenFriendProfile: (friendId: string) => void;
  onNotify: (msg: string) => void;
}

export function NotificationsScreen({
  notifications,
  friends,
  onBack,
  onMarkAllRead,
  onAcceptWave,
  onOpenFriendProfile,
  onNotify,
}: NotificationsScreenProps) {
  const [reqHandled, setReqHandled] = useState<'pending' | 'accepted' | 'ignored'>('pending');
  const sampleFriend = friends[3] ?? friends[0];

  const iconFor = (type: NotificationItem['type']) => {
    switch (type) {
      case 'wave':
        return <Hand className="w-4 h-4 text-[#C25300] dark:text-[#FFB691]" />;
      case 'coffee':
        return <Coffee className="w-4 h-4 text-[#9A4100] dark:text-[#FFB691]" />;
      default:
        return <Bell className="w-4 h-4 text-[#00609B] dark:text-[#9BCBFF]" />;
    }
  };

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
            <h1 className="font-display font-bold text-lg">Bildirimler</h1>
          </div>
          <button
            type="button"
            onClick={() => {
              onMarkAllRead();
              onNotify('Tümü okundu olarak işaretlendi');
            }}
            className="text-xs font-bold px-3 min-h-8 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            Tümü Okundu
          </button>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Friend Request Card */}
          {sampleFriend && reqHandled === 'pending' && (
            <section className="rounded-[18px] bg-[#FFF1EB] dark:bg-[#342721] border border-[#C25300]/25 p-4 space-y-3">
              <div className="text-[11px] font-bold text-[#9A4100] dark:text-[#FFB691] tracking-wide">
                ARKADAŞLIK İSTEĞİ
              </div>
              <div className="flex items-center gap-3">
                <Avatar
                  src={sampleFriend.avatar}
                  initials={sampleFriend.initials}
                  color={sampleFriend.color}
                  alt={sampleFriend.name}
                  size="md"
                />
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-[var(--text-main)]">
                    {sampleFriend.name}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Ortak zevk: {sampleFriend.sharedTaste}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReqHandled('accepted');
                    onNotify(`${sampleFriend.name} artık arkadaşın!`);
                  }}
                  className="min-h-9 rounded-full bg-[#C25300] text-white text-xs font-bold cursor-pointer"
                >
                  Kabul Et
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReqHandled('ignored');
                    onNotify('İstek yoksayıldı');
                  }}
                  className="min-h-9 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)] text-xs font-bold cursor-pointer"
                >
                  Yoksay
                </button>
              </div>
            </section>
          )}

          {/* Activity Feed */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              ETKİNLİK AKIŞI
            </h2>
            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3.5 flex items-start gap-3 ${
                    n.read ? '' : 'bg-[#FFF8F3] dark:bg-[#2B1F18]'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-[var(--surface-low)] flex items-center justify-center shrink-0">
                    {iconFor(n.type)}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <p className="text-sm text-[var(--text-main)] leading-snug">
                      <button
                        type="button"
                        onClick={() => n.friendId && onOpenFriendProfile(n.friendId)}
                        className="font-bold hover:underline cursor-pointer"
                      >
                        {n.actorName}
                      </button>{' '}
                      {n.text}
                    </p>
                    {n.type === 'wave' && !n.actionAccepted && (
                      <button
                        type="button"
                        onClick={() => onAcceptWave(n.id)}
                        className="px-3 min-h-8 rounded-full bg-[#C25300] text-white text-xs font-bold cursor-pointer"
                      >
                        Karşılık Ver
                      </button>
                    )}
                    {n.actionAccepted && (
                      <span className="inline-block text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        Karşılık verildi ✓
                      </span>
                    )}
                  </div>
                  {!n.read && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C25300] shrink-0 mt-1.5" />
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 35_ab1f5416.html — Ortak Zevkler ve Eşleşmeler
 * ============================================================================ */
interface TasteMatchesScreenProps {
  friends: Friend[];
  onBack: () => void;
  onWave: (friendId: string) => void;
  onTreat: (friendId: string) => void;
  onOpenFriendProfile: (friendId: string) => void;
}

export function TasteMatchesScreen({
  friends,
  onBack,
  onWave,
  onTreat,
  onOpenFriendProfile,
}: TasteMatchesScreenProps) {
  const scores = [94, 92, 86, 81, 78];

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
            <h1 className="font-display font-bold text-lg leading-tight">
              Ortak Zevkler & Eşleşmeler
            </h1>
            <p className="text-[11px] text-white/85">
              Aynı mekânları seven zevk ikizlerin
            </p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-3">
          {friends.map((f, idx) => {
            const pct = scores[idx % scores.length];
            return (
              <article
                key={f.id}
                className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenFriendProfile(f.id)}
                    className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
                  >
                    <Avatar
                      src={f.avatar}
                      initials={f.initials}
                      color={f.color}
                      alt={f.name}
                      size="md"
                    />
                    <div className="min-w-0">
                      <div className="font-display font-extrabold text-sm text-[var(--text-main)] truncate">
                        {f.name}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] truncate">
                        {f.sharedTaste}
                      </div>
                      <div className="text-[11px] text-[#00609B] dark:text-[#9BCBFF] font-bold">
                        {f.distanceLabel}
                      </div>
                    </div>
                  </button>
                  <div className="px-3 py-1.5 rounded-full bg-[#FFEAE1] dark:bg-[#342721] text-[#C25300] dark:text-[#FFB691] font-mono-num text-sm font-extrabold shrink-0">
                    %{pct}
                  </div>
                </div>

                <div className="h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#C25300] to-[#FEB700]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onWave(f.id)}
                    className="min-h-9 rounded-full bg-[#C25300] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Hand className="w-3.5 h-3.5" />
                    El Salla
                  </button>
                  <button
                    type="button"
                    onClick={() => onTreat(f.id)}
                    className="min-h-9 rounded-full bg-[#FFF1EB] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFDB9D] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Coffee className="w-3.5 h-3.5" />
                    Kahve Ismarla
                  </button>
                </div>
              </article>
            );
          })}
        </main>
      </div>
    </div>
  );
}
