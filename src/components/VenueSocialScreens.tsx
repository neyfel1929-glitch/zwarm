import { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Coffee,
  Dices,
  EyeOff,
  Flame,
  Hand,
  Heart,
  MessageCircle,
  MessageSquarePlus,
  Music2,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
} from 'lucide-react';
import { Friend, Venue } from '../types/swarm';
import { Avatar } from './Avatar';
import { VenueImage } from './VenueImage';

/* ============================================================================
 * 27_689053a0.html — Mekân Canlı Enerjisi ve Hikâyeler
 * ============================================================================ */
interface VenuePulseScreenProps {
  venue: Venue;
  friends: Friend[];
  onBack: () => void;
  onOpenMoment: (venueId: string) => void;
  onOpenWall: (venueId: string) => void;
  onOpenRadar: (venueId: string) => void;
  onNotify: (msg: string) => void;
}

export function VenuePulseScreen({
  venue,
  friends,
  onBack,
  onOpenMoment,
  onOpenWall,
  onOpenRadar,
  onNotify,
}: VenuePulseScreenProps) {
  const [crowdVote, setCrowdVote] = useState<'sakin' | 'canli' | 'dolu'>('canli');
  const [musicVote, setMusicVote] = useState<'hafif' | 'orta' | 'yuksek'>('hafif');
  const [wifiVote, setWifiVote] = useState<'harika' | 'sinirli'>('harika');

  const stories = [
    { id: 's1', name: friends[0]?.name.split(' ')[0] ?? 'Selin', tag: 'Kahve', img: venue.image },
    { id: 's2', name: friends[1]?.name.split(' ')[0] ?? 'Emre', tag: 'Pencere', img: venue.image },
    { id: 's3', name: friends[2]?.name.split(' ')[0] ?? 'Mert', tag: 'Müzik', img: venue.image },
  ];

  const handleVote = (label: string) => {
    onNotify(`Canlı nabız oyun kaydedildi: ${label} (+5 Altın)`);
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-lg leading-tight truncate">
              Canlı Enerji & Hikâyeler
            </h1>
            <p className="text-[11px] text-white/85 truncate">{venue.name}</p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Energy Meter */}
          <section className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#FF9F1C]" />
                <span className="font-display font-extrabold text-sm">
                  Şu Anki Enerji Seviyesi
                </span>
              </div>
              <span className="font-mono-num text-sm font-extrabold text-[#C25300] dark:text-[#FFB691]">
                %{venue.energyLevel}
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[var(--surface-low)] overflow-hidden">
              <div
                style={{ width: `${venue.energyLevel}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#FEB700] to-[#C25300]"
              />
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Son 30 dakikada 9 yeni nabız oyu ve 3 anlık kare paylaşıldı.
            </p>
          </section>

          {/* 24h Stories */}
          <section className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-bold text-[var(--text-muted)] tracking-wide">
                24 SAATLİK HİKÂYELER
              </h2>
              <button
                type="button"
                onClick={() => onOpenMoment(venue.id)}
                className="text-xs font-bold text-[#C25300] dark:text-[#FFB691] inline-flex items-center gap-1 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" />
                Anlık Kare Ekle
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {stories.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onOpenMoment(venue.id)}
                  className="relative h-36 rounded-[16px] overflow-hidden border-2 border-[#C25300]/70 text-left cursor-pointer group"
                >
                  <VenueImage
                    src={st.img}
                    category={venue.category}
                    alt={st.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 p-2 flex flex-col justify-between">
                    <span className="self-start px-2 py-0.5 rounded-full bg-black/50 text-white text-[10px] font-bold">
                      {st.tag}
                    </span>
                    <span className="text-xs font-bold text-white truncate">
                      {st.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Live Pulse Voting */}
          <section className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-4">
            <h2 className="font-display font-extrabold text-sm">
              Mekân Nabzını Oyla
            </h2>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Doluluk
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['sakin', 'canli', 'dolu'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setCrowdVote(opt);
                      handleVote(opt === 'sakin' ? 'Sakin' : opt === 'canli' ? 'Canlı' : 'Çok Dolu');
                    }}
                    className={`min-h-9 rounded-full text-xs font-bold cursor-pointer ${
                      crowdVote === opt
                        ? 'bg-[#C25300] text-white'
                        : 'bg-[var(--surface-low)] text-[var(--text-main)]'
                    }`}
                  >
                    {opt === 'sakin' ? 'Sakin' : opt === 'canli' ? 'Canlı' : 'Dolu'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                <Music2 className="w-3.5 h-3.5" /> Müzik Seviyesi
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['hafif', 'orta', 'yuksek'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setMusicVote(opt);
                      handleVote(opt === 'hafif' ? 'Hafif' : opt === 'orta' ? 'Orta' : 'Yüksek');
                    }}
                    className={`min-h-9 rounded-full text-xs font-bold cursor-pointer ${
                      musicVote === opt
                        ? 'bg-[#00609B] text-white'
                        : 'bg-[var(--surface-low)] text-[var(--text-main)]'
                    }`}
                  >
                    {opt === 'hafif' ? 'Hafif' : opt === 'orta' ? 'Orta' : 'Yüksek'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5" /> Priz & Wi-Fi
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(['harika', 'sinirli'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setWifiVote(opt);
                      handleVote(opt === 'harika' ? 'Priz & Wi-Fi Harika' : 'Priz Sınırlı');
                    }}
                    className={`min-h-9 rounded-full text-xs font-bold cursor-pointer ${
                      wifiVote === opt
                        ? 'bg-[#FEB700] text-[#5B4000]'
                        : 'bg-[var(--surface-low)] text-[var(--text-main)]'
                    }`}
                  >
                    {opt === 'harika' ? 'Harika & Hızlı' : 'Priz Sınırlı'}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Navigation shortcuts */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenWall(venue.id)}
              className="min-h-11 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-xs font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#C25300] dark:text-[#FFB691]" />
              Mekân Duvarı
            </button>
            <button
              type="button"
              onClick={() => onOpenRadar(venue.id)}
              className="min-h-11 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-xs font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Radio className="w-4 h-4 text-[#00609B] dark:text-[#9BCBFF]" />
              Tanışma Radarı
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 28_e193c7a8.html — Mekân Duvarı ve Anketler
 * ============================================================================ */
interface WallPost {
  id: string;
  author: string;
  anonymous: boolean;
  text: string;
  likes: number;
  liked: boolean;
  time: string;
}

interface VenueWallScreenProps {
  venue: Venue;
  onBack: () => void;
  onVotePoll: (venueId: string, optionId: string) => void;
  onNotify: (msg: string) => void;
}

export function VenueWallScreen({
  venue,
  onBack,
  onVotePoll,
  onNotify,
}: VenueWallScreenProps) {
  const [question, setQuestion] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [posts, setPosts] = useState<WallPost[]>([
    {
      id: 'wp1',
      author: 'Anonim Kâşif',
      anonymous: true,
      text: 'Arka bahçede boş iki kişilik masa var mı? Laptop ile geliyorum.',
      likes: 7,
      liked: false,
      time: '12 dk önce',
    },
    {
      id: 'wp2',
      author: 'Selin Demir',
      anonymous: false,
      text: 'Bugünkü V60 Etiyopya kavrumu şahane olmuş, mutlaka deneyin!',
      likes: 14,
      liked: true,
      time: '45 dk önce',
    },
  ]);

  const poll = venue.poll ?? {
    id: `fallback-${venue.id}`,
    question: 'Bugün burada en çok ne tercih ediliyor?',
    options: [
      { id: 'o1', label: 'Soğuk Filtre', votes: 18 },
      { id: 'o2', label: 'Cortado', votes: 11 },
      { id: 'o3', label: 'Matcha Latte', votes: 9 },
    ],
  };
  const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0) || 1;

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setPosts((prev) => [
      {
        id: `wp-${Date.now()}`,
        author: anonymous ? 'Anonim' : 'Sen',
        anonymous,
        text: question.trim(),
        likes: 1,
        liked: true,
        time: 'Az önce',
      },
      ...prev,
    ]);
    setQuestion('');
    onNotify('Sorun mekân duvarına asıldı!');
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-lg leading-tight truncate">
              Mekân Duvarı & Anketler
            </h1>
            <p className="text-[11px] text-white/85 truncate">{venue.name}</p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {/* Post composer */}
          <form
            onSubmit={handlePost}
            className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
          >
            <textarea
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="İçeridekilere bir soru sor veya not bırak..."
              className="w-full p-3 rounded-[12px] bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] resize-none focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
            />
            <div className="flex items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#C25300]"
                />
                Anonim paylaş
              </label>
              <button
                type="submit"
                className="min-h-9 px-4 rounded-full bg-[#C25300] text-white text-xs font-bold cursor-pointer"
              >
                Duvara As
              </button>
            </div>
          </form>

          {/* Live Poll */}
          <section className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#00609B] dark:text-[#9BCBFF] tracking-wide">
                CANLI ANKET
              </span>
              <span className="text-[11px] text-[var(--text-muted)] font-mono-num">
                {totalVotes} oy
              </span>
            </div>
            <h2 className="font-display font-extrabold text-sm text-[var(--text-main)]">
              {poll.question}
            </h2>
            <div className="space-y-2">
              {poll.options.map((opt) => {
                const pct = Math.round((opt.votes / totalVotes) * 100);
                const selected = venue.poll?.votedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onVotePoll(venue.id, opt.id);
                      onNotify(`Oyun kaydedildi: ${opt.label}`);
                    }}
                    className={`relative w-full overflow-hidden rounded-[12px] border p-3 text-left cursor-pointer ${
                      selected
                        ? 'border-[#C25300] bg-[#FFF1EB] dark:bg-[#342721]'
                        : 'border-[var(--outline-variant)] bg-[var(--surface-low)]'
                    }`}
                  >
                    <div
                      style={{ width: `${pct}%` }}
                      className="absolute inset-y-0 left-0 bg-[#FEB700]/25"
                    />
                    <div className="relative flex items-center justify-between text-xs font-bold">
                      <span>{opt.label}</span>
                      <span className="font-mono-num">%{pct}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Wall Posts */}
          <section className="space-y-2.5">
            <h2 className="text-xs font-bold text-[var(--text-muted)] px-1 tracking-wide">
              DUVARDAKİLER ({posts.length})
            </h2>
            {posts.map((p) => (
              <article
                key={p.id}
                className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-display font-bold text-[var(--text-main)]">
                    {p.author}
                  </span>
                  <span className="text-[var(--text-muted)]">{p.time}</span>
                </div>
                <p className="text-sm text-[var(--text-main)] leading-snug">{p.text}</p>
                <button
                  type="button"
                  onClick={() =>
                    setPosts((prev) =>
                      prev.map((item) =>
                        item.id === p.id
                          ? {
                              ...item,
                              liked: !item.liked,
                              likes: Math.max(0, item.likes + (item.liked ? -1 : 1)),
                            }
                          : item
                      )
                    )
                  }
                  className={`inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                    p.liked ? 'text-[#C25300] dark:text-[#FFB691]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${p.liked ? 'fill-current' : ''}`} />
                  {p.likes}
                </button>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 30_7099fc0e.html — Mekân İçi Canlı Oda
 * ============================================================================ */
interface VenueLoungeScreenProps {
  venue: Venue;
  friends: Friend[];
  onBack: () => void;
  onOpenRadar: (venueId: string) => void;
  onOpenMeetups: () => void;
  onOpenWave: (friendId: string, venueId: string) => void;
}

export function VenueLoungeScreen({
  venue,
  friends,
  onBack,
  onOpenRadar,
  onOpenMeetups,
  onOpenWave,
}: VenueLoungeScreenProps) {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'lm1',
      sender: friends[0]?.name.split(' ')[0] ?? 'Selin',
      isMe: false,
      text: 'Pencere kenarında prizli iki masa boşaldı, isteyen geçsin!',
      time: '14:12',
    },
    {
      id: 'lm2',
      sender: friends[1]?.name.split(' ')[0] ?? 'Emre',
      isMe: false,
      text: 'Teşekkürler, birazdan kahve alıp geliyorum.',
      time: '14:15',
    },
  ]);

  const sendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const now = new Date();
    setMessages((prev) => [
      ...prev,
      {
        id: `lm-${Date.now()}`,
        sender: 'Sen',
        isMe: true,
        text: text.trim(),
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      },
    ]);
    setText('');
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-base leading-tight truncate">
                Canlı Oda • {venue.name}
              </h1>
              <p className="text-[11px] text-white/85">
                24 saat sonra sıfırlanır • 14 kişi çevrimiçi
              </p>
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
        </header>

        {/* Quick actions strip */}
        <div className="px-4 py-2.5 bg-[var(--surface-lowest)] border-b border-[var(--outline-variant)] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => onOpenRadar(venue.id)}
            className="shrink-0 px-3 min-h-8 rounded-full bg-[#E6F2FA] dark:bg-[#193042] text-[#00609B] dark:text-[#9BCBFF] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Radio className="w-3.5 h-3.5" /> Tanışma Radarı
          </button>
          <button
            type="button"
            onClick={onOpenMeetups}
            className="shrink-0 px-3 min-h-8 rounded-full bg-[#FFF1EB] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFB691] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" /> Mikro Buluşma
          </button>
          {friends[0] && (
            <button
              type="button"
              onClick={() => onOpenWave(friends[0].id, venue.id)}
              className="shrink-0 px-3 min-h-8 rounded-full bg-[var(--surface-low)] text-[var(--text-main)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Hand className="w-3.5 h-3.5" /> El Salla
            </button>
          )}
        </div>

        <main className="flex-1 p-4 space-y-3 overflow-y-auto">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.isMe ? 'items-end' : 'items-start'}`}
            >
              {!m.isMe && (
                <span className="text-[11px] font-bold text-[var(--text-muted)] mb-1 ml-1">
                  {m.sender}
                </span>
              )}
              <div
                className={`max-w-[82%] px-3.5 py-2.5 rounded-[16px] text-sm ${
                  m.isMe
                    ? 'bg-[#C25300] text-white rounded-br-sm'
                    : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)] rounded-bl-sm'
                }`}
              >
                <p>{m.text}</p>
                <span
                  className={`block text-[10px] mt-1 font-mono-num ${
                    m.isMe ? 'text-white/75 text-right' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {m.time}
                </span>
              </div>
            </div>
          ))}
        </main>

        <form
          onSubmit={sendMsg}
          className="sticky bottom-0 p-3 bg-[var(--surface-lowest)] border-t border-[var(--outline-variant)] flex items-center gap-2 pb-safe"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Canlı odaya yaz..."
            className="flex-1 h-11 px-4 rounded-full bg-[var(--surface-low)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
          />
          <button
            type="submit"
            aria-label="Gönder"
            className="w-11 h-11 rounded-full bg-[#C25300] text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

/* ============================================================================
 * 31_b54fb079.html — Mekân İçi Tanışma Radarı
 * ============================================================================ */
interface MeetRadarScreenProps {
  venue: Venue;
  friends: Friend[];
  ghostMode: boolean;
  onToggleGhost: () => void;
  onBack: () => void;
  onOpenSecretCrush: (venueId: string) => void;
  onOpenIcebreaker: (venueId: string) => void;
  onOpenWave: (friendId: string, venueId: string) => void;
  onOpenTreat: (friendId: string) => void;
  onOpenChat: (friendId: string) => void;
}

export function MeetRadarScreen({
  venue,
  friends,
  ghostMode,
  onToggleGhost,
  onBack,
  onOpenSecretCrush,
  onOpenIcebreaker,
  onOpenWave,
  onOpenTreat,
  onOpenChat,
}: MeetRadarScreenProps) {
  const [vibe, setVibe] = useState('Tümü');
  const vibes = ['Tümü', 'Kahve & Sohbet', 'Birlikte Çalışalım', 'Oyun'];
  const people = friends.map((f, idx) => ({
    ...f,
    vibeTag: vibes[(idx % 3) + 1],
    seatLabel: ['Pencere kenarı', 'Üst kat masa 4', 'Bahçe köşesi', 'Bar taburesi'][idx % 4],
  }));
  const filtered = vibe === 'Tümü' ? people : people.filter((p) => p.vibeTag === vibe);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center justify-between gap-2 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Geri dön"
              className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-base leading-tight truncate">
                Tanışma Radarı
              </h1>
              <p className="text-[11px] text-white/85 truncate">{venue.name}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleGhost}
            className={`px-3 min-h-8 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
              ghostMode ? 'bg-[#FEB700] text-[#5B4000]' : 'bg-white/20 text-white'
            }`}
          >
            <EyeOff className="w-3.5 h-3.5" />
            {ghostMode ? 'Hayalet Açık' : 'Görünür'}
          </button>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {ghostMode && (
            <div className="rounded-[14px] bg-[#FFF1EB] dark:bg-[#342721] border border-[#C25300]/30 p-3 text-xs font-bold text-[#9A4100] dark:text-[#FFB691]">
              Hayalet Modu açık: Bu mekânda kimse seni radarda göremez.
            </div>
          )}

          {/* Special Feature Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenSecretCrush(venue.id)}
              className="rounded-[16px] bg-gradient-to-br from-[#C25300] to-[#9A4100] text-white p-3.5 text-left space-y-1 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-[#FEB700]" />
              <div className="font-display font-bold text-sm">Gizli Kıvılcım</div>
              <div className="text-[11px] text-white/85">Karşılıklı beğeni eşleşmesi</div>
            </button>
            <button
              type="button"
              onClick={() => onOpenIcebreaker(venue.id)}
              className="rounded-[16px] bg-[#00609B] text-white p-3.5 text-left space-y-1 cursor-pointer"
            >
              <Dices className="w-5 h-5 text-[#FEB700]" />
              <div className="font-display font-bold text-sm">Buz Kırıcı Oyun</div>
              <div className="text-[11px] text-white/85">Sohbet başlatan sorular</div>
            </button>
          </div>

          {/* Vibe Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {vibes.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setVibe(item)}
                className={`shrink-0 px-3.5 min-h-8 rounded-full text-xs font-bold cursor-pointer ${
                  vibe === item
                    ? 'bg-[#251913] dark:bg-[#FFB691] text-white dark:text-[#251913]'
                    : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* People List */}
          <div className="space-y-3">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="rounded-[18px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar src={p.avatar} initials={p.initials} color={p.color} alt={p.name} size="md" />
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm truncate">{p.name}</div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">
                        {p.seatLabel}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FFEAE1] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFB691] text-[10px] font-bold shrink-0">
                    {p.vibeTag}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenWave(p.id, venue.id)}
                    className="min-h-9 rounded-full bg-[#C25300] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Hand className="w-3.5 h-3.5" /> El Salla
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenTreat(p.id)}
                    className="min-h-9 rounded-full bg-[#FFF1EB] dark:bg-[#342721] text-[#9A4100] dark:text-[#FFDB9D] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Coffee className="w-3.5 h-3.5" /> İkram
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChat(p.id)}
                    className="min-h-9 rounded-full bg-[var(--surface-low)] text-[var(--text-main)] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Mesaj
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 12_5552685c.html — El Salla ve Tanışma İsteği
 * ============================================================================ */
interface WaveRequestScreenProps {
  friend: Friend;
  venue?: Venue;
  onBack: () => void;
  onSendWave: (friendId: string, note: string) => void;
  onOpenChat: (friendId: string) => void;
}

export function WaveRequestScreen({
  friend,
  venue,
  onBack,
  onSendWave,
  onOpenChat,
}: WaveRequestScreenProps) {
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const starters = [
    'Aynı mekândayız, selam!',
    'Kahve önerin var mı?',
    'Çalışmaya mola verip sohbet edelim mi?',
  ];

  const handleSubmit = () => {
    onSendWave(friend.id, note.trim() || starters[0]);
    setSent(true);
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#C25300] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-[#9A4100] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-lg">El Salla & Tanışma</h1>
        </header>

        <main className="flex-1 p-4 space-y-4">
          {sent ? (
            <div className="rounded-[20px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-6 text-center space-y-4 mt-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FFEAE1] dark:bg-[#342721] flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-[#C25300] dark:text-[#FFB691]" />
              </div>
              <h2 className="font-display font-extrabold text-xl">
                Selamın İletildi!
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                {friend.name} isteğini kabul ederse sohbet kilidi açılacak.
              </p>
              <button
                type="button"
                onClick={() => onOpenChat(friend.id)}
                className="w-full min-h-11 rounded-full bg-[#C25300] text-white text-sm font-bold cursor-pointer"
              >
                Sohbete Geç
              </button>
            </div>
          ) : (
            <>
              <div className="rounded-[20px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-5 flex items-center gap-4">
                <Avatar src={friend.avatar} initials={friend.initials} color={friend.color} alt={friend.name} size="lg" />
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-lg truncate">{friend.name}</div>
                  <div className="text-xs text-[var(--text-muted)] truncate">
                    {venue ? `${venue.name} • ` : ''}
                    {friend.sharedTaste}
                  </div>
                </div>
              </div>

              <div className="rounded-[14px] bg-[#E6F2FA] dark:bg-[#193042] p-3 flex items-start gap-2.5 text-xs text-[#004A77] dark:text-[#9BCBFF]">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Güvenli tanışma: Karşı taraf kabul etmeden kesin konumun veya kişisel bilgin paylaşılmaz.
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-[var(--text-muted)] px-1">
                  HIZLI BUZ KIRICILAR
                </div>
                <div className="flex flex-wrap gap-2">
                  {starters.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setNote(s)}
                      className="px-3.5 min-h-9 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-xs font-bold text-[var(--text-main)] hover:border-[#C25300] cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Kısa ve samimi bir not ekle..."
                className="w-full p-3.5 rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm text-[var(--text-main)] resize-none focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
              />

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full min-h-12 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Hand className="w-4.5 h-4.5" />
                El Salla ve İstek Gönder
              </button>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 14_c4729efe.html — Gizli Beğeni ve Kıvılcım
 * ============================================================================ */
interface SecretCrushScreenProps {
  venue: Venue;
  friends: Friend[];
  onBack: () => void;
  onOpenChat: (friendId: string) => void;
  onOpenTreat: (friendId: string) => void;
}

export function SecretCrushScreen({
  venue,
  friends,
  onBack,
  onOpenChat,
  onOpenTreat,
}: SecretCrushScreenProps) {
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [matchedFriend, setMatchedFriend] = useState<Friend | null>(null);

  const handleSpark = (friend: Friend, idx: number) => {
    if (likedIds.includes(friend.id)) return;
    setLikedIds((prev) => [...prev, friend.id]);
    if (idx === 0 || idx === 1) {
      setMatchedFriend(friend);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#9A4100] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display font-bold text-lg leading-tight">
              Gizli Beğeni & Kıvılcım
            </h1>
            <p className="text-[11px] text-[#FEB700] font-bold">{venue.name}</p>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4">
          <section className="rounded-[20px] bg-gradient-to-br from-[#251913] to-[#5B270A] text-white p-5 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FEB700]">
              <Sparkles className="w-4 h-4" />2 Gizli Kıvılcımın Var
            </div>
            <p className="text-xs text-white/85 leading-relaxed">
              İkiniz de birbirinize gizli kıvılcım gönderirseniz eşleşme açılır. Karşılık yoksa kimse bilmez. 05:42 saat kaldı.
            </p>
          </section>

          {matchedFriend && (
            <section className="rounded-[20px] bg-[#FFEAE1] dark:bg-[#342721] border-2 border-[#C25300] p-5 space-y-3 animate-surface-enter">
              <div className="text-center space-y-1">
                <div className="font-display font-extrabold text-lg text-[#C25300] dark:text-[#FEB700]">
                  Karşılıklı Kıvılcım!
                </div>
                <p className="text-xs text-[var(--text-main)]">
                  {matchedFriend.name} de sana gizli kıvılcım gönderdi.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenChat(matchedFriend.id)}
                  className="min-h-10 rounded-full bg-[#C25300] text-white text-xs font-bold cursor-pointer"
                >
                  Sohbete Başla
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTreat(matchedFriend.id)}
                  className="min-h-10 rounded-full bg-[#FEB700] text-[#5B4000] text-xs font-bold cursor-pointer"
                >
                  Kahve Ismarla
                </button>
              </div>
            </section>
          )}

          <div className="space-y-2.5">
            {friends.map((f, idx) => {
              const sparked = likedIds.includes(f.id);
              return (
                <div
                  key={f.id}
                  className="rounded-[16px] bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar src={f.avatar} initials={f.initials} color={f.color} alt={f.name} size="md" />
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm truncate">{f.name}</div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">
                        {f.sharedTaste}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpark(f, idx)}
                    className={`min-h-9 px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer ${
                      sparked
                        ? 'bg-[#FEB700] text-[#5B4000]'
                        : 'bg-[#C25300] text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {sparked ? 'Gönderildi' : 'Kıvılcım'}
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5_e96f98cb.html — Buz Kırıcı Masa Oyunu
 * ============================================================================ */
interface IcebreakerGameScreenProps {
  venue: Venue;
  friends: Friend[];
  onBack: () => void;
  onSendQuestionToChat: (friendId: string, text: string) => void;
}

const PROMPTS: Record<string, string[]> = {
  'İlk Tanışma': [
    'Bu şehirde asla vazgeçemediğin gizli mekân neresi?',
    'Bir sabah uyandığında dünyanın herhangi bir şehrinde kahve içecek olsan nereyi seçersin?',
    'Telefonundaki en son çektiğin fotoğrafın hikâyesi ne?',
    'Çocukken izlediğin ve hâlâ açıp izleyeceğin dizi hangisi?',
    'En iyi çalıştığın ya da dinlendiğin müzik türü nedir?',
  ],
  Eğlence: [
    'Şimdi masadaki herkese birer tatlı ısmarlayacak olsan hangisi olurdu?',
    'Bir filmde yan karakter olacak olsan hangi rolde oynardın?',
    'Hayatında yaptığın en spontane plan neydi?',
    'Bir günlüğüne süper gücün olsa ışınlanmak mı, zamanı durdurmak mı?',
    'Karaokede ilk hangi şarkıyı söylersin?',
  ],
  'Cesur Soru': [
    'Bir ilk buluşmada senin için en büyük artı ve en büyük eksi nedir?',
    'Yakın zamanda fikrini tamamen değiştirdiğin bir konu var mı?',
    'Birine söyleyemediğin ama hâlâ aklında olan bir teşekkür var mı?',
    'Kendinle en çok gurur duyduğun küçük alışkanlığın ne?',
    'Gelecek yıl bu gün kendini hangi şehirde ve ne yaparken hayal ediyorsun?',
  ],
};

export function IcebreakerGameScreen({
  venue,
  friends,
  onBack,
  onSendQuestionToChat,
}: IcebreakerGameScreenProps) {
  const [mode, setMode] = useState<'İlk Tanışma' | 'Eğlence' | 'Cesur Soru'>('İlk Tanışma');
  const [index, setIndex] = useState(0);
  const deck = PROMPTS[mode];
  const current = deck[index % deck.length];

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)] flex justify-center">
      <div className="min-h-screen w-full max-w-[430px] sm:max-w-[540px] flex flex-col pb-10">
        <header className="sticky top-0 z-30 bg-[#00609B] text-white px-4 py-2.5 shadow-sm flex items-center gap-2.5 pt-safe">
          <button
            type="button"
            onClick={onBack}
            aria-label="Geri dön"
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display font-bold text-lg leading-tight">
              Buz Kırıcı Masa Oyunu
            </h1>
            <p className="text-[11px] text-white/80">{venue.name}</p>
          </div>
        </header>

        <main className="flex-1 p-4 flex flex-col justify-between gap-5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {(['İlk Tanışma', 'Eğlence', 'Cesur Soru'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setIndex(0);
                }}
                className={`shrink-0 px-4 min-h-9 rounded-full text-xs font-bold cursor-pointer ${
                  mode === m
                    ? 'bg-[#C25300] text-white'
                    : 'bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-[var(--text-main)]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="rounded-[24px] bg-gradient-to-br from-[#C25300] to-[#6E2D00] text-white p-7 min-h-[260px] flex flex-col justify-between shadow-lg">
            <div className="flex items-center justify-between text-xs font-bold text-[#FEB700]">
              <span>{mode}</span>
              <span className="font-mono-num">
                {(index % deck.length) + 1}/{deck.length}
              </span>
            </div>
            <p className="font-display font-extrabold text-2xl leading-snug">
              {current}
            </p>
            <div className="text-[11px] text-white/75">
              Kartı değiştir veya tek tıkla sohbete gönder
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % deck.length)}
              className="w-full min-h-12 rounded-full bg-[#FEB700] text-[#5B4000] font-display font-extrabold text-sm cursor-pointer"
            >
              Sonraki Soruya Geç
            </button>
            <button
              type="button"
              onClick={() => {
                const target = friends[0]?.id;
                if (target) onSendQuestionToChat(target, `Buz Kırıcı Sorum: ${current}`);
              }}
              className="w-full min-h-11 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#00609B] dark:text-[#9BCBFF]" />
              Bu Soruyu Sohbete Gönder
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
