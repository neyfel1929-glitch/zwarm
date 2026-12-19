import { useState } from 'react';
import {
  Award,
  Check,
  Coins,
  Compass,
  Crown,
  Flame,
  Gift,
  Lock,
  Pencil,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  CheckIn,
  ProfileSubTab,
  Quest,
  ShopItem,
  Sticker,
  UserProfile,
  Venue,
} from '../types/swarm';
import { formatRelativeTime } from '../utils/storage';
import { Avatar } from './Avatar';
import { StickerIcon } from './StickerIcon';

interface ProfileViewProps {
  profile: UserProfile;
  venues: Venue[];
  checkIns: CheckIn[];
  stickers: Sticker[];
  quests: Quest[];
  shopItems: ShopItem[];
  streakFreezeCount: number;
  subTab: ProfileSubTab;
  onSubTabChange: (tab: ProfileSubTab) => void;
  onOpenSettings: () => void;
  onOpenVenue: (venueId: string) => void;
  onUpdateProfile: (name: string, bio: string, city: string) => void;
  onUnlockOrUpgradeSticker: (stickerId: string) => void;
  onClaimQuest: (questId: string) => void;
  onBuyOrEquipShopItem: (itemId: string) => void;
  onOpenFriends: () => void;
  onOpenProfileScreen: (
    screen:
      | 'wrapped'
      | 'passport'
      | 'lists'
      | 'stats'
      | 'edit'
      | 'stickers'
      | 'mayorships'
      | 'history'
      | 'quests'
      | 'shop'
  ) => void;
}

export function ProfileView({
  profile,
  venues,
  checkIns,
  stickers,
  quests,
  shopItems,
  streakFreezeCount,
  subTab,
  onSubTabChange,
  onOpenSettings,
  onOpenVenue,
  onUpdateProfile,
  onUnlockOrUpgradeSticker,
  onClaimQuest,
  onBuyOrEquipShopItem,
  onOpenFriends,
  onOpenProfileScreen,
}: ProfileViewProps) {
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(profile.name);
  const [bioDraft, setBioDraft] = useState(profile.bio);
  const [cityDraft, setCityDraft] = useState(profile.city);

  const venueMap = new Map(venues.map((v) => [v.id, v]));
  const myMayorships = venues.filter((v) => v.mayorId === 'me');
  const contenders = venues.filter((v) => v.mayorId !== 'me');
  const myCheckIns = checkIns.filter((c) => c.userId === 'me');

  // District passport summary
  const districtMap = new Map<string, number>();
  venues.forEach((v) => {
    districtMap.set(v.district, (districtMap.get(v.district) ?? 0) + v.myVisits);
  });
  const districts = Array.from(districtMap.entries()).sort((a, b) => b[1] - a[1]);

  // Category breakdown
  const catMap = new Map<string, number>();
  venues.forEach((v) => {
    catMap.set(v.category, (catMap.get(v.category) ?? 0) + v.myVisits);
  });
  const categories = Array.from(catMap.entries()).sort((a, b) => b[1] - a[1]);
  const maxCatVisits = Math.max(1, ...categories.map(([, c]) => c));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameDraft.trim()) return;
    onUpdateProfile(nameDraft.trim(), bioDraft.trim(), cityDraft.trim() || profile.city);
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      {/* Hero Profile Card */}
      <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[20px] p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <Avatar
              src={profile.avatar}
              initials={profile.initials}
              alt={profile.name}
              size="xl"
              frame={profile.activeFrame}
            />
            <div className="min-w-0">
              <h2 className="font-display font-extrabold text-xl text-[var(--text-main)] truncate">
                {profile.name}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                {profile.handle} · {profile.city}
              </p>
              <p className="text-sm text-[var(--text-main)] mt-1.5 leading-snug">
                {profile.bio}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onOpenFriends}
              aria-label="Arkadaşlar"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
            >
              <Users className="w-4.5 h-4.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenProfileScreen('edit')}
              aria-label="Profili düzenle"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Ayarlar ve gizlilik"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-4 gap-2 mt-5 pt-4 border-t border-[var(--outline-variant)] text-center">
          <div>
            <div className="font-mono-num text-lg font-bold text-[#7C5800] dark:text-[#FFDB9D]">
              {profile.coins}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">Altın</div>
          </div>
          <div>
            <div className="font-mono-num text-lg font-bold text-[#9A4100] dark:text-[#FFB691]">
              {profile.streakWeeks}h
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">Seri</div>
          </div>
          <button
            type="button"
            onClick={() => onOpenProfileScreen('mayorships')}
            className="cursor-pointer hover:opacity-80"
          >
            <div className="font-mono-num text-lg font-bold text-[var(--text-main)]">
              {myMayorships.length}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">Başkanlık</div>
          </button>
          <button
            type="button"
            onClick={() => onOpenProfileScreen('stats')}
            className="cursor-pointer hover:opacity-80"
          >
            <div className="font-mono-num text-lg font-bold text-[var(--text-main)]">
              {profile.totalCheckIns}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">Check-in</div>
          </button>
        </div>
      </section>

      {/* Profile Screen Shortcuts */}
      <section className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onOpenProfileScreen('wrapped')}
          className="rounded-[14px] bg-gradient-to-br from-[#C25300] to-[#9A4100] text-white p-3 text-left cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#FEB700] mb-1" />
          <div className="font-display font-bold text-xs leading-tight">Haftalık Özet</div>
        </button>
        <button
          type="button"
          onClick={() => onOpenProfileScreen('passport')}
          className="rounded-[14px] bg-[#00609B] text-white p-3 text-left cursor-pointer"
        >
          <Compass className="w-4 h-4 text-[#FEB700] mb-1" />
          <div className="font-display font-bold text-xs leading-tight">Şehir Pasaportu</div>
        </button>
        <button
          type="button"
          onClick={() => onOpenProfileScreen('lists')}
          className="rounded-[14px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3 text-left cursor-pointer"
        >
          <Award className="w-4 h-4 text-[#C25300] mb-1" />
          <div className="font-display font-bold text-xs leading-tight text-[var(--text-main)]">Listelerim</div>
        </button>
      </section>

      {/* Quick full-screen links row */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        {(
          [
            { id: 'stickers', label: 'Çıkartma Albümü' },
            { id: 'mayorships', label: 'Başkanlık Yarışı' },
            { id: 'history', label: 'Check-in Geçmişi' },
            { id: 'stats', label: 'İstatistikler' },
            { id: 'quests', label: 'Haftalık Görevler' },
            { id: 'shop', label: 'Altın Dükkânı' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenProfileScreen(item.id)}
            className="shrink-0 px-3 min-h-8 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[11px] font-bold text-[var(--text-main)] hover:border-[#C25300] cursor-pointer"
          >
            {item.label} →
          </button>
        ))}
      </div>

      {/* Sub-navigation */}
      <div className="flex items-center gap-1 p-1 bg-[var(--surface-low)] border border-[var(--outline-variant)] rounded-[14px] overflow-x-auto no-scrollbar">
        {(
          [
            { id: 'stickers', label: 'Çıkartmalar', icon: Sparkles },
            { id: 'mayorships', label: 'Başkanlık', icon: Crown },
            { id: 'passport', label: 'Pasaport', icon: Compass },
            { id: 'shop', label: 'Görev & Dükkan', icon: ShoppingBag },
          ] as { id: ProfileSubTab; label: string; icon: typeof Crown }[]
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSubTabChange(tab.id)}
              className={`flex-1 min-h-[40px] px-3 rounded-[10px] text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--surface-lowest)] text-[var(--primary)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Stickers Album & Upgrades */}
      {subTab === 'stickers' && (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stickers.map((st) => {
            const cost = st.unlocked ? st.upgradeCost : st.unlockCost;
            const maxed = st.unlocked && st.level >= st.maxLevel;
            return (
              <div
                key={st.id}
                className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    style={{
                      backgroundColor: st.unlocked ? st.accent : undefined,
                    }}
                    className={`w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 ${
                      st.unlocked
                        ? 'text-white'
                        : 'bg-[var(--surface-low)] text-[var(--outline)]'
                    }`}
                  >
                    {st.unlocked ? (
                      <StickerIcon icon={st.icon} className="w-6 h-6" />
                    ) : (
                      <Lock className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                        {st.name}
                      </h3>
                      {st.unlocked && (
                        <span className="font-mono-num text-[11px] font-bold text-[#7C5800] dark:text-[#FFDB9D]">
                          Sv.{st.level}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-1">
                      {st.description}
                    </p>
                  </div>
                </div>

                {maxed ? (
                  <span className="text-xs font-bold text-[var(--text-muted)] shrink-0">
                    Maks
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onUnlockOrUpgradeSticker(st.id)}
                    className="min-h-[36px] px-3 rounded-full bg-[var(--surface-low)] hover:bg-[#FFB800]/30 text-[var(--text-main)] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Coins className="w-3.5 h-3.5 text-[#FFB800]" />
                    <span className="font-mono-num">{cost}</span>
                    <span>{st.unlocked ? 'Yükselt' : 'Aç'}</span>
                  </button>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Mayorships & Contender Race */}
      {subTab === 'mayorships' && (
        <div className="space-y-4">
          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[var(--outline-variant)] flex items-center gap-2">
              <Crown className="w-4 h-4 text-[#FFB800]" />
              <h3 className="font-display font-bold text-sm text-[var(--text-main)]">
                Başkan Olduğun Mekânlar ({myMayorships.length})
              </h3>
            </div>
            <div className="divide-y divide-[var(--outline-variant)]">
              {myMayorships.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onOpenVenue(v.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface-low)] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-main)] truncate">
                      {v.name}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {v.district} · {v.category}
                    </div>
                  </div>
                  <span className="font-mono-num text-xs font-bold text-[#7C5800] dark:text-[#FFDB9D] shrink-0">
                    {v.myVisits} ziyaret
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-3">
            <h3 className="font-display font-bold text-sm text-[var(--text-main)]">
              Başkanlık Yarışı
            </h3>
            {contenders.map((v) => {
              const target = v.mayorVisits + 1;
              const pct = Math.min(100, Math.round((v.myVisits / target) * 100));
              const diff = Math.max(1, target - v.myVisits);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onOpenVenue(v.id)}
                  className="w-full text-left space-y-1.5 cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-[var(--text-main)] group-hover:text-[var(--primary)] truncate">
                      {v.name}
                    </span>
                    <span className="font-mono-num text-xs text-[var(--text-muted)] shrink-0">
                      {v.myVisits}/{target} ({diff} kaldı)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-[#FF9F1C] transition-all duration-300"
                    />
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Mevcut başkan: {v.mayorName}
                  </div>
                </button>
              );
            })}
          </section>
        </div>
      )}

      {/* Passport, Stats & History */}
      {subTab === 'passport' && (
        <div className="space-y-4">
          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4">
            <h3 className="font-display font-bold text-sm text-[var(--text-main)] mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#1D8FE1]" />
              İstanbul Keşif Pasaportu
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {districts.map(([district, count]) => (
                <div
                  key={district}
                  className="p-3 rounded-[14px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-center"
                >
                  <div className="font-display font-bold text-sm text-[var(--text-main)]">
                    {district}
                  </div>
                  <div className="font-mono-num text-xs text-[var(--text-muted)] mt-0.5">
                    {count} damga
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-3">
            <h3 className="font-display font-bold text-sm text-[var(--text-main)]">
              Kategori İstatistikleri
            </h3>
            {categories.map(([cat, count]) => (
              <div key={cat} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[var(--text-main)]">{cat}</span>
                  <span className="font-mono-num text-[var(--text-muted)]">{count} ziyaret</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--surface-low)] overflow-hidden">
                  <div
                    style={{ width: `${Math.round((count / maxCatVisits) * 100)}%` }}
                    className="h-full rounded-full bg-[#1D8FE1]"
                  />
                </div>
              </div>
            ))}
          </section>

          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[var(--outline-variant)] font-display font-bold text-sm text-[var(--text-main)]">
              Check-in Geçmişin
            </div>
            <div className="divide-y divide-[var(--outline-variant)]">
              {myCheckIns.map((ci) => {
                const v = venueMap.get(ci.venueId);
                return (
                  <button
                    key={ci.id}
                    type="button"
                    onClick={() => v && onOpenVenue(v.id)}
                    className="w-full px-4 py-3 flex items-start justify-between gap-3 text-left hover:bg-[var(--surface-low)] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[var(--text-main)] truncate">
                        {v?.name ?? 'Mekân'}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {ci.note}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--text-muted)] shrink-0">
                      {formatRelativeTime(ci.createdAt)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Weekly Quests & Gold Shop */}
      {subTab === 'shop' && (
        <div className="space-y-4">
          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-[var(--primary)]" />
                Haftalık Görevler
              </h3>
              <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#FF9F1C]" />
                {streakFreezeCount} seri koruyucu
              </span>
            </div>

            <div className="space-y-2.5">
              {quests.map((q) => {
                const ready = q.progress >= q.target && !q.claimed;
                return (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-[14px] bg-[var(--surface-low)] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-[var(--text-main)]">
                        {q.title}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{q.detail}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-[var(--outline-variant)]/50 overflow-hidden">
                          <div
                            style={{
                              width: `${Math.min(100, Math.round((q.progress / q.target) * 100))}%`,
                            }}
                            className="h-full rounded-full bg-[#C25300]"
                          />
                        </div>
                        <span className="font-mono-num text-[11px] font-bold text-[var(--text-muted)]">
                          {Math.min(q.progress, q.target)}/{q.target}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!ready}
                      onClick={() => onClaimQuest(q.id)}
                      className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default ${
                        q.claimed
                          ? 'bg-[var(--surface)] text-[var(--text-muted)]'
                          : ready
                          ? 'bg-[#FFB800] text-[#412D00] hover:bg-[#FF9F1C]'
                          : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-muted)]'
                      }`}
                    >
                      {q.claimed ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Alındı
                        </>
                      ) : (
                        <>
                          <Coins className="w-3.5 h-3.5" />+{q.rewardCoins}
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[var(--outline-variant)] flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-[var(--text-main)]">
                Swarm Altın Dükkânı
              </h3>
              <span className="font-mono-num text-xs font-bold text-[#7C5800] dark:text-[#FFDB9D] flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-[#FFB800]" />
                {profile.coins} altın
              </span>
            </div>

            <div className="divide-y divide-[var(--outline-variant)]">
              {shopItems.map((item) => {
                const isEquipped =
                  item.frameValue && profile.activeFrame === item.frameValue;
                return (
                  <div
                    key={item.id}
                    className="px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[var(--text-main)]">
                        {item.name}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        {item.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onBuyOrEquipShopItem(item.id)}
                      className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                        isEquipped
                          ? 'bg-[var(--surface)] text-[var(--text-main)]'
                          : item.owned && item.frameValue
                          ? 'bg-[#1D8FE1] text-white'
                          : 'bg-[#C25300] text-white hover:bg-[#9A4100]'
                      }`}
                    >
                      {isEquipped ? (
                        'Kullanılıyor'
                      ) : item.owned && item.frameValue ? (
                        'Kullan'
                      ) : (
                        <>
                          <Coins className="w-3.5 h-3.5 text-[#FFB800]" />
                          <span className="font-mono-num">{item.cost}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Edit Profile Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setEditing(false)}
        >
          <div
            className="w-full sm:max-w-md bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-t-[28px] sm:rounded-[20px] p-5 animate-surface-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-extrabold text-lg text-[var(--text-main)]">
                Profili Düzenle
              </h3>
              <button
                type="button"
                onClick={() => setEditing(false)}
                aria-label="Kapat"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveProfile} className="space-y-3.5 pb-safe">
              <div>
                <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                  Ad soyad
                </label>
                <input
                  type="text"
                  required
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                  Şehir
                </label>
                <input
                  type="text"
                  value={cityDraft}
                  onChange={(e) => setCityDraft(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                  Biyografi
                </label>
                <textarea
                  rows={2}
                  value={bioDraft}
                  onChange={(e) => setBioDraft(e.target.value)}
                  maxLength={140}
                  className="w-full p-3 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm cursor-pointer"
              >
                Kaydet
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
