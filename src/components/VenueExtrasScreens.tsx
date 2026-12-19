import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Coffee,
  Coins,
  Crown,
  Gift,
  Heart,
  Lock,
  Music2,
  Pause,
  Play,
  QrCode,
  Search,
  Sparkles,
  Store,
  ThumbsUp,
  Unlock,
  Zap,
} from 'lucide-react';
import { CuratedList, Friend, Venue } from '../types/swarm';
import { Avatar } from './Avatar';
import { VenueImage } from './VenueImage';

/* ============================================================================
 * 22_6e570291.html — Kahve ve İkram Gönder
 * ============================================================================ */
interface TreatGiftScreenProps {
  friend: Friend;
  coins: number;
  onBack: () => void;
  onSendTreat: (friendId: string, itemLabel: string, cost: number, note: string) => boolean;
}

export function TreatGiftScreen({
  friend,
  coins,
  onBack,
  onSendTreat,
}: TreatGiftScreenProps) {
  const items = [
    { id: 'coffee', label: 'Filtre Kahve', desc: 'Taze demlenmiş sıcak ikram', cost: 120 },
    { id: 'matcha', label: 'Iced Matcha', desc: 'Buz gibi ferahlatıcı eşlikçi', cost: 160 },
    { id: 'cake', label: 'San Sebastian Tatlı', desc: 'Özel jest ve kutlama ikramı', cost: 190 },
  ];
  const [selectedId, setSelectedId] = useState('coffee');
  const [note, setNote] = useState('Günün güzel geçsin!');
  const [sent, setSent] = useState(false);

  const selected = items.find((i) => i.id === selectedId) ?? items[0];

  const handleSend = () => {
    const ok = onSendTreat(friend.id, selected.label, selected.cost, note.trim());
    if (ok) setSent(true);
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
            <h1 className="font-display font-bold text-lg">Kahve & İkram Gönder</h1>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 font-mono-num text-xs font-bold">
            <Coins className="w-3.5 h-3.5 text-[#FEB700]" />
            {coins}
          </span>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {sent ? (
            <div className="rounded-[20px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-6 text-center space-y-4 mt-6">
              <CheckCircle2 className="w-14 h-14 mx-auto text-[#C25300] dark:text-[#FEB700]" />
              <h2 className="font-display font-extrabold text-xl">İkram Gönderildi!</h2>
              <p className="text-sm text-[var(--text-muted)]">
                {friend.name} adlı arkadaşına <span className="font-bold text-[var(--text-main)]">{selected.label}</span> hediye kuponu iletildi.
              </p>
              <button
                type="button"
                onClick={onBack}
                className="w-full min-h-11 rounded-full bg-[#C25300] text-white text-sm font-bold cursor-pointer"
              >
                Tamam
              </button>
            </div>
          ) : (
            <>
              <div className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex items-center gap-3">
                <Avatar src={friend.avatar} initials={friend.initials} color={friend.color} alt={friend.name} size="md" />
                <div>
                  <div className="text-[11px] font-bold text-[var(--text-muted)]">ALICI</div>
                  <div className="font-display font-extrabold text-base">{friend.name}</div>
                </div>
              </div>

              <div className="space-y-2.5">
                {items.map((item) => {
                  const active = selectedId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full rounded-[16px] border p-4 flex items-center justify-between gap-3 text-left cursor-pointer ${
                        active
                          ? 'border-[#C25300] bg-[#FFF1EB] dark:bg-[#342721]'
                          : 'border-[var(--outline-variant)] bg-[var(--surface-lowest)]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FFEAE1] dark:bg-[#2B1F18] flex items-center justify-center">
                          {item.id === 'cake' ? (
                            <Gift className="w-5 h-5 text-[#C25300]" />
                          ) : (
                            <Coffee className="w-5 h-5 text-[#C25300]" />
                          )}
                        </div>
                        <div>
                          <div className="font-display font-bold text-sm">{item.label}</div>
                          <div className="text-xs text-[var(--text-muted)]">{item.desc}</div>
                        </div>
                      </div>
                      <span className="font-mono-num text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FEB700]/25 text-[#6B4B00] dark:text-[#FFDB9D] shrink-0">
                        {item.cost} Altın
                      </span>
                    </button>
                  );
                })}
              </div>

              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Kısa bir not bırak..."
                className="w-full p-3.5 rounded-[14px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] resize-none focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
              />

              <button
                type="button"
                onClick={handleSend}
                className="w-full min-h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm cursor-pointer"
              >
                {selected.label} Gönder (-{selected.cost} Altın)
              </button>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 34_dd3ea362.html — Ortak Müzik Kutusu
 * ============================================================================ */
interface MusicBoxScreenProps {
  venue: Venue;
  coins: number;
  onBack: () => void;
  onSpendCoins: (amount: number, reason: string) => boolean;
  onNotify: (msg: string) => void;
}

export function MusicBoxScreen({
  venue,
  coins,
  onBack,
  onSpendCoins,
  onNotify,
}: MusicBoxScreenProps) {
  const [likedNow, setLikedNow] = useState(false);
  const [songInput, setSongInput] = useState('');
  const [queue, setQueue] = useState([
    { id: 'q1', title: 'Senden Daha Güzel', artist: 'Duman', votes: 12, voted: false },
    { id: 'q2', title: 'Sunset Lover', artist: 'Petit Biscuit', votes: 9, voted: true },
    { id: 'q3', title: 'İstanbul’da Sonbahar', artist: 'Teoman', votes: 7, voted: false },
  ]);

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!songInput.trim()) return;
    if (!onSpendCoins(25, 'Ortak Müzik Kutusu şarkı sırası')) return;
    setQueue((prev) => [
      { id: `q-${Date.now()}`, title: songInput.trim(), artist: 'Senin İsteğin', votes: 1, voted: true },
      ...prev,
    ]);
    setSongInput('');
    onNotify('Şarkın sıraya eklendi (-25 Altın)');
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#251913] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-base truncate">Ortak Müzik Kutusu</h1>
              <p className="text-[11px] text-white/75 truncate">{venue.name}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 font-mono-num text-xs font-bold">
            <Coins className="w-3.5 h-3.5 text-[#FEB700]" />
            {coins}
          </span>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Now Playing */}
          <section className="rounded-[20px] bg-gradient-to-br from-[#C25300] to-[#5B270A] text-white p-5 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FEB700]">
              Şu An Çalıyor
            </span>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <Music2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-lg truncate">Midnight City</div>
                  <div className="text-xs text-white/80 truncate">M83 • Radyo Swarm</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLikedNow((p) => !p)}
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <Heart className={`w-5 h-5 ${likedNow ? 'fill-[#FEB700] text-[#FEB700]' : 'text-white'}`} />
              </button>
            </div>
            <div className="h-1.5 rounded-full bg-white/25 overflow-hidden">
              <div className="h-full w-3/5 rounded-full bg-[#FEB700]" />
            </div>
          </section>

          {/* Add Song */}
          <form
            onSubmit={handleAddSong}
            className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-2.5"
          >
            <div className="font-display font-bold text-sm">Şarkı Sıraya Ekle (25 Altın)</div>
            <div className="flex gap-2">
              <input
                type="text"
                value={songInput}
                onChange={(e) => setSongInput(e.target.value)}
                placeholder="Şarkı adı yaz..."
                className="flex-1 h-10 px-3.5 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-xs text-[var(--text-main)]"
              />
              <button
                type="submit"
                className="px-4 min-h-10 rounded-full bg-[#C25300] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Ekle
              </button>
            </div>
          </form>

          {/* Queue */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              SIRADAKİLER
            </h2>
            {queue.map((track) => (
              <div
                key={track.id}
                className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm truncate">{track.title}</div>
                  <div className="text-xs text-[var(--text-muted)] truncate">{track.artist}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setQueue((prev) =>
                      prev.map((item) =>
                        item.id === track.id
                          ? {
                              ...item,
                              voted: !item.voted,
                              votes: Math.max(0, item.votes + (item.voted ? -1 : 1)),
                            }
                          : item
                      )
                    )
                  }
                  className={`px-3 min-h-8 rounded-full text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 ${
                    track.voted
                      ? 'bg-[#C25300] text-white'
                      : 'bg-[var(--surface-low)] text-[var(--text-main)]'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span className="font-mono-num">{track.votes}</span>
                </button>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 15_b27b04e8.html — Mekânın Gizli Menüsü
 * ============================================================================ */
interface SecretMenuScreenProps {
  venue: Venue;
  coins: number;
  onBack: () => void;
  onSpendCoins: (amount: number, reason: string) => boolean;
  onNotify: (msg: string) => void;
}

export function SecretMenuScreen({
  venue,
  coins,
  onBack,
  onSpendCoins,
  onNotify,
}: SecretMenuScreenProps) {
  const [secrets, setSecrets] = useState([
    {
      id: 'sm1',
      title: 'Buzlu Portakallı Espresso',
      desc: 'Baristadan "Moda Esintisi" olarak iste; menüde yazmaz ama öğleden sonra harika.',
      votes: 24,
      voted: false,
      locked: false,
    },
    {
      id: 'sm2',
      title: 'Bahçedeki Prizli Gizli Köşe',
      desc: 'Soldaki zeytin ağacının arkasındaki masada çift priz ve güçlü Wi-Fi sinyali var.',
      votes: 17,
      voted: true,
      locked: false,
    },
    {
      id: 'sm3',
      title: 'Başkan’ın Gizli Tatlı Sırrı',
      desc: 'Saat 18:00 sonrası taze çıkan sıcak fındıklı brownieyi yarı fiyatına alma şifresi.',
      votes: 31,
      voted: false,
      locked: true,
    },
  ]);

  const handleUnlock = (id: string) => {
    if (!onSpendCoins(20, 'Gizli Menü sırrı açıldı')) return;
    setSecrets((prev) => prev.map((s) => (s.id === id ? { ...s, locked: false } : s)));
    onNotify('Gizli menü sırrı açıldı (-20 Altın)');
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#9A4100] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-base truncate">Gizli Menü & İpuçları</h1>
              <p className="text-[11px] text-white/80 truncate">{venue.name}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 font-mono-num text-xs font-bold">
            <Coins className="w-3.5 h-3.5 text-[#FEB700]" />
            {coins}
          </span>
        </header>

        <main className="flex-1 p-4 space-y-3">
          {secrets.map((s) => (
            <article
              key={s.id}
              className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display font-extrabold text-sm flex items-center gap-1.5">
                  {s.locked ? (
                    <Lock className="w-4 h-4 text-[#C25300]" />
                  ) : (
                    <Unlock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {s.title}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setSecrets((prev) =>
                      prev.map((item) =>
                        item.id === s.id
                          ? {
                              ...item,
                              voted: !item.voted,
                              votes: Math.max(0, item.votes + (item.voted ? -1 : 1)),
                            }
                          : item
                      )
                    )
                  }
                  className={`px-2.5 min-h-7 rounded-full text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                    s.voted
                      ? 'bg-[#C25300] text-white'
                      : 'bg-[var(--surface-low)] text-[var(--text-main)]'
                  }`}
                >
                  <ThumbsUp className="w-3 h-3" />
                  {s.votes}
                </button>
              </div>

              {s.locked ? (
                <div className="space-y-2.5">
                  <p className="text-xs text-[var(--text-muted)] blur-[3px] select-none">
                    Bu sır sadece kâşiflere özel hazırlanmış gizli bir sipariş ipucunu içerir.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleUnlock(s.id)}
                    className="w-full min-h-10 rounded-full bg-[#FEB700] text-[#5B4000] text-xs font-extrabold cursor-pointer"
                  >
                    Kilidi Aç (-20 Altın)
                  </button>
                </div>
              ) : (
                <p className="text-sm text-[var(--text-main)] leading-snug">{s.desc}</p>
              )}
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 29_05b0e476.html — Mekân Fırsatları ve Ödüller
 * ============================================================================ */
interface VenuePerksScreenProps {
  venue: Venue;
  onBack: () => void;
  onClaimDeal: (venueId: string, dealId: string) => void;
  onOpenMerchant: (venueId: string) => void;
}

export function VenuePerksScreen({
  venue,
  onBack,
  onClaimDeal,
  onOpenMerchant,
}: VenuePerksScreenProps) {
  const perks = venue.deals.length > 0
    ? venue.deals
    : [
        { id: 'def1', title: 'Hoş Geldin %15 İndirimi', detail: 'İlk check-in sonrası baristada göster', claimed: false },
        { id: 'def2', title: '3. Ziyaret Ücretsiz Tatlı', detail: 'Haftalık sadakat ödülü', claimed: false },
      ];

  const remainingForMayor = Math.max(0, venue.mayorVisits - venue.myVisits + 1);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-base truncate">Fırsatlar & Ödüller</h1>
              <p className="text-[11px] text-white/85 truncate">{venue.name}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenMerchant(venue.id)}
            className="px-3 min-h-8 rounded-full bg-white/15 text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Store className="w-3.5 h-3.5" />
            İşletme
          </button>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Dynamic QR Pass */}
          <section className="rounded-[20px] bg-[var(--surface-lowest)] border-2 border-dashed border-[#C25300]/45 p-5 text-center space-y-2.5">
            <div className="w-24 h-24 mx-auto rounded-2xl bg-[#FFF1EB] dark:bg-[#342721] flex items-center justify-center">
              <QrCode className="w-16 h-16 text-[#251913] dark:text-[#FEB700]" />
            </div>
            <div className="font-mono-num font-extrabold text-lg tracking-wider text-[#C25300] dark:text-[#FFB691]">
              SWARM-KRN-482
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Ödülünü kullanmak için bu kodu kasada göstermen yeterli
            </p>
          </section>

          {/* Mayor Perk Progress */}
          <section className="rounded-[18px] bg-[#FFF1EB] dark:bg-[#342721] border border-[#C25300]/25 p-4 space-y-2">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-[#9A4100] dark:text-[#FFB691]">
              <Crown className="w-4.5 h-4.5 text-[#FEB700]" />
              Başkanlık İkramı İlerlemesi
            </div>
            <p className="text-xs text-[var(--text-main)]">
              {venue.mayorId === 'me'
                ? 'Başkan sensin! Her gün ücretsiz filtre kahve hakkın aktif.'
                : `Başkanlık tacına ${remainingForMayor} check-in kaldı.`}
            </p>
            <div className="h-2 rounded-full bg-white/70 dark:bg-black/25 overflow-hidden">
              <div
                style={{
                  width: `${Math.min(100, Math.round((venue.myVisits / Math.max(1, venue.mayorVisits)) * 100))}%`,
                }}
                className="h-full rounded-full bg-[#C25300]"
              />
            </div>
          </section>

          {/* Claimable Perks */}
          <div className="space-y-2.5">
            {perks.map((d) => (
              <div
                key={d.id}
                className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm">{d.title}</div>
                  <div className="text-xs text-[var(--text-muted)]">{d.detail}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onClaimDeal(venue.id, d.id)}
                  className={`px-3.5 min-h-9 rounded-full text-xs font-bold shrink-0 cursor-pointer ${
                    d.claimed
                      ? 'bg-[#FEB700] text-[#5B4000]'
                      : 'bg-[#C25300] text-white'
                  }`}
                >
                  {d.claimed ? 'Alındı ✓' : 'Kullan'}
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 18_301c49af.html — İşletme Kampanya Paneli
 * ============================================================================ */
interface MerchantDashboardScreenProps {
  venue: Venue;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function MerchantDashboardScreen({
  venue,
  onBack,
  onNotify,
}: MerchantDashboardScreenProps) {
  const [qrInput, setQrInput] = useState('SWARM-KRN-482');
  const [happyHourActive, setHappyHourActive] = useState(false);
  const [campaigns, setCampaigns] = useState([
    { id: 'c1', name: 'Sabah Kahve İndirimi %15', active: true },
    { id: 'c2', name: 'Başkan’a Ücretsiz Tatlı', active: true },
    { id: 'c3', name: 'Çalışma Grubu 2 Al 1 Öde', active: false },
  ]);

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
            <h1 className="font-display font-bold text-base">İşletme Kampanya Paneli</h1>
            <p className="text-[11px] text-[#FEB700]">{venue.name}</p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {[
              { value: '18', label: 'İçerideki' },
              { value: '64', label: 'Bugünkü Giriş' },
              { value: '23', label: 'Kullanılan Ödül' },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3"
              >
                <div className="font-mono-num text-xl font-extrabold text-[#C25300] dark:text-[#FFB691]">
                  {m.value}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Flash Happy Hour */}
          <section className="rounded-[18px] bg-[#FFF1EB] dark:bg-[#342721] border border-[#C25300]/30 p-4 space-y-2.5">
            <div className="flex items-center gap-2 font-display font-extrabold text-sm">
              <Zap className="w-4.5 h-4.5 text-[#C25300]" />
              Anlık Happy Hour Başlat
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Yakındaki 500m içindeki kullanıcılara 1 saatlik flaş indirim bildirimi gider.
            </p>
            <button
              type="button"
              onClick={() => {
                setHappyHourActive((p) => !p);
                onNotify(
                  happyHourActive
                    ? 'Flaş kampanya durduruldu'
                    : 'Flaş Happy Hour yayına alındı!'
                );
              }}
              className={`w-full min-h-10 rounded-full text-xs font-bold cursor-pointer ${
                happyHourActive ? 'bg-[#FEB700] text-[#5B4000]' : 'bg-[#C25300] text-white'
              }`}
            >
              {happyHourActive ? 'Yayında (Durdur)' : '1 Saatlik Kampanyayı Başlat'}
            </button>
          </section>

          {/* QR Code Verification */}
          <section className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-2.5">
            <div className="font-display font-bold text-sm">Ödül Kodu Doğrula</div>
            <div className="flex gap-2">
              <input
                type="text"
                value={qrInput}
                onChange={(e) => setQrInput(e.target.value)}
                className="flex-1 h-10 px-3 rounded-[10px] bg-[var(--surface-low)] border border-[var(--outline-variant)] font-mono-num text-xs font-bold"
              />
              <button
                type="button"
                onClick={() =>
                  onNotify(
                    qrInput.trim().toUpperCase() === 'SWARM-KRN-482'
                      ? 'Kod doğrulandı! Ödül kullanıma uygun.'
                      : 'Geçersiz veya kullanılmış kod.'
                  )
                }
                className="px-4 min-h-10 rounded-full bg-[#00609B] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Doğrula
              </button>
            </div>
          </section>

          {/* Campaign toggles */}
          <section className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
            {campaigns.map((c) => (
              <label key={c.id} className="p-3.5 flex items-center justify-between gap-2 cursor-pointer">
                <span className="text-sm font-bold">{c.name}</span>
                <input
                  type="checkbox"
                  checked={c.active}
                  onChange={() =>
                    setCampaigns((prev) =>
                      prev.map((item) =>
                        item.id === c.id ? { ...item, active: !item.active } : item
                      )
                    )
                  }
                  className="w-4.5 h-4.5 accent-[#C25300]"
                />
              </label>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 32_a0abfcb1.html — Mekân Kısa Videoları (Reels)
 * ============================================================================ */
interface VenueReelsScreenProps {
  venues: Venue[];
  onBack: () => void;
  onOpenCheckIn: (venueId: string) => void;
  onOpenVenue: (venueId: string) => void;
  onNotify: (msg: string) => void;
}

export function VenueReelsScreen({
  venues,
  onBack,
  onOpenCheckIn,
  onOpenVenue,
  onNotify,
}: VenueReelsScreenProps) {
  const clips = venues.slice(0, 3);
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const venue = clips[activeIdx] ?? venues[0];
  const isLiked = likedIds.includes(venue.id);
  const isSaved = savedIds.includes(venue.id);

  return (
    <div className="min-h-screen w-full bg-[#1C110B] text-white flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] relative flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0">
          <VenueImage
            src={venue.image}
            category={venue.category}
            alt={venue.name}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              playing ? 'scale-105' : 'scale-100 opacity-85'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/55" />
        </div>

        {/* Top bar */}
        <header className="relative z-10 px-4 py-3 flex items-center justify-between pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-black/45 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5">
            {clips.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                  idx === activeIdx ? 'bg-[#C25300] text-white' : 'bg-black/45 text-white/80'
                }`}
              >
                {c.name.split(' ')[0]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="w-9 h-9 rounded-full bg-black/45 flex items-center justify-center cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </header>

        {/* Bottom Caption + Rail */}
        <div className="relative z-10 p-4 pb-8 flex items-end justify-between gap-3">
          <div className="space-y-2.5 flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C25300] text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#FEB700]" />
              {venue.district} • Canlı Klip
            </div>
            <h2 className="font-display font-extrabold text-xl leading-tight">{venue.name}</h2>
            <p className="text-xs text-white/85">
              Akşam ışığında kahve ve sohbet için en keyifli köşe. Bugün {venue.totalCheckIns} kişi burada!
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenCheckIn(venue.id)}
                className="flex-1 min-h-10 rounded-full bg-[#FEB700] text-[#5B4000] text-xs font-extrabold cursor-pointer"
              >
                Buraya Check-in Yap
              </button>
              <button
                type="button"
                onClick={() => onOpenVenue(venue.id)}
                className="px-4 min-h-10 rounded-full bg-white/20 backdrop-blur-xs text-white text-xs font-bold cursor-pointer"
              >
                Detay
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 shrink-0 pb-1">
            <button
              type="button"
              onClick={() =>
                setLikedIds((prev) =>
                  prev.includes(venue.id) ? prev.filter((id) => id !== venue.id) : [...prev, venue.id]
                )
              }
              className="flex flex-col items-center gap-1 cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-black/45 flex items-center justify-center">
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-[#FF9F1C] text-[#FF9F1C]' : ''}`} />
              </span>
              <span className="text-[10px] font-bold">{isLiked ? 129 : 128}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSavedIds((prev) =>
                  prev.includes(venue.id) ? prev.filter((id) => id !== venue.id) : [...prev, venue.id]
                );
                onNotify(isSaved ? 'Kayıtlardan çıkarıldı' : 'Klip kaydedildi');
              }}
              className="flex flex-col items-center gap-1 cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-black/45 flex items-center justify-center">
                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-[#FEB700] text-[#FEB700]' : ''}`} />
              </span>
              <span className="text-[10px] font-bold">Kaydet</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 38_e0e7e1e6.html — Sosyal Keşif ve Rehberler
 * ============================================================================ */
interface SocialSearchScreenProps {
  venues: Venue[];
  curatedLists: CuratedList[];
  onBack: () => void;
  onOpenLists: () => void;
  onOpenReels: () => void;
  onOpenVenue: (venueId: string) => void;
  onNotify: (msg: string) => void;
}

export function SocialSearchScreen({
  venues,
  curatedLists,
  onBack,
  onOpenLists,
  onOpenReels,
  onOpenVenue,
  onNotify,
}: SocialSearchScreenProps) {
  const [query, setQuery] = useState('');
  const [chip, setChip] = useState('Tümü');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const chips = ['Tümü', 'Sessiz Çalışma', 'İlk Buluşma', 'Gün Batımı'];

  const filtered = venues.filter((v) =>
    `${v.name} ${v.district} ${v.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  );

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
          <h1 className="font-display font-bold text-lg">Sosyal Keşif & Rehberler</h1>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Moda, prizli kafe, gün batımı..."
              className="w-full h-11 pl-10 pr-4 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setChip(c)}
                className={`shrink-0 px-3.5 min-h-8 rounded-full text-xs font-bold cursor-pointer ${
                  chip === c
                    ? 'bg-[#C25300] text-white'
                    : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenLists}
              className="min-h-10 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-xs font-bold cursor-pointer"
            >
              Kürasyon Listeler
            </button>
            <button
              type="button"
              onClick={onOpenReels}
              className="min-h-10 rounded-full bg-[#251913] text-white text-xs font-bold cursor-pointer"
            >
              Mekân Klipleri
            </button>
          </div>

          {/* Visitor Guides */}
          <section className="space-y-2.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              TOPLULUK REHBERLERİ
            </h2>
            {curatedLists.map((list) => {
              const saved = savedIds.includes(list.id);
              return (
                <div
                  key={list.id}
                  className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm">{list.title}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{list.summary}</div>
                    <div className="text-[11px] font-bold text-[#00609B] dark:text-[#9BCBFF] mt-1">
                      {list.curator} • {list.venueIds.length} mekân
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedIds((prev) =>
                        prev.includes(list.id) ? prev.filter((id) => id !== list.id) : [...prev, list.id]
                      );
                      onNotify(saved ? 'Rehber kayıttan çıkarıldı' : 'Rehber kaydedildi!');
                    }}
                    className="w-9 h-9 rounded-full bg-[var(--surface-low)] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Bookmark className={`w-4 h-4 ${saved ? 'fill-[#C25300] text-[#C25300]' : ''}`} />
                  </button>
                </div>
              );
            })}
          </section>

          {/* Matching Venues */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              EŞLEŞEN MEKÂNLAR
            </h2>
            {filtered.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => onOpenVenue(v.id)}
                className="w-full rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3 flex items-center gap-3 text-left cursor-pointer hover:bg-[var(--surface-low)]"
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <VenueImage src={v.image} category={v.category} alt={v.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-bold text-sm truncate">{v.name}</div>
                  <div className="text-xs text-[var(--text-muted)] truncate">
                    {v.district} • {v.category}
                  </div>
                </div>
              </button>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
