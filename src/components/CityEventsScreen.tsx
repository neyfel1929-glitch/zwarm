import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Footprints,
  Music,
  Zap,
} from 'lucide-react';
import { CityEvent } from '../types/swarm';

interface CityEventsScreenProps {
  events: CityEvent[];
  onBack: () => void;
  onToggleJoin: (eventId: string) => void;
  onOpenVenue: (venueId: string) => void;
  onOpenMicroMeetups: () => void;
}

type EventCategoryFilter = 'all' | 'sport' | 'culture' | 'music';

const CATEGORY_TABS: { id: EventCategoryFilter; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'sport', label: 'Spor & Koşu' },
  { id: 'culture', label: 'Kitap & Sanat' },
  { id: 'music', label: 'Müzik' },
];

function EventIcon({ category }: { category: CityEvent['category'] }) {
  switch (category) {
    case 'sport':
      return <Footprints className="w-5 h-5 text-[var(--primary)]" />;
    case 'culture':
      return <BookOpen className="w-5 h-5 text-[#00609B] dark:text-[#9BCBFF]" />;
    case 'music':
      return <Music className="w-5 h-5 text-[var(--primary)]" />;
  }
}

export function CityEventsScreen({
  events,
  onBack,
  onToggleJoin,
  onOpenVenue,
  onOpenMicroMeetups,
}: CityEventsScreenProps) {
  const [filter, setFilter] = useState<EventCategoryFilter>('all');

  const filtered = events.filter((ev) => filter === 'all' || ev.category === filter);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col relative pb-8">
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
                Anlık Mini Etkinlikler
              </h1>
              <span className="text-xs text-white/90 truncate">
                Bu akşam yakınında olanlar
              </span>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-[#FEB700] text-[#6B4B00] font-mono-num text-xs font-semibold shrink-0">
            Bu Akşam
          </span>
        </header>

        <main className="flex-1 flex flex-col gap-4 px-4 pt-4">
          {/* Category Filter */}
          <section aria-label="Etkinlik kategorileri" className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {CATEGORY_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 min-h-9 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#9A4100] text-white'
                      : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)] hover:bg-[var(--surface-low)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </section>

          {/* Events List */}
          <section aria-label="Yaklaşan etkinlikler" className="flex flex-col gap-3">
            {filtered.map((ev, index) => (
              <article
                key={ev.id}
                className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex flex-col gap-3 shadow-sm animate-surface-enter"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-[12px] bg-[var(--surface)] flex items-center justify-center shrink-0">
                      <EventIcon category={ev.category} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <h2 className="font-display font-bold text-[16px] text-[var(--text-main)] leading-snug truncate">
                        {ev.title}
                      </h2>
                      <button
                        type="button"
                        onClick={() => onOpenVenue(ev.venueId)}
                        className="text-left text-xs text-[var(--text-muted)] hover:text-[#00609B] dark:hover:text-[#9BCBFF] font-mono-num truncate cursor-pointer"
                      >
                        {ev.timeAndPlace}
                      </button>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-mono-num text-xs font-semibold shrink-0 ${
                      index === 0
                        ? 'bg-[#FEB700] text-[#6B4B00]'
                        : 'bg-[var(--surface)] text-[var(--primary)]'
                    }`}
                  >
                    {ev.attendeeCount} kişi
                  </span>
                </div>

                <p className="text-xs text-[var(--text-main)] leading-relaxed">
                  {ev.description}
                </p>

                <button
                  type="button"
                  onClick={() => onToggleJoin(ev.id)}
                  className={`w-full min-h-10 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    ev.joined
                      ? 'bg-[#FEB700] text-[#6B4B00]'
                      : index === 0
                      ? 'bg-[#C25300] hover:bg-[#9A4100] text-white'
                      : 'bg-[var(--surface)] text-[var(--primary)] hover:bg-[var(--surface-high)]'
                  }`}
                >
                  {ev.joined ? 'Katıldın! (+20 Altın)' : 'Katılıyorum (+20 Altın)'}
                </button>
              </article>
            ))}
          </section>

          {/* Cross-link to Micro Meetups */}
          <button
            type="button"
            onClick={onOpenMicroMeetups}
            className="w-full rounded-[16px] bg-[var(--surface-low)] border border-[var(--outline-variant)] p-4 flex items-center justify-between gap-3 text-left hover:border-[#FF9F1C] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Zap className="w-4.5 h-4.5 text-[var(--primary)] shrink-0" />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm text-[var(--text-main)]">
                  Kendi mini buluşmanı başlat
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  1-2 saatlik anlık davet açmak için dokun
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-[var(--primary)] shrink-0">Aç →</span>
          </button>
        </main>
      </div>
    </div>
  );
}
