import { useEffect, useState } from 'react';
import {
  Bell,
  Calendar,
  Check,
  Coffee,
  Coins,
  Crown,
  Flame,
  Hand,
  Maximize2,
  MessageSquare,
  Radar,
  Route,
  Send,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  Friend,
  MessageThread,
  NightRoute,
  NotificationItem,
  SocialSubTab,
  UserProfile,
  Venue,
} from '../types/swarm';
import { formatRelativeTime } from '../utils/storage';
import { Avatar } from './Avatar';

interface SocialViewProps {
  profile: UserProfile;
  friends: Friend[];
  venues: Venue[];
  threads: MessageThread[];
  notifications: NotificationItem[];
  nightRoutes: NightRoute[];
  subTab: SocialSubTab;
  onSubTabChange: (tab: SocialSubTab) => void;
  onSendMessage: (friendId: string, text: string, sendTreat?: boolean) => void;
  onMarkThreadRead: (friendId: string) => void;
  onMarkNotificationsRead: () => void;
  onAcceptWave: (notificationId: string) => void;
  onWaveFriend: (friendId: string) => void;
  onToggleRouteJoin: (routeId: string) => void;
  onOpenVenue: (venueId: string) => void;
  onOpenMicroMeetups: () => void;
  onOpenCityEvents: () => void;
  initialChatFriendId?: string;
  onOpenFriendProfile: (friendId: string) => void;
  onOpenFullChat: (friendId: string) => void;
  onOpenQuests: () => void;
  onOpenShop: () => void;
  onOpenSquadNight: () => void;
  onOpenPlans: () => void;
  onOpenNotificationsScreen: () => void;
}

export function SocialView({
  profile,
  friends,
  venues,
  threads,
  notifications,
  nightRoutes,
  subTab,
  onSubTabChange,
  onSendMessage,
  onMarkThreadRead,
  onMarkNotificationsRead,
  onAcceptWave,
  onWaveFriend,
  onToggleRouteJoin,
  onOpenVenue,
  onOpenMicroMeetups,
  onOpenCityEvents,
  initialChatFriendId,
  onOpenFriendProfile,
  onOpenFullChat,
  onOpenQuests,
  onOpenShop,
  onOpenSquadNight,
  onOpenPlans,
  onOpenNotificationsScreen,
}: SocialViewProps) {
  const [activeFriendId, setActiveFriendId] = useState<string>(
    initialChatFriendId ?? friends[0]?.id ?? ''
  );
  const [draft, setDraft] = useState('');
  const [boardPeriod, setBoardPeriod] = useState<'week' | 'all'>('week');

  useEffect(() => {
    if (initialChatFriendId) {
      setActiveFriendId(initialChatFriendId);
    }
  }, [initialChatFriendId]);

  const venueMap = new Map(venues.map((v) => [v.id, v]));
  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const unreadMsgCount = threads.reduce((sum, t) => sum + t.unread, 0);

  // Weekly leaderboard including user
  const leaderboard = [
    ...friends.map((f) => ({
      id: f.id,
      name: f.name,
      initials: f.initials,
      color: f.color,
      avatar: f.avatar,
      coins: boardPeriod === 'week' ? f.weeklyCoins : f.weeklyCoins * 6 + 140,
      streak: f.streakWeeks,
      isMe: false,
    })),
    {
      id: 'me',
      name: `${profile.name} (Sen)`,
      initials: profile.initials,
      color: '#C25300',
      avatar: profile.avatar,
      coins:
        boardPeriod === 'week'
          ? Math.round(profile.coins * 0.42)
          : profile.coins + 420,
      streak: profile.streakWeeks,
      isMe: true,
    },
  ].sort((a, b) => b.coins - a.coins);

  const activeThread = threads.find((t) => t.friendId === activeFriendId);
  const activeFriend = friends.find((f) => f.id === activeFriendId);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned || !activeFriendId) return;
    onSendMessage(activeFriendId, cleaned, false);
    setDraft('');
  };

  return (
    <div className="space-y-4">
      {/* Sub-navigation */}
      <div className="flex items-center gap-1 p-1 bg-[var(--surface-low)] border border-[var(--outline-variant)] rounded-[14px] overflow-x-auto no-scrollbar">
        {(
          [
            { id: 'leaderboard', label: 'Liderlik', icon: Trophy },
            {
              id: 'messages',
              label: unreadMsgCount > 0 ? `Sohbet (${unreadMsgCount})` : 'Sohbet',
              icon: MessageSquare,
            },
            {
              id: 'notifications',
              label: unreadNotifCount > 0 ? `Bildirim (${unreadNotifCount})` : 'Bildirim',
              icon: Bell,
            },
            { id: 'radar', label: 'Radar & Ekip', icon: Radar },
          ] as { id: SocialSubTab; label: string; icon: typeof Trophy }[]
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

      {/* Leaderboard Tab */}
      {subTab === 'leaderboard' && (
        <div className="space-y-3">
          {/* Quick Banners to Quests & Gold Shop */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenQuests}
              className="rounded-[14px] bg-[#C25300] text-white p-3 text-left cursor-pointer hover:bg-[#9A4100]"
            >
              <div className="font-display font-bold text-xs">Haftalık Görevler</div>
              <div className="text-[11px] text-[#FEB700] font-bold mt-0.5">+Altın kazan →</div>
            </button>
            <button
              type="button"
              onClick={onOpenShop}
              className="rounded-[14px] bg-[#251913] text-white p-3 text-left cursor-pointer hover:opacity-95"
            >
              <div className="font-display font-bold text-xs">Altın Dükkânı</div>
              <div className="text-[11px] text-[#FEB700] font-bold mt-0.5">Çerçeve & güç →</div>
            </button>
          </div>

          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[var(--outline-variant)] flex items-center justify-between gap-2">
              <h2 className="font-display font-extrabold text-base text-[var(--text-main)]">
                Liderlik Sıralaması
              </h2>
              <div className="flex items-center gap-1 p-0.5 rounded-full bg-[var(--surface-low)]">
                <button
                  type="button"
                  onClick={() => setBoardPeriod('week')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                    boardPeriod === 'week'
                      ? 'bg-[#C25300] text-white'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Bu Hafta
                </button>
                <button
                  type="button"
                  onClick={() => setBoardPeriod('all')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                    boardPeriod === 'all'
                      ? 'bg-[#C25300] text-white'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Toplam
                </button>
              </div>
            </div>

            {/* Top 3 Podium */}
            {leaderboard.length >= 3 && (
              <div className="grid grid-cols-3 gap-2 px-4 py-3.5 bg-[#FFF8F3] dark:bg-[#2B1F18] border-b border-[var(--outline-variant)] text-center">
                {[1, 0, 2].map((rankIdx) => {
                  const row = leaderboard[rankIdx];
                  return (
                    <div key={row.id} className={`flex flex-col items-center gap-1 ${rankIdx === 0 ? '-mt-1' : 'mt-2'}`}>
                      <span className="font-mono-num text-[11px] font-extrabold text-[#C25300] dark:text-[#FEB700]">
                        #{rankIdx + 1}
                      </span>
                      <Avatar
                        src={row.avatar}
                        initials={row.initials}
                        color={row.color}
                        alt={row.name}
                        size={rankIdx === 0 ? 'lg' : 'md'}
                        isMayor={rankIdx === 0}
                      />
                      <span className="text-[11px] font-bold truncate max-w-full">
                        {row.name.split(' ')[0]}
                      </span>
                      <span className="font-mono-num text-[10px] font-bold text-[#7C5800] dark:text-[#FFDB9D]">
                        {row.coins}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

          <div className="divide-y divide-[var(--outline-variant)]">
            {leaderboard.map((row, idx) => (
              <div
                key={row.id}
                className={`flex items-center justify-between gap-3 px-4 py-3.5 ${
                  row.isMe ? 'bg-[#FFF1EB] dark:bg-[#342721]' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 font-mono-num text-sm font-bold text-center shrink-0 ${
                      idx === 0
                        ? 'text-[#FFB800]'
                        : idx === 1
                        ? 'text-[var(--text-main)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    #{idx + 1}
                  </span>
                  {row.isMe ? (
                    <Avatar
                      src={row.avatar}
                      initials={row.initials}
                      color={row.color}
                      alt={row.name}
                      size="md"
                      isMayor={idx === 0}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenFriendProfile(row.id)}
                      className="shrink-0 cursor-pointer transition-transform active:scale-95"
                      aria-label={`${row.name} profilini aç`}
                    >
                      <Avatar
                        src={row.avatar}
                        initials={row.initials}
                        color={row.color}
                        alt={row.name}
                        size="md"
                        isMayor={idx === 0}
                      />
                    </button>
                  )}
                  <div className="min-w-0">
                    {row.isMe ? (
                      <div className="text-sm font-bold text-[var(--text-main)] truncate flex items-center gap-1.5">
                        {row.name}
                        {idx === 0 && <Crown className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenFriendProfile(row.id)}
                        className="text-sm font-bold text-[var(--text-main)] hover:text-[#C25300] dark:hover:text-[#FFB691] hover:underline truncate flex items-center gap-1.5 cursor-pointer text-left"
                      >
                        {row.name}
                        {idx === 0 && <Crown className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />}
                      </button>
                    )}
                    <div className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                      <Flame className="w-3 h-3 text-[#FF9F1C]" />
                      <span className="font-mono-num">{row.streak}</span> hafta seri
                    </div>
                  </div>
                </div>
                <div className="font-mono-num text-sm font-bold text-[#7C5800] dark:text-[#FFDB9D] flex items-center gap-1 shrink-0">
                  <Coins className="w-4 h-4 text-[#FFB800]" />
                  {row.coins}
                </div>
              </div>
            ))}
          </div>
        </section>
        </div>
      )}

      {/* Messages Tab */}
      {subTab === 'messages' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Friend list */}
          <div className="md:col-span-5 bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] overflow-hidden">
            <div className="px-4 py-3 border-b border-[var(--outline-variant)] font-display font-bold text-sm text-[var(--text-main)]">
              Arkadaş Sohbetleri
            </div>
            <div className="divide-y divide-[var(--outline-variant)]">
              {friends.slice(0, 4).map((f) => {
                const th = threads.find((t) => t.friendId === f.id);
                const last = th?.messages[th.messages.length - 1];
                const selected = activeFriendId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setActiveFriendId(f.id);
                      onMarkThreadRead(f.id);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#FFF1EB] dark:bg-[#342721]'
                        : 'hover:bg-[var(--surface-low)]'
                    }`}
                  >
                    <Avatar initials={f.initials} color={f.color} alt={f.name} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[var(--text-main)] truncate">
                          {f.name}
                        </span>
                        {th && th.unread > 0 && (
                          <span className="w-5 h-5 rounded-full bg-[#C25300] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                            {th.unread}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {last ? last.text : f.statusNote}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat Thread */}
          <div className="md:col-span-7 bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] flex flex-col h-[420px]">
            {activeFriend && (
              <>
                <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-[var(--outline-variant)]">
                  <button
                    type="button"
                    onClick={() => onOpenFriendProfile(activeFriend.id)}
                    className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
                  >
                    <Avatar
                      initials={activeFriend.initials}
                      color={activeFriend.color}
                      alt={activeFriend.name}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[var(--text-main)] group-hover:text-[#C25300] dark:group-hover:text-[#FFB691] truncate">
                        {activeFriend.name}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] truncate">
                        {activeFriend.sharedTaste}
                      </div>
                    </div>
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenFullChat(activeFriend.id)}
                      aria-label="Tam ekran sohbet"
                      title="Tam ekran sohbet"
                      className="w-9 h-9 rounded-full bg-[var(--surface-low)] hover:bg-[var(--surface)] text-[var(--text-main)] inline-flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSendMessage(activeFriend.id, 'Sana bir filtre kahve ısmarladım!', true)
                      }
                      className="min-h-[38px] px-3 rounded-full bg-[#FFB800]/25 hover:bg-[#FFB800]/40 text-[#7C5800] dark:text-[#FFDB9D] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      title="15 altın"
                    >
                      <Coffee className="w-3.5 h-3.5" />
                      Kahve Gönder
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {(activeThread?.messages ?? []).length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)] text-center py-8">
                      İlk mesajı gönderip buluşma planı yapabilirsin.
                    </p>
                  ) : (
                    activeThread?.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[82%] px-3.5 py-2.5 rounded-[16px] text-sm ${
                            msg.treatSent
                              ? 'bg-[#FFB800] text-[#412D00] font-bold'
                              : msg.sender === 'me'
                              ? 'bg-[#C25300] text-white'
                              : 'bg-[var(--surface-low)] text-[var(--text-main)]'
                          }`}
                        >
                          <p className="leading-relaxed">{msg.text}</p>
                          <span className="block text-[10px] opacity-75 mt-1">
                            {formatRelativeTime(msg.createdAt)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleSend}
                  className="flex items-center gap-2 p-3 border-t border-[var(--outline-variant)]"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Mesaj yaz..."
                    className="flex-1 min-w-0 h-11 px-4 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    aria-label="Gönder"
                    className="w-11 h-11 rounded-full bg-[#C25300] hover:bg-[#9A4100] disabled:opacity-40 text-white flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {subTab === 'notifications' && (
        <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] overflow-hidden">
          <div className="px-4 py-3.5 border-b border-[var(--outline-variant)] flex items-center justify-between gap-2">
            <h2 className="font-display font-extrabold text-base text-[var(--text-main)]">
              Bildirimler ve İstekler
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenNotificationsScreen}
                className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline cursor-pointer"
              >
                Tam ekran →
              </button>
              {unreadNotifCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkNotificationsRead}
                  className="text-xs font-bold text-[var(--primary)] hover:underline cursor-pointer"
                >
                  Tümünü okundu yap
                </button>
              )}
            </div>
          </div>

          <div className="divide-y divide-[var(--outline-variant)]">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`px-4 py-3.5 flex items-start justify-between gap-3 ${
                  n.read ? '' : 'bg-[#FFF1EB]/70 dark:bg-[#342721]/70'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm text-[var(--text-main)] leading-snug">
                    <strong>{n.actorName}</strong> {n.text}
                  </p>
                  <span className="text-xs text-[var(--text-muted)] mt-1 block">
                    {formatRelativeTime(n.createdAt)}
                  </span>
                </div>
                {n.type === 'wave' && !n.actionAccepted && (
                  <button
                    type="button"
                    onClick={() => onAcceptWave(n.id)}
                    className="min-h-[36px] px-3 rounded-full bg-[#C25300] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Karşılık Ver
                  </button>
                )}
                {n.type === 'wave' && n.actionAccepted && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-muted)] shrink-0">
                    <Check className="w-3.5 h-3.5" />
                    Selamlandı
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Nearby Radar & Night Routes Tab */}
      {subTab === 'radar' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onOpenMicroMeetups}
              className="w-full text-left bg-[#C25300] text-white rounded-[16px] p-4 flex items-center justify-between gap-2 cursor-pointer hover:bg-[#9A4100] transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[#FEB700] text-[#6B4B00] flex items-center justify-center shrink-0">
                  <Zap className="w-4.5 h-4.5 fill-current" />
                </span>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-white truncate">
                    Mikro Buluşmalar
                  </div>
                  <div className="text-[11px] text-white/90 truncate">
                    Anlık davet aç veya katıl
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[#FEB700] shrink-0">→</span>
            </button>

            <button
              type="button"
              onClick={onOpenCityEvents}
              className="w-full text-left bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 flex items-center justify-between gap-2 cursor-pointer hover:border-[#FF9F1C] transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[var(--surface)] text-[var(--primary)] flex items-center justify-center shrink-0">
                  <Calendar className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-[var(--text-main)] truncate">
                    Şehirde Bu Akşam
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] truncate">
                    Mini etkinlikler (+20 altın)
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[var(--primary)] shrink-0">→</span>
            </button>

            <button
              type="button"
              onClick={onOpenPlans}
              className="w-full text-left bg-[#FEB700] text-[#5B4000] rounded-[16px] p-4 flex items-center justify-between gap-2 cursor-pointer"
            >
              <div className="font-display font-bold text-sm">Planlar & Çağrılar</div>
              <span className="text-xs font-bold shrink-0">→</span>
            </button>

            <button
              type="button"
              onClick={onOpenSquadNight}
              className="w-full text-left bg-[#251913] text-white rounded-[16px] p-4 flex items-center justify-between gap-2 cursor-pointer"
            >
              <div className="font-display font-bold text-sm">Ekip Kur & Gece Rotası</div>
              <span className="text-xs font-bold text-[#FEB700] shrink-0">+50 →</span>
            </button>
          </div>

          <section className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[var(--outline-variant)]">
              <h2 className="font-display font-extrabold text-base text-[var(--text-main)]">
                Yakındaki Arkadaşlar
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Aynı civarda olanlara hızlıca el salla ve ortak zevkleri keşfet.
              </p>
            </div>
            <div className="divide-y divide-[var(--outline-variant)]">
              {friends
                .filter((f) => f.isOnlineNearby)
                .map((f) => {
                  const lastVenue = venueMap.get(f.lastVenueId);
                  return (
                    <div
                      key={f.id}
                      className="px-4 py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onOpenFriendProfile(f.id)}
                          className="shrink-0 cursor-pointer transition-transform active:scale-95"
                          aria-label={`${f.name} profilini aç`}
                        >
                          <Avatar
                            initials={f.initials}
                            color={f.color}
                            alt={f.name}
                            size="md"
                          />
                        </button>
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onOpenFriendProfile(f.id)}
                            className="text-sm font-bold text-[var(--text-main)] hover:text-[#C25300] dark:hover:text-[#FFB691] hover:underline truncate block cursor-pointer text-left"
                          >
                            {f.name} · <span className="font-mono-num text-xs text-[var(--text-muted)]">{f.distanceLabel}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => lastVenue && onOpenVenue(lastVenue.id)}
                            className="text-xs text-[#00609B] dark:text-[#9BCBFF] hover:underline truncate block cursor-pointer"
                          >
                            {lastVenue?.name ?? 'Yakında'}
                          </button>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {f.sharedTaste}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onWaveFriend(f.id)}
                        className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                          f.wavedToday
                            ? 'bg-[var(--surface)] text-[var(--text-muted)]'
                            : 'bg-[#FF9F1C] text-[#251913] hover:bg-[#FFB800]'
                        }`}
                      >
                        <Hand className="w-3.5 h-3.5" />
                        {f.wavedToday ? 'Selamlandı' : 'El Salla'}
                      </button>
                    </div>
                  );
                })}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display font-extrabold text-base text-[var(--text-main)] flex items-center gap-1.5 px-1">
              <Route className="w-4 h-4 text-[var(--primary)]" />
              Ekip Kur ve Gece Rotası
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {nightRoutes.map((route) => (
                <div
                  key={route.id}
                  className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-3"
                >
                  <div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {route.timeLabel} · Düzenleyen: {route.hostName}
                    </div>
                    <h3 className="font-display font-bold text-base text-[var(--text-main)] mt-1">
                      {route.title}
                    </h3>
                  </div>

                  <div className="space-y-1">
                    {route.venueIds.map((vid, idx) => {
                      const v = venueMap.get(vid);
                      if (!v) return null;
                      return (
                        <button
                          key={vid}
                          type="button"
                          onClick={() => onOpenVenue(vid)}
                          className="block text-left text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline cursor-pointer"
                        >
                          {idx + 1}. {v.name} ({v.district})
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--outline-variant)]">
                    <span className="text-xs text-[var(--text-muted)]">
                      <span className="font-mono-num">{route.members.length}</span> kişi
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleRouteJoin(route.id)}
                      className={`min-h-[38px] px-4 rounded-full text-xs font-bold cursor-pointer ${
                        route.joined
                          ? 'bg-[var(--surface)] text-[var(--text-main)]'
                          : 'bg-[#C25300] text-white hover:bg-[#9A4100]'
                      }`}
                    >
                      {route.joined ? 'Ekiptesin' : 'Ekibe Katıl'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
