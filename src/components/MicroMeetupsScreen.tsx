import { useState } from 'react';
import { ArrowLeft, Plus, Zap } from 'lucide-react';
import { MicroMeetup, Venue } from '../types/swarm';

interface MicroMeetupsScreenProps {
  venues: Venue[];
  defaultVenueId?: string;
  meetups: MicroMeetup[];
  onBack: () => void;
  onCreateMeetup: (title: string, venueId: string, durationLabel: string) => void;
  onToggleJoin: (meetupId: string) => void;
  onOpenVenue: (venueId: string) => void;
}

export function MicroMeetupsScreen({
  venues,
  defaultVenueId,
  meetups,
  onBack,
  onCreateMeetup,
  onToggleJoin,
  onOpenVenue,
}: MicroMeetupsScreenProps) {
  const [title, setTitle] = useState('');
  const [venueId, setVenueId] = useState(defaultVenueId ?? venues[0]?.id ?? '');
  const [duration, setDuration] = useState('2 saat');

  const venueMap = new Map(venues.map((v) => [v.id, v]));
  const selectedVenue = venueMap.get(venueId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = title.trim();
    if (!cleaned || !venueId) return;
    onCreateMeetup(cleaned, venueId, duration);
    setTitle('');
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col relative pb-8">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-[#C25300] text-[#FFFBFF] px-4 py-3 shadow-sm flex items-center gap-3 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#9A4100] text-white hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-[20px] leading-[26px] text-white">
            Mikro Buluşmalar
          </h1>
        </header>

        <main className="flex-1 flex flex-col gap-4 px-4 pt-4">
          {/* Create Pop-up Meetup Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex flex-col gap-3 shadow-sm"
          >
            <div className="flex items-center gap-1.5">
              <Zap className="w-4.5 h-4.5 text-[var(--primary)] fill-current" />
              <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
                Anlık Etkinlik Başlat
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Mekândaki ve 500 m çevrendeki kişilere 1-2 saatlik mini davet aç.
            </p>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Örn: 20 dk sonra bahçede satranç turu?"
              maxLength={100}
              className="w-full h-11 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] px-3 text-sm text-[var(--text-main)] placeholder:text-[var(--outline)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
            />

            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={venueId}
                onChange={(e) => setVenueId(e.target.value)}
                aria-label="Mekân seç"
                className="h-10 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] px-2.5 text-xs font-bold text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
              >
                {venues.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>

              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                aria-label="Süre seç"
                className="h-10 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] px-2.5 text-xs font-bold text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
              >
                <option value="45 dk">Süre: 45 dk</option>
                <option value="1 saat">Süre: 1 saat</option>
                <option value="2 saat">Süre: 2 saat</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-mono-num text-xs font-semibold text-[var(--primary)] truncate">
                {selectedVenue?.district ?? 'İstanbul'} · Süre: {duration}
              </span>
              <button
                type="submit"
                disabled={!title.trim()}
                className="inline-flex items-center gap-1.5 px-5 min-h-11 rounded-full bg-[#C25300] hover:bg-[#9A4100] disabled:opacity-45 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <span>Başlat</span>
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Active Pop-up Meetups */}
          <section aria-label="Şu anki mikro buluşmalar" className="flex flex-col gap-3">
            <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
              Yakındaki Anlık Buluşmalar ({meetups.length})
            </h2>

            <div className="flex flex-col gap-3">
              {meetups.map((m) => {
                const v = venueMap.get(m.venueId);
                return (
                  <article
                    key={m.id}
                    className={`rounded-[16px] bg-[var(--surface-lowest)] border p-4 flex flex-col gap-3 animate-surface-enter ${
                      m.createdByMe
                        ? 'border-[#C25300]'
                        : 'border-[var(--outline-variant)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col min-w-0">
                        <span className="font-display font-bold text-[16px] text-[var(--text-main)] leading-snug">
                          {m.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => v && onOpenVenue(v.id)}
                          className="text-left text-xs text-[var(--text-muted)] hover:text-[#00609B] dark:hover:text-[#9BCBFF] mt-0.5 truncate cursor-pointer"
                        >
                          {m.hostName} · {v?.name ?? m.spotLabel}
                        </button>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full font-mono-num text-xs font-semibold shrink-0 ${
                          m.createdByMe || m.remainingLabel.includes('dk')
                            ? 'bg-[#FEB700] text-[#6B4B00]'
                            : 'bg-[var(--surface)] text-[#00609B] dark:text-[#9BCBFF]'
                        }`}
                      >
                        {m.remainingLabel}
                      </span>
                    </div>

                    {m.createdByMe ? (
                      <span className="text-xs font-bold text-[var(--primary)]">
                        Az önce açıldı · Yakındakilere bildirildi
                      </span>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-[var(--primary)] font-mono-num">
                          {m.attendeeCount} kişi katılıyor
                          {m.spotsLeftLabel ? ` · ${m.spotsLeftLabel}` : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleJoin(m.id)}
                          className={`px-4 min-h-9 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                            m.joined
                              ? 'bg-[#FEB700] text-[#6B4B00]'
                              : 'bg-[#C25300] hover:bg-[#9A4100] text-white'
                          }`}
                        >
                          {m.joined ? 'Katılıyorsun' : 'Katıl'}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
