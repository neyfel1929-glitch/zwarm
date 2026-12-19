import { useRef, useState } from 'react';
import {
  Camera,
  Check,
  Coins,
  Crown,
  Flame,
  MapPin,
  Search,
  Users,
  X,
} from 'lucide-react';
import { Friend, Sticker, Venue } from '../types/swarm';
import { formatDistance } from '../utils/storage';
import { StickerIcon } from './StickerIcon';

interface CheckInModalProps {
  venues: Venue[];
  friends: Friend[];
  stickers: Sticker[];
  initialVenueId?: string;
  onClose: () => void;
  onConfirm: (payload: {
    venueId: string;
    note: string;
    stickerId?: string;
    withFriends: string[];
    photo?: string;
    visibility: 'friends' | 'public' | 'private';
  }) => { coinsEarned: number; breakdown: { label: string; amount: number }[]; becameMayor: boolean; venueName: string };
}

export function CheckInModal({
  venues,
  friends,
  stickers,
  initialVenueId,
  onClose,
  onConfirm,
}: CheckInModalProps) {
  const [query, setQuery] = useState('');
  const [selectedVenueId, setSelectedVenueId] = useState(
    initialVenueId ?? venues[0]?.id ?? ''
  );
  const [note, setNote] = useState('');
  const [vibeMode, setVibeMode] = useState<'Kahve & Sohbet' | 'Birlikte Çalışalım' | 'Sadece Kulaklık'>('Kahve & Sohbet');
  const [tableHint, setTableHint] = useState('');
  const [stickerId, setStickerId] = useState<string>(
    stickers.find((s) => s.unlocked)?.id ?? ''
  );
  const [taggedFriends, setTaggedFriends] = useState<string[]>([]);
  const [visibility, setVisibility] = useState<'friends' | 'public' | 'private'>('friends');
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [celebration, setCelebration] = useState<{
    coinsEarned: number;
    breakdown: { label: string; amount: number }[];
    becameMayor: boolean;
    venueName: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredVenues = venues.filter(
    (v) =>
      v.name.toLowerCase().includes(query.toLowerCase()) ||
      v.district.toLowerCase().includes(query.toLowerCase()) ||
      v.category.toLowerCase().includes(query.toLowerCase())
  );

  const selectedVenue = venues.find((v) => v.id === selectedVenueId);
  const unlockedStickers = stickers.filter((s) => s.unlocked);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleFriend = (name: string) => {
    setTaggedFriends((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVenueId) return;
    const baseNote = note.trim() || `${selectedVenue?.name ?? 'Burada'} keyifli bir mola.`;
    const composedNote = tableHint.trim()
      ? `${baseNote} · [${vibeMode} • ${tableHint.trim()}]`
      : `${baseNote} · [${vibeMode}]`;
    const result = onConfirm({
      venueId: selectedVenueId,
      note: composedNote,
      stickerId: stickerId || undefined,
      withFriends: taggedFriends,
      photo: photoPreview,
      visibility,
    });
    setCelebration(result);
  };

  if (celebration) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[24px] p-6 text-center animate-checkin-pop"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FFB800] text-[#412D00] flex items-center justify-center shadow-lg shadow-[#FFB800]/30 mb-4">
            {celebration.becameMayor ? (
              <Crown className="w-8 h-8 fill-current" />
            ) : (
              <Check className="w-8 h-8 stroke-[3]" />
            )}
          </div>

          <h2 className="font-display font-extrabold text-2xl text-[var(--text-main)]">
            {celebration.becameMayor ? 'Yeni Başkan Sensin!' : 'Check-in Tamamlandı!'}
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            {celebration.venueName} akışına eklendi.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF1EB] dark:bg-[#342721] text-[#7C5800] dark:text-[#FFDB9D]">
            <Coins className="w-5 h-5 text-[#FFB800]" />
            <span className="font-mono-num text-xl font-bold">
              +{celebration.coinsEarned}
            </span>
            <span className="text-sm font-bold">altın</span>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--outline-variant)] space-y-2 text-left">
            {celebration.breakdown.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-muted)] flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#FF9F1C]" />
                  {item.label}
                </span>
                <span className="font-mono-num font-bold text-[var(--text-main)]">
                  +{item.amount}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-[12px] bg-[var(--surface-low)] px-3 py-2 text-xs font-bold text-[#00609B] dark:text-[#9BCBFF]">
            Haftalık sıralamada #4. sıraya yükseldin!
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm transition-colors cursor-pointer"
          >
            Harika, Akışa Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-t-[28px] sm:rounded-[20px] flex flex-col animate-surface-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 rounded-full bg-[var(--outline-variant)] mx-auto mt-3 sm:hidden" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--outline-variant)]">
          <h2 className="font-display font-extrabold text-lg text-[var(--text-main)]">
            Check-in Yap
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Venue search */}
          <div>
            <label className="block text-xs font-bold text-[var(--text-muted)] mb-2">
              Mekân seç
            </label>
            <div className="relative mb-2.5">
              <Search className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Yakındaki mekânlarda ara..."
                className="w-full h-11 pl-10 pr-4 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] placeholder:text-[var(--outline)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
              />
            </div>

            <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
              {filteredVenues.map((v) => {
                const active = v.id === selectedVenueId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVenueId(v.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[12px] text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFEAE1] dark:bg-[#40322B] text-[#9A4100] dark:text-[#FFB691]'
                        : 'hover:bg-[var(--surface-low)] text-[var(--text-main)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">{v.name}</div>
                        <div className="text-xs text-[var(--text-muted)] truncate">
                          {v.district} · {v.category}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-num text-xs text-[var(--text-muted)] shrink-0">
                      {formatDistance(v.distanceMeters)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vibe Mode & Table Hint */}
          <div className="space-y-2">
            <span className="block text-xs font-bold text-[var(--text-muted)]">
              Ruh hâli / mod
            </span>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
              {(['Kahve & Sohbet', 'Birlikte Çalışalım', 'Sadece Kulaklık'] as const).map((vm) => (
                <button
                  key={vm}
                  type="button"
                  onClick={() => setVibeMode(vm)}
                  className={`shrink-0 px-3 min-h-8 rounded-full text-[11px] font-bold cursor-pointer ${
                    vibeMode === vm
                      ? 'bg-[#C25300] text-white'
                      : 'bg-[var(--surface-low)] text-[var(--text-main)]'
                  }`}
                >
                  {vm}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={tableHint}
              onChange={(e) => setTableHint(e.target.value)}
              placeholder="Masa ipucu (örn. pencere kenarı 2. masa)"
              className="w-full h-10 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-xs text-[var(--text-main)]"
            />
          </div>

          {/* Note */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="checkin-note"
                className="block text-xs font-bold text-[var(--text-muted)]"
              >
                Ne yapıyorsun?
              </label>
              <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                {note.length}/140
              </span>
            </div>
            <textarea
              id="checkin-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={140}
              placeholder="Kahve, manzara ya da mini bir ipucu ekle..."
              className="w-full p-3 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] placeholder:text-[var(--outline)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C] resize-none"
            />
          </div>

          {/* Stickers */}
          <div>
            <span className="block text-xs font-bold text-[var(--text-muted)] mb-2">
              Çıkartma ekle
            </span>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {unlockedStickers.map((st) => {
                const active = stickerId === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStickerId(active ? '' : st.id)}
                    className={`min-h-[42px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FF9F1C] text-[#251913]'
                        : 'bg-[var(--surface-low)] text-[var(--text-main)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <StickerIcon icon={st.icon} className="w-3.5 h-3.5" />
                    {st.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tag friends */}
          <div>
            <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] mb-2">
              <Users className="w-3.5 h-3.5" />
              Kiminlesin?
            </span>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {friends.map((fr) => {
                const selected = taggedFriends.includes(fr.name);
                return (
                  <button
                    key={fr.id}
                    type="button"
                    onClick={() => toggleFriend(fr.name)}
                    className={`min-h-[38px] px-3 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#1D8FE1] text-white'
                        : 'bg-[var(--surface-low)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {fr.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photo & Visibility */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[40px] px-3.5 rounded-full bg-[var(--surface-low)] hover:bg-[var(--surface)] text-xs font-bold text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-4 h-4 text-[var(--primary)]" />
                {photoPreview ? 'Fotoğrafı değiştir' : 'Anlık kare ekle'}
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--surface-low)]">
              {(
                [
                  { id: 'friends', label: 'Arkadaşlar' },
                  { id: 'public', label: 'Herkes' },
                  { id: 'private', label: 'Gizli' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVisibility(opt.id)}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    visibility === opt.id
                      ? 'bg-[var(--surface-lowest)] text-[var(--primary)] shadow-sm'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {photoPreview && (
            <div className="relative">
              <img
                src={photoPreview}
                alt="Seçilen fotoğraf"
                className="w-full h-36 object-cover rounded-[12px]"
              />
              <button
                type="button"
                onClick={() => setPhotoPreview(undefined)}
                aria-label="Fotoğrafı kaldır"
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="pt-2 pb-safe">
            <button
              type="submit"
              disabled={!selectedVenueId}
              className="w-full h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] disabled:opacity-40 text-white font-display font-extrabold text-[15px] shadow-md shadow-[#C25300]/25 transition-all active:scale-[0.99] cursor-pointer"
            >
              Burada Check-in Yap
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
