import { useState } from 'react';
import {
  ArrowLeft,
  BellRing,
  Flame,
  Hourglass,
  Snowflake,
} from 'lucide-react';
import { Friend, UserProfile } from '../types/swarm';
import { Avatar } from './Avatar';

interface FriendStreaksScreenProps {
  profile: UserProfile;
  friends: Friend[];
  streakFreezeCount: number;
  nudgedFriendIds: string[];
  frozenFriendIds: string[];
  onBack: () => void;
  onUpdateStatusNote: (note: string) => void;
  onOpenChat: (friendId: string) => void;
  onOpenFriendProfile: (friendId: string) => void;
  onNudgeFriend: (friendId: string) => void;
  onFreezeStreak: (friendId: string) => void;
}

export function FriendStreaksScreen({
  profile,
  friends,
  streakFreezeCount,
  nudgedFriendIds,
  frozenFriendIds,
  onBack,
  onUpdateStatusNote,
  onOpenChat,
  onOpenFriendProfile,
  onNudgeFriend,
  onFreezeStreak,
}: FriendStreaksScreenProps) {
  const [noteInput, setNoteInput] = useState('');

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = noteInput.trim();
    if (!cleaned) return;
    onUpdateStatusNote(cleaned);
    setNoteInput('');
  };

  const activeStreaks = friends.slice(0, 3);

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
                Seriler & Durum Notu
              </h1>
              <span className="text-xs text-white/90 truncate">
                24 saatlik notlar ve günlük check-in serileri
              </span>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-[#FEB700] text-[#6B4B00] font-mono-num text-xs font-semibold shrink-0">
            {activeStreaks.length} Aktif Seri
          </span>
        </header>

        <main className="flex-1 flex flex-col gap-5 px-4 pt-4">
          {/* 24h Instagram-style Status Notes Strip */}
          <section aria-label="24 saatlik durum notları" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
                Anlık Durum Notları (24s)
              </h2>
              <span className="text-xs text-[var(--text-muted)]">Dokun & yanıtla</span>
            </div>

            <div className="flex items-start gap-3 overflow-x-auto no-scrollbar pb-1 pt-1">
              {/* Your Note */}
              <div className="flex flex-col items-center gap-1.5 w-22 shrink-0">
                <div className="w-full px-2 py-1.5 rounded-[12px] bg-[#9A4100] text-white text-[11px] font-bold text-center shadow-sm line-clamp-2 leading-tight">
                  {profile.statusNote}
                </div>
                <Avatar
                  src={profile.avatar}
                  initials={profile.initials}
                  alt="Senin notun"
                  size="lg"
                  frame="ember"
                />
                <span className="text-xs font-bold text-[var(--text-main)]">Sen</span>
              </div>

              {/* Friend Notes */}
              {friends.slice(0, 4).map((fr, idx) => (
                <button
                  key={fr.id}
                  type="button"
                  onClick={() => onOpenChat(fr.id)}
                  className="flex flex-col items-center gap-1.5 w-22 shrink-0 cursor-pointer group"
                >
                  <div className="w-full px-2 py-1.5 rounded-[12px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)] text-[11px] text-center shadow-sm line-clamp-2 leading-tight group-hover:border-[#FF9F1C]">
                    {fr.statusNote}
                  </div>
                  <Avatar
                    src={fr.avatar}
                    initials={fr.initials}
                    color={fr.color}
                    alt={fr.name}
                    size="lg"
                    frame={idx === 0 ? 'gold' : 'none'}
                  />
                  <span className="text-xs font-bold text-[var(--text-main)] truncate w-full text-center">
                    {fr.name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>

            {/* Quick Update Own Note */}
            <form onSubmit={handleSubmitNote} className="flex items-center gap-2">
              <input
                type="text"
                maxLength={60}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="24 saatlik durum notunu yaz..."
                aria-label="Durum notunu güncelle"
                className="flex-1 min-w-0 h-11 rounded-full bg-[var(--surface-lowest)] text-[var(--text-main)] placeholder:text-[var(--outline)] px-4 text-xs border border-[var(--outline-variant)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
              />
              <button
                type="submit"
                disabled={!noteInput.trim()}
                className="px-5 h-11 rounded-full bg-[#C25300] hover:bg-[#9A4100] disabled:opacity-45 text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Paylaş
              </button>
            </form>
          </section>

          {/* Mutual Friend Streaks */}
          <section aria-label="Arkadaşlık serileri" className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-bold text-[16px] text-[var(--text-main)]">
                Karşılıklı Check-in Serileri
              </h2>
              <span className="font-mono-num text-xs font-bold text-[var(--primary)]">
                {streakFreezeCount} Dondurma Hakkı
              </span>
            </div>

            {activeStreaks.map((fr, idx) => {
              const isAtRisk = idx === 1;
              const isFrozen = frozenFriendIds.includes(fr.id);
              const isNudged = nudgedFriendIds.includes(fr.id);

              return (
                <article
                  key={fr.id}
                  className={`rounded-[16px] border p-4 flex flex-col gap-3 shadow-sm ${
                    isAtRisk && !isFrozen
                      ? 'bg-[var(--surface-low)] border-[#FF9F1C]/60'
                      : 'bg-[var(--surface-lowest)] border-[var(--outline-variant)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenFriendProfile(fr.id)}
                      className="flex items-center gap-3 min-w-0 text-left cursor-pointer group"
                    >
                      <Avatar
                        initials={fr.initials}
                        color={fr.color}
                        alt={fr.name}
                        size="lg"
                        frame={idx === 0 ? 'gold' : 'none'}
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-display font-bold text-sm text-[var(--text-main)] group-hover:text-[#C25300] dark:group-hover:text-[#FFB691] truncate">
                          {fr.name}
                        </span>
                        <span
                          className={`text-xs mt-0.5 ${
                            isAtRisk && !isFrozen
                              ? 'text-[var(--primary)] font-bold'
                              : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {isFrozen
                            ? 'Seri 24 saatliğine donduruldu'
                            : idx === 0
                            ? 'Bugün ikiniz de check-in yaptınız'
                            : isAtRisk
                            ? 'Seri bitmesine 3 saat kaldı!'
                            : 'Hafta sonu ekip bonusu (+25 Altın)'}
                        </span>
                      </div>
                    </button>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-num text-xs font-bold shrink-0 ${
                        isFrozen
                          ? 'bg-[#1D8FE1]/15 text-[#00609B] dark:text-[#9BCBFF]'
                          : isAtRisk
                          ? 'bg-[var(--surface)] text-[var(--primary)]'
                          : 'bg-[#FEB700] text-[#6B4B00]'
                      }`}
                    >
                      {isFrozen ? (
                        <Snowflake className="w-3.5 h-3.5" />
                      ) : isAtRisk ? (
                        <Hourglass className="w-3.5 h-3.5" />
                      ) : (
                        <Flame className="w-3.5 h-3.5 fill-current" />
                      )}
                      <span>{fr.streakWeeks} Gün</span>
                    </span>
                  </div>

                  {isAtRisk && (
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        disabled={isNudged}
                        onClick={() => onNudgeFriend(fr.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-11 rounded-full text-xs font-bold transition-colors ${
                          isNudged
                            ? 'bg-[var(--surface)] text-[var(--text-muted)] cursor-default'
                            : 'bg-[#C25300] hover:bg-[#9A4100] text-white cursor-pointer'
                        }`}
                      >
                        <BellRing className="w-4 h-4" />
                        <span>{isNudged ? 'Hatırlatma Gönderildi!' : 'Dürt & Hatırlat'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={isFrozen || streakFreezeCount <= 0}
                        onClick={() => onFreezeStreak(fr.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-11 rounded-full text-xs font-bold transition-colors ${
                          isFrozen
                            ? 'bg-[#FEB700] text-[#6B4B00] cursor-default'
                            : streakFreezeCount <= 0
                            ? 'bg-[var(--surface)] text-[var(--text-muted)] opacity-60 cursor-not-allowed'
                            : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)] hover:bg-[var(--surface)] cursor-pointer'
                        }`}
                      >
                        <Snowflake className="w-4 h-4 text-[#00609B] dark:text-[#9BCBFF]" />
                        <span>{isFrozen ? '24s Donduruldu' : 'Seriyi Dondur'}</span>
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}
