import { useState } from 'react';
import { Send, X } from 'lucide-react';
import { CheckIn, Venue } from '../types/swarm';
import { formatRelativeTime } from '../utils/storage';
import { Avatar } from './Avatar';

interface CommentsSheetProps {
  checkIn: CheckIn;
  venue?: Venue;
  onClose: () => void;
  onAddComment: (checkInId: string, text: string) => void;
}

export function CommentsSheet({
  checkIn,
  venue,
  onClose,
  onAddComment,
}: CommentsSheetProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned) return;
    onAddComment(checkIn.id, cleaned);
    setText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[85vh] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-t-[28px] sm:rounded-[20px] flex flex-col animate-surface-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 rounded-full bg-[var(--outline-variant)] mx-auto mt-3 sm:hidden" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--outline-variant)]">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base text-[var(--text-main)] truncate">
              Yorumlar
            </h3>
            <p className="text-xs text-[var(--text-muted)] truncate">
              {checkIn.authorName} · {venue?.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <div className="p-3.5 rounded-[14px] bg-[var(--surface-low)]">
            <p className="text-sm text-[var(--text-main)]">{checkIn.note}</p>
            <span className="block text-xs text-[var(--text-muted)] mt-1">
              {formatRelativeTime(checkIn.createdAt)}
            </span>
          </div>

          {checkIn.comments.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)] text-center py-6">
              İlk yorumu sen bırak.
            </p>
          ) : (
            <div className="space-y-3">
              {checkIn.comments.map((cm) => (
                <div key={cm.id} className="flex items-start gap-3">
                  <Avatar
                    initials={cm.authorInitials}
                    color={cm.authorColor}
                    alt={cm.authorName}
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--text-main)] truncate">
                        {cm.authorName}
                      </span>
                      <span className="text-xs text-[var(--text-muted)] shrink-0">
                        {formatRelativeTime(cm.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-main)] mt-0.5 leading-relaxed">
                      {cm.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 p-4 border-t border-[var(--outline-variant)] pb-safe"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Bir yorum yaz..."
            className="flex-1 min-w-0 h-11 px-4 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] placeholder:text-[var(--outline)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="h-11 px-4 rounded-full bg-[#C25300] hover:bg-[#9A4100] disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Gönder
          </button>
        </form>
      </div>
    </div>
  );
}
