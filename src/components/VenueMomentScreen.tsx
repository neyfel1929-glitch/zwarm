import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, Check, Lock, Timer, X } from 'lucide-react';
import { Venue } from '../types/swarm';
import { INITIAL_IMAGES } from '../data/seedData';

interface VenueMomentScreenProps {
  venue: Venue;
  userAvatar: string;
  alreadyUnlocked: boolean;
  onBack: () => void;
  onShareMoment: (venueId: string, photo?: string) => void;
}

const LIVE_MOMENTS = [
  { id: 'lm1', name: 'Deniz A.', minsAgo: '1 dk', image: INITIAL_IMAGES.cafe },
  { id: 'lm2', name: 'Selin D.', minsAgo: '3 dk', image: INITIAL_IMAGES.bakery },
  { id: 'lm3', name: 'Kerem A.', minsAgo: '5 dk', image: INITIAL_IMAGES.rooftop },
  { id: 'lm4', name: 'Emre Y.', minsAgo: '7 dk', image: INITIAL_IMAGES.park },
  { id: 'lm5', name: 'Zeynep K.', minsAgo: '9 dk', image: INITIAL_IMAGES.vinyl },
  { id: 'lm6', name: 'Mert Ş.', minsAgo: '12 dk', image: INITIAL_IMAGES.cafe },
];

export function VenueMomentScreen({
  venue,
  userAvatar,
  alreadyUnlocked,
  onBack,
  onShareMoment,
}: VenueMomentScreenProps) {
  const [secondsLeft, setSecondsLeft] = useState(108); // 01:48
  const [unlocked, setUnlocked] = useState(alreadyUnlocked);
  const [customPhoto, setCustomPhoto] = useState<string | undefined>(undefined);
  const [selectedMoment, setSelectedMoment] = useState<(typeof LIVE_MOMENTS)[number] | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setUnlocked(alreadyUnlocked);
  }, [alreadyUnlocked]);

  useEffect(() => {
    if (unlocked || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [unlocked, secondsLeft]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSnap = () => {
    if (unlocked) return;
    setUnlocked(true);
    onShareMoment(venue.id, customPhoto ?? venue.image ?? INITIAL_IMAGES.cafe);
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[520px] flex flex-col relative pb-8">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-[#C25300] text-[#FFFBFF] px-4 py-3 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#9A4100] text-white hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex flex-col min-w-0">
              <h1 className="font-display font-bold text-[16px] leading-[22px] text-white truncate">
                Anlık Mekân Karesi
              </h1>
              <span className="text-xs text-white/90 truncate">
                {venue.name} · Filtresiz canlı anlar
              </span>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-[#FEB700] text-[#6B4B00] font-mono-num text-xs font-semibold shrink-0 inline-flex items-center gap-1">
            <Timer className="w-3.5 h-3.5" />
            {mins}:{secs}
          </span>
        </header>

        <main className="flex-1 flex flex-col gap-4 px-4 pt-4">
          {/* Capture Prompt Card */}
          <section
            aria-label="Anlık kare paylaş"
            className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex flex-col gap-3 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEB700] text-[#6B4B00] text-xs font-bold">
                <Camera className="w-3.5 h-3.5" />
                Mekân Anı Başladı
              </span>
              <span className="font-mono-num text-xs font-bold text-[var(--primary)]">
                +30 Altın
              </span>
            </div>

            <p className="text-xs text-[var(--text-main)] leading-relaxed">
              Diğerlerinin şu anki karelerini görmek için kendi filtresiz anını paylaş.
            </p>

            {/* Dual camera preview */}
            <div className="relative rounded-[16px] overflow-hidden border border-[var(--outline-variant)] h-52 bg-[var(--surface)]">
              <img
                src={customPhoto ?? venue.image ?? INITIAL_IMAGES.cafe}
                alt={venue.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Front camera PIP */}
              <div className="absolute top-3 left-3 w-14 h-16 rounded-[12px] overflow-hidden border-2 border-white shadow-md bg-[var(--surface-high)]">
                <img
                  src={userAvatar}
                  alt="Senin ön kameran"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Optional pick photo button */}
              {!unlocked && (
                <>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="absolute top-3 right-3 px-2.5 py-1.5 rounded-full bg-black/55 hover:bg-black/70 text-white text-[11px] font-bold backdrop-blur-xs cursor-pointer"
                  >
                    Fotoğraf seç
                  </button>
                </>
              )}

              {unlocked && (
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#9A4100] text-white text-xs font-bold inline-flex items-center gap-1 animate-checkin-pop">
                  <Check className="w-3.5 h-3.5" />
                  Paylaşıldı!
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleSnap}
              disabled={unlocked}
              className={`w-full min-h-12 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                unlocked
                  ? 'bg-[#FEB700] text-[#6B4B00] cursor-default'
                  : 'bg-[#C25300] hover:bg-[#9A4100] text-white cursor-pointer'
              }`}
            >
              {unlocked ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Kare Paylaşıldı (+30 Altın)</span>
                </>
              ) : (
                <>
                  <Camera className="w-5 h-5" />
                  <span>Anlık Kareyi Çek ve Kilidi Aç</span>
                </>
              )}
            </button>
          </section>

          {/* Live Venue Moments Grid */}
          <section aria-label="Mekândan canlı kareler" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
                Şu An Buradakiler ({LIVE_MOMENTS.length})
              </h2>
              <span className="text-xs font-bold text-[var(--primary)]">
                {unlocked ? 'Kilidi Açıldı' : 'Paylaşınca açılır'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {LIVE_MOMENTS.map((moment) => (
                <button
                  key={moment.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => unlocked && setSelectedMoment(moment)}
                  className={`text-left rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] overflow-hidden flex flex-col transition-transform ${
                    unlocked ? 'cursor-pointer hover:scale-[1.01]' : 'cursor-default'
                  }`}
                >
                  <div className="relative h-32 w-full bg-[var(--surface)] overflow-hidden">
                    <img
                      src={moment.image}
                      alt={`${moment.name} anlık karesi`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        unlocked ? 'blur-0 scale-100' : 'blur-md scale-110'
                      }`}
                    />
                    {!unlocked && (
                      <div className="absolute inset-0 bg-[var(--surface-high)]/75 flex flex-col items-center justify-center gap-1 p-2 text-center">
                        <Lock className="w-5 h-5 text-[var(--primary)]" />
                        <span className="text-[11px] font-bold text-[var(--text-main)]">
                          Kare çekince açılır
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-2.5 flex items-center justify-between gap-2 w-full">
                    <span className="font-display font-bold text-xs text-[var(--text-main)] truncate">
                      {moment.name}
                    </span>
                    <span className="font-mono-num text-[11px] text-[var(--text-muted)] shrink-0">
                      {moment.minsAgo}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Full Moment Preview */}
      {selectedMoment && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedMoment(null)}
        >
          <div
            className="w-full max-w-sm bg-[var(--surface-lowest)] rounded-[20px] overflow-hidden border border-[var(--outline-variant)] animate-surface-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedMoment.image}
                alt={selectedMoment.name}
                referrerPolicy="no-referrer"
                className="w-full h-72 object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedMoment(null)}
                aria-label="Kapat"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="font-display font-bold text-sm text-[var(--text-main)]">
                  {selectedMoment.name}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {venue.name} · {selectedMoment.minsAgo} önce
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMoment(null)}
                className="px-4 py-2 rounded-full bg-[#C25300] text-white text-xs font-bold cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
