import { useState } from 'react';
import { ChevronLeft, ChevronRight, Crown, MapPin, Trophy } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { INITIAL_IMAGES } from '../data/seedData';

interface OnboardingScreenProps {
  onSkip: () => void;
  onGoToSignup: () => void;
  onGoToLogin: () => void;
  onEnterApp?: () => void;
}

const SLIDES = [
  {
    id: 1,
    icon: MapPin,
    image: INITIAL_IMAGES.park,
    imageAlt: 'Swarm şehir haritası ve sahil buluşmaları',
    title: 'Nerede Olduğunu Paylaş',
    description:
      'Tek dokunuşla check-in yap, yakındaki arkadaşlarını haritada gör ve anında buluş.',
  },
  {
    id: 2,
    icon: Crown,
    image: INITIAL_IMAGES.cafe,
    imageAlt: 'Favori kafeler ve belediye başkanlığı yarışı',
    title: 'Belediye Başkanı Ol',
    description:
      'Favori kafelerine en sık giden sen ol, tacı kap ve haftalık altın sıralamasında zirveye çık.',
  },
  {
    id: 3,
    icon: Trophy,
    image: INITIAL_IMAGES.rooftop,
    imageAlt: 'Yeni semt keşfi ve çıkartma ödülleri',
    title: 'Çıkartmaları Topla',
    description:
      'Yeni semtler keşfettikçe özel çıkartmaların kilidini aç ve altın çarpanını artır.',
  },
];

export function OnboardingScreen({
  onSkip,
  onGoToSignup,
  onGoToLogin,
}: OnboardingScreenProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const current = SLIDES[slideIndex];
  const Icon = current.icon;

  const goPrev = () => setSlideIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  const goNext = () => setSlideIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));

  return (
    <div className="min-h-screen w-full bg-[#C25300] text-[#FFFBFF] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] flex flex-col justify-between px-4 py-4">
        {/* Top Skip */}
        <header className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5">
            <BrandMark size={26} />
            <span className="font-display font-bold text-[16px] leading-[22px] text-[#FFFBFF]">
              Swarm
            </span>
          </div>
          <button
            type="button"
            onClick={onSkip}
            className="text-xs font-bold text-[#FFFBFF] underline underline-offset-2 min-h-[40px] px-2 hover:opacity-85 transition-opacity cursor-pointer"
          >
            Atla
          </button>
        </header>

        {/* Interactive Onboarding Slides */}
        <main className="flex-1 flex flex-col items-center justify-center gap-6 py-6 text-center">
          <div className="relative w-full rounded-[28px] overflow-hidden border-2 border-white/20 shadow-lg bg-white">
            <img
              key={current.id}
              src={current.image}
              alt={current.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-52 sm:h-56 object-cover animate-surface-enter"
            />
            <button
              type="button"
              onClick={goPrev}
              aria-label="Önceki slayt"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/35 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Sonraki slayt"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/35 hover:bg-black/50 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            key={`content-${current.id}`}
            className="flex flex-col items-center gap-2.5 animate-surface-enter"
          >
            <div className="w-14 h-14 rounded-full bg-[#FEB700] text-[#6B4B00] flex items-center justify-center shadow-sm">
              <Icon className="w-7 h-7" />
            </div>
            <h1 className="font-display font-extrabold text-[28px] leading-[34px] tracking-[-0.25px] text-[#FFFBFF] text-balance">
              {current.title}
            </h1>
            <p className="text-[15px] leading-[22px] text-[#FFFBFF]/95 max-w-xs text-pretty">
              {current.description}
            </p>
          </div>

          {/* Step Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Tanıtım adımları">
            {SLIDES.map((slide, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Adım ${slide.id}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    active ? 'w-6 bg-[#FFB800]' : 'w-2 bg-white/40 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>
        </main>

        {/* Bottom Auth Actions */}
        <footer className="flex flex-col gap-2.5 pb-4 pb-safe">
          <button
            type="button"
            onClick={onGoToSignup}
            className="w-full inline-flex items-center justify-center px-6 py-2.5 min-h-12 rounded-full bg-[#FEB700] text-[#6B4B00] font-bold text-sm shadow-sm hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
          >
            Hemen Kayıt Ol
          </button>

          <button
            type="button"
            onClick={onGoToLogin}
            className="w-full inline-flex items-center justify-center px-6 py-2.5 min-h-11 rounded-full bg-[#9A4100] text-white font-bold text-sm hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
          >
            Zaten Hesabım Var — Giriş Yap
          </button>
        </footer>
      </div>
    </div>
  );
}
