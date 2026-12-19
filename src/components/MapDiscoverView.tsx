import { useState } from 'react';
import {
  Crown,
  Flame,
  MapPin,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CuratedList, Venue, VenueCategory } from '../types/swarm';
import { formatDistance } from '../utils/storage';
import { VenueImage } from './VenueImage';

interface MapDiscoverViewProps {
  venues: Venue[];
  curatedLists: CuratedList[];
  onOpenVenue: (venueId: string) => void;
  onOpenCheckIn: (venueId: string) => void;
  onAddVenue: (payload: {
    name: string;
    category: VenueCategory;
    district: string;
    address: string;
  }) => void;
  onOpenPlans: () => void;
  onOpenCuratedLists: () => void;
}

const CATEGORIES: ('Tümü' | VenueCategory)[] = [
  'Tümü',
  'Kafe',
  'Bar',
  'Fırın',
  'Park',
  'Restoran',
  'Kültür',
];

export function MapDiscoverView({
  venues,
  curatedLists,
  onOpenVenue,
  onOpenCheckIn,
  onAddVenue,
  onOpenPlans,
  onOpenCuratedLists,
}: MapDiscoverViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Tümü' | VenueCategory>('Tümü');
  const [layer, setLayer] = useState<'all' | 'history' | 'mayor'>('all');
  const [selectedId, setSelectedId] = useState<string>(venues[0]?.id ?? '');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<VenueCategory>('Kafe');
  const [newDistrict, setNewDistrict] = useState('Moda');
  const [newAddress, setNewAddress] = useState('');

  const filtered = venues.filter((v) => {
    const matchCat = category === 'Tümü' || v.category === category;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      v.name.toLowerCase().includes(q) ||
      v.district.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q);
    const matchLayer =
      layer === 'all'
        ? true
        : layer === 'history'
        ? v.myVisits > 0
        : v.mayorId === 'me';
    return matchCat && matchQuery && matchLayer;
  });

  const selectedVenue =
    filtered.find((v) => v.id === selectedId) ?? filtered[0] ?? null;

  const handleCreateVenue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newDistrict.trim()) return;
    onAddVenue({
      name: newName.trim(),
      category: newCategory,
      district: newDistrict.trim(),
      address: newAddress.trim() || `${newDistrict.trim()}, İstanbul`,
    });
    setNewName('');
    setNewAddress('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4">
      {/* Search + Add Venue Row */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mekân, semt veya kategori ara..."
            className="w-full h-11 pl-10 pr-4 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] placeholder:text-[var(--outline)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="h-11 px-4 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Mekân Ekle
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              category === cat
                ? 'bg-[#C25300] text-white'
                : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Map Layer Chips & Plan At */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all', label: 'Arkadaşlar' },
              { id: 'history', label: 'Geçmişim' },
              { id: 'mayor', label: 'Başkanlıklar' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLayer(item.id)}
              className={`shrink-0 px-3 min-h-8 rounded-full text-[11px] font-bold cursor-pointer ${
                layer === item.id
                  ? 'bg-[#251913] dark:bg-[#FEB700] text-white dark:text-[#251913]'
                  : 'bg-[var(--surface-low)] text-[var(--text-muted)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onOpenPlans}
          className="shrink-0 px-3 min-h-8 rounded-full bg-[#FEB700] text-[#5B4000] text-[11px] font-extrabold cursor-pointer"
        >
          Plan At
        </button>
      </div>

      {/* Interactive Stylized Istanbul Map */}
      <section className="relative w-full h-72 sm:h-80 rounded-[20px] overflow-hidden border border-[var(--outline-variant)] bg-[#EFE6DC] dark:bg-[#291D17]">
        {/* Stylized Bosphorus & coastlines SVG */}
        <svg
          viewBox="0 0 1000 560"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Land */}
          <rect width="1000" height="560" className="fill-[#F3E9DF] dark:fill-[#2B1F19]" />
          {/* Subtle grid roads */}
          <g className="stroke-[#E3D3C5] dark:stroke-[#3F2E25]" strokeWidth="2">
            <line x1="0" y1="140" x2="1000" y2="120" />
            <line x1="0" y1="280" x2="1000" y2="310" />
            <line x1="0" y1="420" x2="1000" y2="410" />
            <line x1="180" y1="0" x2="150" y2="560" />
            <line x1="720" y1="0" x2="760" y2="560" />
            <line x1="880" y1="0" x2="840" y2="560" />
          </g>
          {/* Bosphorus water band */}
          <path
            d="M460,-20 C430,110 380,190 360,260 C340,340 430,420 510,580 L650,580 C590,420 500,320 520,240 C540,170 610,90 620,-20 Z"
            className="fill-[#BFE0F5] dark:fill-[#1A3548]"
          />
          {/* Golden Horn */}
          <path
            d="M360,245 C270,220 180,200 100,140 L125,105 C210,165 290,185 375,205 Z"
            className="fill-[#BFE0F5] dark:fill-[#1A3548]"
          />
          {/* Green parks */}
          <circle cx="790" cy="445" r="56" className="fill-[#DCE9D5] dark:fill-[#263424]" />
          <circle cx="240" cy="270" r="32" className="fill-[#DCE9D5] dark:fill-[#263424]" />
          {/* District labels */}
          <g className="fill-[#8C7265] dark:fill-[#A78B7E] text-[20px] font-bold" fontFamily="Nunito, sans-serif">
            <text x="200" y="185">Karaköy</text>
            <text x="415" y="95">Beşiktaş</text>
            <text x="145" y="340">Cihangir</text>
            <text x="615" y="315">Kadıköy</text>
            <text x="720" y="455">Moda</text>
          </g>
        </svg>

        {/* Venue Pins */}
        {filtered.map((venue) => {
          const isSelected = selectedVenue?.id === venue.id;
          return (
            <button
              key={venue.id}
              type="button"
              onClick={() => setSelectedId(venue.id)}
              style={{ left: `${venue.x}%`, top: `${venue.y}%` }}
              aria-label={`${venue.name} seç`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 px-2.5 py-1.5 rounded-full font-display font-bold text-xs shadow-md transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#C25300] text-white scale-110 z-20 ring-2 ring-white dark:ring-[#1C110B]'
                  : 'bg-[var(--surface-lowest)] text-[var(--text-main)] border border-[var(--outline-variant)] hover:scale-105 z-10'
              }`}
            >
              <MapPin className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#FFB800]' : 'text-[#1D8FE1]'}`} />
              <span className="max-w-[92px] truncate hidden sm:inline">{venue.name}</span>
              <span className="font-mono-num text-[11px]">{venue.energyLevel}</span>
            </button>
          );
        })}

        {filtered.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/15">
            <span className="px-4 py-2 rounded-full bg-[var(--surface-lowest)] text-xs font-bold text-[var(--text-main)]">
              Aramana uygun mekân bulunamadı
            </span>
          </div>
        )}
      </section>

      {/* Selected Venue Spotlight */}
      {selectedVenue && (
        <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 flex flex-col sm:flex-row gap-4 animate-surface-enter">
          <div className="sm:w-44 shrink-0">
            <VenueImage
              src={selectedVenue.image}
              alt={selectedVenue.name}
              category={selectedVenue.category}
              className="w-full h-36 sm:h-full"
            />
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display font-extrabold text-lg text-[var(--text-main)] truncate">
                    {selectedVenue.name}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {selectedVenue.category} · {selectedVenue.district} ·{' '}
                    <span className="font-mono-num">{formatDistance(selectedVenue.distanceMeters)}</span>
                  </p>
                </div>
                <span className="font-mono-num text-xs font-bold text-[#9A4100] dark:text-[#FFB691] inline-flex items-center gap-1 shrink-0">
                  <Flame className="w-3.5 h-3.5 text-[#FF9F1C]" />
                  %{selectedVenue.energyLevel}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mt-2.5">
                <Crown className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
                <span>
                  Başkan: <strong className="text-[var(--text-main)]">{selectedVenue.mayorName}</strong> ·{' '}
                  <span className="font-mono-num">{selectedVenue.mayorVisits}</span> ziyaret
                </span>
              </div>

              {selectedVenue.deals.length > 0 && (
                <p className="mt-2 text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  {selectedVenue.deals[0].title}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenCheckIn(selectedVenue.id)}
                className="flex-1 min-h-[42px] px-4 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Burada Check-in Yap
              </button>
              <button
                type="button"
                onClick={() => onOpenVenue(selectedVenue.id)}
                className="min-h-[42px] px-4 rounded-full bg-[var(--surface-low)] hover:bg-[var(--surface)] text-[var(--text-main)] text-xs font-bold transition-colors cursor-pointer"
              >
                Detay & Duvar
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Curated Guides & Collections */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display font-extrabold text-base text-[var(--text-main)]">
            Kürasyon Listeler ve Rehberler
          </h2>
          <button
            type="button"
            onClick={onOpenCuratedLists}
            className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline cursor-pointer"
          >
            Tümünü Gör →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {curatedLists.map((list) => {
            const firstVenue = venues.find((v) => v.id === list.venueIds[0]);
            return (
              <button
                key={list.id}
                type="button"
                onClick={() => firstVenue && onOpenVenue(firstVenue.id)}
                className="text-left bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 hover:border-[#FF9F1C] transition-colors cursor-pointer flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="text-xs text-[var(--text-muted)]">
                    {list.curator} · <span className="font-mono-num">{list.venueIds.length}</span> durak
                  </span>
                  <h3 className="font-display font-bold text-sm text-[var(--text-main)] mt-1">
                    {list.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                    {list.summary}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF]">
                  İlk durağı gör
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Add Venue Modal */}
      {showAddForm && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setShowAddForm(false)}
        >
          <div
            className="w-full sm:max-w-md bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-t-[28px] sm:rounded-[20px] p-5 animate-surface-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-extrabold text-lg text-[var(--text-main)]">
                Yeni Mekân Ekle
              </h3>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                aria-label="Kapat"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateVenue} className="space-y-3.5 pb-safe">
              <div>
                <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                  Mekân adı
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Örn. Bahariye Espresso Bar"
                  className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                    Kategori
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as VenueCategory)}
                    className="w-full h-11 px-3 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                  >
                    {(['Kafe', 'Restoran', 'Bar', 'Fırın', 'Park', 'Kültür'] as VenueCategory[]).map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                    Semt
                  </label>
                  <input
                    type="text"
                    required
                    value={newDistrict}
                    onChange={(e) => setNewDistrict(e.target.value)}
                    placeholder="Örn. Moda"
                    className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                  Adres (isteğe bağlı)
                </label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="Cadde, sokak veya tarif"
                  className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                />
              </div>

              <p className="text-[11px] font-bold text-[#9A4100] dark:text-[#FEB700]">
                Yeni mekân eklediğinde +20 Altın ödül kazanırsın!
              </p>

              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm transition-colors cursor-pointer mt-2"
              >
                Haritaya Ekle (+20 Altın)
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
