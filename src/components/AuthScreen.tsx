import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

interface AuthScreenProps {
  mode: 'login' | 'signup' | 'forgot';
  onBack: () => void;
  onSwitchMode: (next: 'login' | 'signup' | 'forgot') => void;
  onComplete: (name?: string, handle?: string) => void;
}

export function AuthScreen({
  mode,
  onBack,
  onSwitchMode,
  onComplete,
}: AuthScreenProps) {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [locationConsent, setLocationConsent] = useState(true);
  const [resetSent, setResetSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const isSignup = mode === 'signup';
  const isForgot = mode === 'forgot';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (isForgot) {
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Lütfen geçerli bir e-posta adresi gir.');
        return;
      }
      setResetSent(true);
      return;
    }

    if (isSignup && !locationConsent) {
      setErrorMsg('Yakındaki check-in akışını görmek için konum iznini onaylamalısın.');
      return;
    }

    const cleanHandle = handle.trim()
      ? handle.trim().startsWith('@')
        ? handle.trim()
        : `@${handle.trim()}`
      : undefined;
    onComplete(isSignup ? name.trim() || undefined : undefined, isSignup ? cleanHandle : undefined);
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] flex flex-col justify-between px-4 py-4">
        <header className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => {
              if (isForgot) {
                setResetSent(false);
                onSwitchMode('login');
              } else {
                onBack();
              }
            }}
            className="min-h-[40px] px-2 -ml-2 inline-flex items-center gap-1 text-sm font-bold text-[var(--text-main)] hover:text-[#C25300] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isForgot ? 'Giriş' : 'Tanıtım'}
          </button>
          <div className="flex items-center gap-1.5">
            <BrandMark size={24} />
            <span className="font-display font-extrabold text-base text-[#C25300] dark:text-[#FF9F1C]">
              Swarm
            </span>
          </div>
        </header>

        <main className="flex-1 flex flex-col justify-center py-5 space-y-4">
          {/* Stylised Mini Map Hero Banner */}
          {!isForgot && (
            <div className="relative h-28 rounded-[20px] overflow-hidden border border-[var(--outline-variant)] bg-[#FFEAE1] dark:bg-[#2B1F18]">
              <svg
                viewBox="0 0 400 120"
                className="absolute inset-0 w-full h-full opacity-55"
                aria-hidden="true"
              >
                <path d="M0 90 Q110 60 220 78 T400 52 L400 120 L0 120 Z" fill="#9BCBFF" fillOpacity="0.45" />
                <path d="M-10 38 Q95 25 200 45 T410 22" stroke="#C25300" strokeOpacity="0.3" strokeWidth="3" fill="none" strokeDasharray="6 6" />
                <path d="M60 0 L120 120 M240 0 L215 120 M335 0 L360 120" stroke="#756156" strokeOpacity="0.2" strokeWidth="1.5" />
                <circle cx="110" cy="46" r="6" fill="#C25300" />
                <circle cx="218" cy="60" r="6" fill="#00609B" />
                <circle cx="310" cy="36" r="7" fill="#FEB700" />
              </svg>
              <div className="relative z-10 h-full px-4 flex flex-col justify-end pb-3 bg-gradient-to-t from-[#251913]/65 via-transparent to-transparent">
                <div className="flex items-center gap-1.5 text-white text-xs font-bold">
                  <MapPin className="w-3.5 h-3.5 text-[#FEB700]" />
                  <span>Moda • Karaköy • Cihangir şu an canlı</span>
                </div>
                <p className="text-[11px] text-white/90">
                  14 arkadaşın bugün yeni check-in paylaştı
                </p>
              </div>
            </div>
          )}

          <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[20px] p-6 space-y-5 animate-surface-enter">
            {isForgot ? (
              resetSent ? (
                <div className="text-center space-y-4 py-2">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#FFEAE1] dark:bg-[#342721] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-[#C25300] dark:text-[#FFB691]" />
                  </div>
                  <div className="space-y-1.5">
                    <h1 className="font-display font-extrabold text-xl text-[var(--text-main)]">
                      Bağlantı Gönderildi!
                    </h1>
                    <p className="text-sm text-[var(--text-muted)]">
                      <span className="font-bold text-[var(--text-main)]">{email}</span> adresine şifre sıfırlama bağlantısı gönderdik. Gelen kutunu kontrol edebilirsin.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setResetSent(false);
                      onSwitchMode('login');
                    }}
                    className="w-full h-11 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm cursor-pointer"
                  >
                    Giriş Ekranına Dön
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <h1 className="font-display font-extrabold text-2xl text-[var(--text-main)]">
                      Şifremi Unuttum
                    </h1>
                    <p className="text-sm text-[var(--text-muted)]">
                      Kayıtlı e-posta adresini yaz, sana yeni şifre bağlantısı gönderelim.
                    </p>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                        E-posta adresi
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ornek@eposta.com"
                          className="w-full h-11 pl-10 pr-4 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                        />
                      </div>
                    </div>
                    {errorMsg && (
                      <p className="text-xs font-bold text-[#93000A] dark:text-[#FFB4AB]">
                        {errorMsg}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm transition-colors cursor-pointer"
                    >
                      Sıfırlama Bağlantısı Gönder
                    </button>
                  </form>
                </>
              )
            ) : (
              <>
                <div className="space-y-1">
                  <h1 className="font-display font-extrabold text-2xl text-[var(--text-main)]">
                    {isSignup ? 'Swarm’a Katıl' : 'Tekrar Hoş Geldin'}
                  </h1>
                  <p className="text-sm text-[var(--text-muted)]">
                    {isSignup
                      ? 'Check-in yapmaya, başkanlık toplamaya ve arkadaşlarınla buluşmaya başla.'
                      : 'Hesabına giriş yap ve şehrindeki anlık check-in akışını yakala.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {isSignup && (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                          Ad soyad
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Örn. Defne Kaya"
                            className="w-full h-11 pl-10 pr-4 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                          Kullanıcı adı
                        </label>
                        <div className="relative">
                          <span className="text-sm font-bold text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2">
                            @
                          </span>
                          <input
                            type="text"
                            value={handle}
                            onChange={(e) => setHandle(e.target.value.replace(/^@+/, ''))}
                            placeholder="defne.kasif"
                            className="w-full h-11 pl-9 pr-4 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-muted)] mb-1">
                      E-posta
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ornek@eposta.com"
                        className="w-full h-11 pl-10 pr-4 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-[var(--text-muted)]">
                        Şifre
                      </label>
                      {!isSignup && (
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg('');
                            setResetSent(false);
                            onSwitchMode('forgot');
                          }}
                          className="text-[11px] font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline cursor-pointer"
                        >
                          Şifremi Unuttum
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[var(--outline)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full h-11 pl-10 pr-11 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-muted)] absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {isSignup && (
                    <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={locationConsent}
                        onChange={(e) => setLocationConsent(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded accent-[#C25300] shrink-0"
                      />
                      <span className="text-[11px] text-[var(--text-muted)] leading-snug">
                        Yakındaki mekânları ve arkadaş check-in’lerini görebilmek için konum paylaşımını onaylıyorum. İstediğin zaman Hayalet Modu açabilirsin.
                      </span>
                    </label>
                  )}

                  {errorMsg && (
                    <p className="text-xs font-bold text-[#93000A] dark:text-[#FFB4AB]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm transition-colors cursor-pointer mt-2"
                  >
                    {isSignup ? 'Kayıt Ol ve Başla' : 'Giriş Yap'}
                  </button>
                </form>

                <div className="text-center pt-2 border-t border-[var(--outline-variant)] space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      onSwitchMode(isSignup ? 'login' : 'signup');
                    }}
                    className="text-xs font-bold text-[#C25300] dark:text-[#FFB691] hover:underline cursor-pointer"
                  >
                    {isSignup
                      ? 'Zaten hesabın var mı? Giriş Yap'
                      : 'Hesabın yok mu? Hemen Kayıt Ol'}
                  </button>
                  <div>
                    <button
                      type="button"
                      onClick={() => onComplete()}
                      className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] underline cursor-pointer"
                    >
                      Şimdilik giriş yapmadan uygulamaya geç
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>

        <footer className="pb-4 pb-safe text-center text-xs text-[var(--text-muted)]">
          Swarm Classic
        </footer>
      </div>
    </div>
  );
}
