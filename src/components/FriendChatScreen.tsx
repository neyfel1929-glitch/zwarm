import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Coffee, Send, User } from 'lucide-react';
import { ChatMessage, Friend, Venue } from '../types/swarm';
import { formatRelativeTime } from '../utils/storage';
import { Avatar } from './Avatar';

interface FriendChatScreenProps {
  friend: Friend;
  venue?: Venue;
  messages: ChatMessage[];
  onBack: () => void;
  onOpenProfile: (friendId: string) => void;
  onSendMessage: (friendId: string, text: string, sendTreat?: boolean) => void;
}

export function FriendChatScreen({
  friend,
  venue,
  messages,
  onBack,
  onOpenProfile,
  onSendMessage,
}: FriendChatScreenProps) {
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const firstName = friend.name.split(' ')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onSendMessage(friend.id, cleaned, false);
    setDraft('');
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col relative pb-20">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-[#C25300] text-[#FFFBFF] px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#9A4100] text-white hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenProfile(friend.id)}
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
            >
              <div className="shrink-0">
                <Avatar
                  src={friend.avatar}
                  initials={friend.initials}
                  color={friend.color}
                  alt={friend.name}
                  size="sm"
                  frame="gold"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <h1 className="font-display font-bold text-[16px] leading-[22px] text-white truncate">
                  {friend.name}
                </h1>
                <span className="text-xs text-white/90 truncate">
                  {venue ? `${venue.name} • ${friend.distanceLabel}` : friend.sharedTaste}
                </span>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenProfile(friend.id)}
            aria-label="Profili gör"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#9A4100] text-white hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
          >
            <User className="w-5 h-5" />
          </button>
        </header>

        {/* Chat Messages */}
        <main className="flex-1 flex flex-col gap-2.5 px-4 pt-4">
          <div className="self-center px-3 py-1 rounded-full bg-[var(--surface)] text-[var(--text-muted)] text-xs font-bold">
            Bugün • {venue?.district ?? 'İstanbul'}
          </div>

          {messages.length === 0 ? (
            <div className="self-center my-8 text-center px-6">
              <p className="font-display font-bold text-sm text-[var(--text-main)]">
                Henüz mesaj yok
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {firstName} ile buluşma planı yapmak için ilk mesajı gönder veya bir kahve ısmarla.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMe = msg.sender === 'me';
              return (
                <div
                  key={msg.id}
                  className={`max-w-[82%] rounded-[16px] px-3.5 py-2.5 flex flex-col gap-1 ${
                    msg.treatSent
                      ? 'self-end bg-[#FFB800] text-[#412D00] font-bold'
                      : isMe
                      ? 'self-end bg-[#C25300] text-white'
                      : 'self-start bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)]'
                  }`}
                >
                  <p className="text-[14px] leading-[20px]">{msg.text}</p>
                  <span
                    className={`font-mono-num text-[11px] font-semibold tabular-nums self-end ${
                      msg.treatSent
                        ? 'text-[#412D00]/80'
                        : isMe
                        ? 'text-white/90'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {formatRelativeTime(msg.createdAt)}
                  </span>
                </div>
              );
            })
          )}
          <div ref={endRef} />
        </main>

        {/* Message Composer Bar */}
        <form
          onSubmit={handleSubmit}
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] sm:max-w-[540px] bg-[var(--surface-lowest)] border-t border-[var(--outline-variant)] px-4 py-2.5 pb-safe flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() =>
              onSendMessage(friend.id, 'Sana bir filtre kahve ısmarladım!', true)
            }
            aria-label="Kahve ikram et (15 altın)"
            title="Kahve ikram et (15 altın)"
            className="w-10 h-10 rounded-full bg-[#FFB800]/25 hover:bg-[#FFB800]/45 text-[#7C5800] dark:text-[#FFDB9D] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <Coffee className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`${firstName}'e mesaj yaz...`}
            className="flex-1 min-w-0 h-10 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] px-4 text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
          />

          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Mesaj gönder"
            className="w-10 h-10 rounded-full bg-[#C25300] hover:bg-[#9A4100] disabled:opacity-45 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
