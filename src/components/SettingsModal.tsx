import { Moon, RotateCcw, Sun, X } from 'lucide-react';
import { AppSettings } from '../types/swarm';

interface SettingsModalProps {
  settings: AppSettings;
  onClose: () => void;
  onUpdate: (patch: Partial<AppSettings>) => void;
  onResetAll: () => void;
  onOpenOnboarding?: () => void;
}

export function SettingsModal({
  settings,
  onClose,
  onUpdate,
  onResetAll,
  onOpenOnboarding,
}: SettingsModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-t-[28px] sm:rounded-[20px] p-5 animate-surface-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-extrabold text-lg text-[var(--text-main)]">
            Ayarlar ve Gizlilik
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="divide-y divide-[var(--outline-variant)]">
          {/* Theme */}
          <div className="py-3.5 flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[var(--text-main)]">Görünüm teması</div>
              <p className="text-xs text-[var(--text-muted)]">
                {settings.darkMode ? 'Koyu espresso tema açık' : 'Sıcak açık tema açık'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onUpdate({ darkMode: !settings.darkMode })}
              className="min-h-[40px] px-3.5 rounded-full bg-[var(--surface-low)] text-[var(--text-main)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {settings.darkMode ? <Sun className="w-4 h-4 text-[#FFB800]" /> : <Moon className="w-4 h-4" />}
              {settings.darkMode ? 'Açık Tema' : 'Koyu Tema'}
            </button>
          </div>

          {/* Ghost Mode */}
          <label className="py-3.5 flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <div className="text-sm font-bold text-[var(--text-main)]">Hayalet Modu</div>
              <p className="text-xs text-[var(--text-muted)]">
                Yakındaki radar listesinde konumunu geçici olarak gizle.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.ghostMode}
              onChange={(e) => onUpdate({ ghostMode: e.target.checked })}
              className="w-5 h-5 accent-[#C25300] cursor-pointer"
            />
          </label>

          {/* Distance precision */}
          <label className="py-3.5 flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <div className="text-sm font-bold text-[var(--text-main)]">
                Kesin mesafe paylaş
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Kapalıyken sadece semt bilgisi gösterilir.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.shareExactDistance}
              onChange={(e) => onUpdate({ shareExactDistance: e.target.checked })}
              className="w-5 h-5 accent-[#C25300] cursor-pointer"
            />
          </label>

          {/* Notifications */}
          <label className="py-3.5 flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <div className="text-sm font-bold text-[var(--text-main)]">
                Uygulama bildirimleri
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                El sallama, yorum ve başkanlık yarışlarını bildir.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.notificationsEnabled}
              onChange={(e) => onUpdate({ notificationsEnabled: e.target.checked })}
              className="w-5 h-5 accent-[#C25300] cursor-pointer"
            />
          </label>
        </div>

        <div className="mt-4 pt-4 border-t border-[var(--outline-variant)] pb-safe space-y-2">
          {onOpenOnboarding && (
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="w-full h-11 rounded-full bg-[var(--surface-low)] hover:bg-[var(--surface)] text-[var(--text-main)] text-xs font-bold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              Açılış ve Tanıtım ekranını göster
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onResetAll();
              onClose();
            }}
            className="w-full h-11 rounded-full bg-[var(--surface-low)] hover:bg-[#FFDAD6] dark:hover:bg-[#93000A]/30 text-[#BA1A1A] dark:text-[#FFB4AB] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Örnek verileri sıfırla
          </button>
        </div>
      </div>
    </div>
  );
}
