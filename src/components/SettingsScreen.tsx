import {
  ArrowLeft,
  ChevronRight,
  LogOut,
  Moon,
  RotateCcw,
  Shield,
  Sun,
} from 'lucide-react';
import { AppSettings, UserProfile } from '../types/swarm';

interface SettingsScreenProps {
  profile: UserProfile;
  settings: AppSettings;
  onBack: () => void;
  onUpdate: (patch: Partial<AppSettings>) => void;
  onResetAll: () => void;
  onOpenOnboarding: () => void;
  onOpenSafeReturn: () => void;
  onSignOut: () => void;
  onNotify: (msg: string) => void;
}

export function SettingsScreen({
  profile,
  settings,
  onBack,
  onUpdate,
  onResetAll,
  onOpenOnboarding,
  onOpenSafeReturn,
  onSignOut,
}: SettingsScreenProps) {

  const shareNeighborhood = settings.shareNeighborhood ?? !settings.ghostMode;
  const allowTagging = settings.allowTagging ?? true;
  const notifyMayorship = settings.notifyMayorship ?? true;
  const notifyNearbyFriends = settings.notifyNearbyFriends ?? true;
  const notifyWeeklyLeaderboard = settings.notifyWeeklyLeaderboard ?? false;

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col relative pb-10">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-[#C25300] text-[#FFFBFF] px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Profile dön"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#9A4100] text-white hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-[20px] leading-[26px] text-white">
            Ayarlar
          </h1>
        </header>

        <main className="flex-1 flex flex-col gap-5 px-4 pt-4">
          {/* Identity Block */}
          <section
            aria-label="Hesap özeti"
            className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex items-center gap-3.5"
          >
            <div className="w-12 h-12 rounded-full bg-[#9A4100] text-white flex items-center justify-center font-display font-bold text-base shrink-0">
              {profile.initials}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display font-bold text-base text-[var(--text-main)] truncate">
                {profile.name} ({profile.handle})
              </span>
              <span className="text-xs text-[var(--text-muted)] truncate">
                kasif@swarmclassic.app
              </span>
            </div>
          </section>

          {/* Location & Privacy */}
          <section aria-label="Konum ve gizlilik" className="flex flex-col gap-1.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              KONUM VE GİZLİLİK
            </h2>
            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
              <button
                type="button"
                onClick={onOpenSafeReturn}
                className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface-low)] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Shield className="w-5 h-5 text-[#00609B] dark:text-[#9BCBFF] shrink-0 fill-current/15" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-display font-bold text-sm text-[var(--text-main)]">
                      Güvenli Eve Dönüş Modu
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      Arkadaş takibi, varış bildirimi & sahte arama
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#9A4100] dark:text-[#FFB691] shrink-0" />
              </button>

              <label className="p-4 flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex flex-col pr-2">
                  <span className="font-display font-bold text-sm text-[var(--text-main)]">
                    Arka planda mahalle paylaşımı
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Yakındaki arkadaşların seni semt düzeyinde görür
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={shareNeighborhood}
                  onChange={(e) =>
                    onUpdate({
                      shareNeighborhood: e.target.checked,
                      ghostMode: !e.target.checked ? true : settings.ghostMode,
                    })
                  }
                  className="w-4.5 h-4.5 rounded accent-[#9A4100] cursor-pointer shrink-0"
                />
              </label>

              <label className="p-4 flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex flex-col pr-2">
                  <span className="font-display font-bold text-sm text-[var(--text-main)]">
                    Başkalarının beni etiketlemesi
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Check-inlerde onay almadan etiketle
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={allowTagging}
                  onChange={(e) => onUpdate({ allowTagging: e.target.checked })}
                  className="w-4.5 h-4.5 rounded accent-[#9A4100] cursor-pointer shrink-0"
                />
              </label>

              <label className="p-4 flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex flex-col pr-2">
                  <span className="font-display font-bold text-sm text-[var(--text-main)]">
                    Hayalet Modu
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Yakındaki radar listesinde konumunu gizle
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.ghostMode}
                  onChange={(e) => onUpdate({ ghostMode: e.target.checked })}
                  className="w-4.5 h-4.5 rounded accent-[#9A4100] cursor-pointer shrink-0"
                />
              </label>

              <label className="p-4 flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex flex-col pr-2">
                  <span className="font-display font-bold text-sm text-[var(--text-main)]">
                    Kesin mesafe paylaş
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Kapalıyken sadece semt bilgisi gösterilir
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.shareExactDistance}
                  onChange={(e) => onUpdate({ shareExactDistance: e.target.checked })}
                  className="w-4.5 h-4.5 rounded accent-[#9A4100] cursor-pointer shrink-0"
                />
              </label>
            </div>
          </section>

          {/* Appearance */}
          <section aria-label="Görünüm" className="flex flex-col gap-1.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              GÖRÜNÜM
            </h2>
            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-display font-bold text-sm text-[var(--text-main)]">
                  Görünüm teması
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  {settings.darkMode ? 'Koyu espresso tema açık' : 'Sıcak açık tema açık'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onUpdate({ darkMode: !settings.darkMode })}
                className="min-h-9 px-3.5 rounded-full bg-[var(--surface-low)] hover:bg-[var(--surface)] text-[var(--text-main)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                {settings.darkMode ? (
                  <Sun className="w-4 h-4 text-[#FFB800]" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                {settings.darkMode ? 'Açık Tema' : 'Koyu Tema'}
              </button>
            </div>
          </section>

          {/* Notification Preferences */}
          <section aria-label="Bildirim tercihleri" className="flex flex-col gap-1.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              BİLDİRİMLER
            </h2>
            <div className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] divide-y divide-[var(--outline-variant)] overflow-hidden">
              <label className="p-4 flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-sm text-[var(--text-main)]">
                  Belediye Başkanlığı devri uyarıları
                </span>
                <input
                  type="checkbox"
                  checked={notifyMayorship}
                  onChange={(e) => onUpdate({ notifyMayorship: e.target.checked })}
                  className="w-4.5 h-4.5 rounded accent-[#9A4100] cursor-pointer shrink-0"
                />
              </label>

              <label className="p-4 flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-sm text-[var(--text-main)]">
                  Yakındaki arkadaş bildirimleri
                </span>
                <input
                  type="checkbox"
                  checked={notifyNearbyFriends}
                  onChange={(e) => onUpdate({ notifyNearbyFriends: e.target.checked })}
                  className="w-4.5 h-4.5 rounded accent-[#9A4100] cursor-pointer shrink-0"
                />
              </label>

              <label className="p-4 flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-sm text-[var(--text-main)]">
                  Haftalık altın sıralaması özeti
                </span>
                <input
                  type="checkbox"
                  checked={notifyWeeklyLeaderboard}
                  onChange={(e) =>
                    onUpdate({ notifyWeeklyLeaderboard: e.target.checked })
                  }
                  className="w-4.5 h-4.5 rounded accent-[#9A4100] cursor-pointer shrink-0"
                />
              </label>
            </div>
          </section>

          {/* App & Account Actions */}
          <section aria-label="Hesap işlemleri" className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="w-full min-h-11 rounded-full bg-[var(--surface-low)] hover:bg-[var(--surface)] border border-[var(--outline-variant)] text-[var(--text-main)] text-xs font-bold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              Açılış ve Tanıtım ekranını göster
            </button>

            <button
              type="button"
              onClick={() => {
                onResetAll();
                onBack();
              }}
              className="w-full min-h-11 rounded-full bg-[var(--surface-low)] hover:bg-[var(--surface)] border border-[var(--outline-variant)] text-[var(--text-main)] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Örnek verileri sıfırla</span>
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-11 rounded-full bg-[#FFDAD6] dark:bg-[#93000A]/35 text-[#93000A] dark:text-[#FFB4AB] text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <LogOut className="w-4.5 h-4.5" />
              <span>Oturumu Kapat</span>
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}
