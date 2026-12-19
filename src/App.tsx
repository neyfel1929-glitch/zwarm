import { useEffect, useState } from 'react';
import {
  Bell,
  Coins,
  Compass,
  Crown,
  Flame,
  Home,
  MapPin,
  Moon,
  Plus,
  Sun,
  User,
  Users,
} from 'lucide-react';
import {
  CityEvent,
  MicroMeetup,
  NavTab,
  ProfileSubTab,
  SocialSubTab,
  SwarmState,
  VenueCategory,
} from './types/swarm';
import { loadState, resetState, saveState } from './utils/storage';
import { BrandMark } from './components/BrandMark';
import { FeedView } from './components/FeedView';
import { MapDiscoverView } from './components/MapDiscoverView';
import { SocialView } from './components/SocialView';
import { ProfileView } from './components/ProfileView';
import { CheckInModal } from './components/CheckInModal';
import { VenueDetailSheet } from './components/VenueDetailSheet';
import { CommentsSheet } from './components/CommentsSheet';
import { SettingsScreen } from './components/SettingsScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { AuthScreen } from './components/AuthScreen';
import { VenueMomentScreen } from './components/VenueMomentScreen';
import { MicroMeetupsScreen } from './components/MicroMeetupsScreen';
import { CityEventsScreen } from './components/CityEventsScreen';
import { FriendStreaksScreen } from './components/FriendStreaksScreen';
import { FriendsDiscoverScreen } from './components/FriendsDiscoverScreen';
import { FriendProfileScreen } from './components/FriendProfileScreen';
import { FriendChatScreen } from './components/FriendChatScreen';
import {
  NotificationsScreen,
  PlansScreen,
  SafeReturnScreen,
  SquadNightScreen,
  TasteMatchesScreen,
} from './components/SafetyAndPlansScreens';
import {
  IcebreakerGameScreen,
  MeetRadarScreen,
  SecretCrushScreen,
  VenueLoungeScreen,
  VenuePulseScreen,
  VenueWallScreen,
  WaveRequestScreen,
} from './components/VenueSocialScreens';
import {
  MerchantDashboardScreen,
  MusicBoxScreen,
  SecretMenuScreen,
  SocialSearchScreen,
  TreatGiftScreen,
  VenuePerksScreen,
  VenueReelsScreen,
} from './components/VenueExtrasScreens';
import {
  CheckInDetailScreen,
  CheckInHistoryScreen,
  CityPassportScreen,
  CityWrappedScreen,
  CuratedListsScreen,
  EditProfileScreen,
  GoldShopScreen,
  MayorshipsScreen,
  StatsScreen,
  StickerAlbumScreen,
  WeeklyQuestsScreen,
} from './components/ProfileScreens';

type AppRoute = 'onboarding' | 'login' | 'signup' | 'forgot' | 'app';

type OverlayRoute =
  | { type: 'safeReturn' }
  | { type: 'plans' }
  | { type: 'squadNight' }
  | { type: 'notifications' }
  | { type: 'tasteMatches' }
  | { type: 'venuePulse'; venueId: string }
  | { type: 'venueWall'; venueId: string }
  | { type: 'venueLounge'; venueId: string }
  | { type: 'meetRadar'; venueId: string }
  | { type: 'waveRequest'; friendId: string; venueId?: string }
  | { type: 'secretCrush'; venueId: string }
  | { type: 'icebreaker'; venueId: string }
  | { type: 'treatGift'; friendId: string }
  | { type: 'musicBox'; venueId: string }
  | { type: 'secretMenu'; venueId: string }
  | { type: 'venuePerks'; venueId: string }
  | { type: 'merchant'; venueId: string }
  | { type: 'reels' }
  | { type: 'socialSearch' }
  | { type: 'mayorships' }
  | { type: 'history' }
  | { type: 'passport' }
  | { type: 'wrapped' }
  | { type: 'quests' }
  | { type: 'stats' }
  | { type: 'lists' }
  | { type: 'stickerAlbum' }
  | { type: 'editProfile' }
  | { type: 'goldShop' }
  | { type: 'checkInDetail'; checkInId: string };

const ONBOARDING_KEY = 'swarm_onboarding_seen_v1';
const MOMENTS_KEY = 'swarm_unlocked_moments_v1';
const MEETUPS_KEY = 'swarm_micro_meetups_v1';
const CITY_EVENTS_KEY = 'swarm_city_events_v1';
const REMOVED_FRIENDS_KEY = 'swarm_removed_friends_v1';

const DEFAULT_CITY_EVENTS: CityEvent[] = [
  {
    id: 'ce1',
    category: 'sport',
    title: 'Moda Gün Batımı Koşusu',
    timeAndPlace: '18:30 • Moda Sahil • 5 km',
    venueId: 'v4',
    description: 'Her seviyeye açık, koşu sonrası sahilde kahve sohbetli keyifli buluşma.',
    attendeeCount: 12,
    joined: false,
  },
  {
    id: 'ce2',
    category: 'culture',
    title: 'Sessiz Okuma & Kahve Saati',
    timeAndPlace: '19:30 • Yeldeğirmeni Sanat Evi',
    venueId: 'v6',
    description: '45 dakika herkes kendi kitabını okur, ardından 15 dakika kitap önerisi paylaşımı.',
    attendeeCount: 8,
    joined: false,
  },
  {
    id: 'ce3',
    category: 'music',
    title: 'Cihangir Akustik Akşam',
    timeAndPlace: '21:00 • İğne & Plak Dinleme Barı',
    venueId: 'v5',
    description: 'Canlı akustik gitar eşliğinde sıcak içecekler ve yeni tanışmalar.',
    attendeeCount: 19,
    joined: false,
  },
];

const DEFAULT_MEETUPS: MicroMeetup[] = [
  {
    id: 'mm1',
    title: 'Satranç & Kahve Molası',
    hostName: 'Selin Demir',
    venueId: 'v1',
    spotLabel: 'Zeytinli Kavurma Evi Bar Yanı',
    remainingLabel: '45 dk kaldı',
    spotsLeftLabel: '1 yer kaldı',
    attendeeCount: 3,
    joined: false,
  },
  {
    id: 'mm2',
    title: '25+5 Pomodoro Çalışma Seansı',
    hostName: 'Emre Yılmaz',
    venueId: 'v1',
    spotLabel: 'Üst Kat Köşe Masa',
    remainingLabel: '1 sa 20 dk',
    attendeeCount: 4,
    joined: false,
  },
];

export default function App() {
  const [state, setState] = useState<SwarmState>(() => loadState());
  const [appRoute, setAppRoute] = useState<AppRoute>(() => {
    try {
      return localStorage.getItem(ONBOARDING_KEY) === 'true' ? 'app' : 'onboarding';
    } catch {
      return 'onboarding';
    }
  });
  const [momentVenueId, setMomentVenueId] = useState<string | null>(null);
  const [meetupsOpen, setMeetupsOpen] = useState(false);
  const [cityEventsOpen, setCityEventsOpen] = useState(false);
  const [streaksOpen, setStreaksOpen] = useState(false);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const [openFriendId, setOpenFriendId] = useState<string | null>(null);
  const [chatFriendId, setChatFriendId] = useState<string | null>(null);
  const [selectedChatFriendId, setSelectedChatFriendId] = useState<string | null>(null);
  const [removedFriendIds, setRemovedFriendIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(REMOVED_FRIENDS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [friendRequests, setFriendRequests] = useState<string[]>([]);
  const [nudgedFriendIds, setNudgedFriendIds] = useState<string[]>([]);
  const [frozenFriendIds, setFrozenFriendIds] = useState<string[]>([]);
  const [cityEvents, setCityEvents] = useState<CityEvent[]>(() => {
    try {
      const raw = localStorage.getItem(CITY_EVENTS_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_CITY_EVENTS;
    } catch {
      return DEFAULT_CITY_EVENTS;
    }
  });
  const [microMeetups, setMicroMeetups] = useState<MicroMeetup[]>(() => {
    try {
      const raw = localStorage.getItem(MEETUPS_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_MEETUPS;
    } catch {
      return DEFAULT_MEETUPS;
    }
  });
  const [unlockedMoments, setUnlockedMoments] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(MOMENTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [activeTab, setActiveTab] = useState<NavTab>('feed');
  const [socialSubTab, setSocialSubTab] = useState<SocialSubTab>('leaderboard');
  const [profileSubTab, setProfileSubTab] = useState<ProfileSubTab>('stickers');

  const [checkInOpen, setCheckInOpen] = useState(false);
  const [checkInVenueId, setCheckInVenueId] = useState<string | undefined>(undefined);
  const [openVenueId, setOpenVenueId] = useState<string | null>(null);
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [overlayStack, setOverlayStack] = useState<OverlayRoute[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const pushOverlay = (route: OverlayRoute) => {
    setOpenVenueId(null);
    setOverlayStack((prev) => [...prev, route]);
  };
  const popOverlay = () => setOverlayStack((prev) => prev.slice(0, -1));
  const clearOverlays = () => setOverlayStack([]);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.settings.darkMode]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const unreadCount =
    state.notifications.filter((n) => !n.read).length +
    state.threads.reduce((sum, t) => sum + t.unread, 0);

  const openCheckInFlow = (venueId?: string) => {
    setCheckInVenueId(venueId);
    setOpenVenueId(null);
    setCheckInOpen(true);
  };

  // --- Handlers ---
  const handleToggleLike = (checkInId: string) => {
    setState((prev) => ({
      ...prev,
      checkIns: prev.checkIns.map((ci) => {
        if (ci.id !== checkInId) return ci;
        const nextLiked = !ci.likedByMe;
        return {
          ...ci,
          likedByMe: nextLiked,
          likeCount: Math.max(0, ci.likeCount + (nextLiked ? 1 : -1)),
        };
      }),
    }));
  };

  const handleAddComment = (checkInId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      checkIns: prev.checkIns.map((ci) => {
        if (ci.id !== checkInId) return ci;
        return {
          ...ci,
          comments: [
            ...ci.comments,
            {
              id: `cm-${Date.now()}`,
              authorName: prev.profile.name,
              authorInitials: prev.profile.initials,
              authorColor: '#C25300',
              text,
              createdAt: Date.now(),
            },
          ],
        };
      }),
    }));
    showToast('Yorumun eklendi');
  };

  const handleSendCoffee = (checkInId: string) => {
    if (state.profile.coins < 15) {
      showToast('Kahve ikramı için 15 altın gerekiyor');
      return;
    }
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, coins: prev.profile.coins - 15 },
      checkIns: prev.checkIns.map((ci) =>
        ci.id === checkInId ? { ...ci, coffeeSent: true } : ci
      ),
    }));
    showToast('Kahve ikramı gönderildi (-15 altın)');
  };

  const handleWaveFriend = (friendId: string) => {
    const friend = state.friends.find((f) => f.id === friendId);
    if (!friend) return;
    setState((prev) => ({
      ...prev,
      friends: prev.friends.map((f) =>
        f.id === friendId ? { ...f, wavedToday: true } : f
      ),
      quests: prev.quests.map((q) =>
        q.id === 'q3' ? { ...q, progress: Math.min(q.target, q.progress + 1) } : q
      ),
    }));
    showToast(`${friend.name.split(' ')[0]} sana selamını aldı!`);
  };

  const handleUpdateStatusNote = (note: string) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, statusNote: note, statusUpdatedAt: Date.now() },
    }));
    showToast('Durum notun güncellendi');
  };

  const handleToggleEventJoin = (eventId: string) => {
    setState((prev) => ({
      ...prev,
      miniEvents: prev.miniEvents.map((ev) => {
        if (ev.id !== eventId) return ev;
        const nextJoined = !ev.joined;
        return {
          ...ev,
          joined: nextJoined,
          attendeeCount: Math.max(0, ev.attendeeCount + (nextJoined ? 1 : -1)),
        };
      }),
    }));
  };

  const handleConfirmCheckIn = (payload: {
    venueId: string;
    note: string;
    stickerId?: string;
    withFriends: string[];
    photo?: string;
    visibility: 'friends' | 'public' | 'private';
  }) => {
    const venue = state.venues.find((v) => v.id === payload.venueId)!;
    const nextMyVisits = venue.myVisits + 1;
    const becameMayor = venue.mayorId !== 'me' && nextMyVisits > venue.mayorVisits;
    const isAlreadyMayor = venue.mayorId === 'me';

    const breakdown: { label: string; amount: number }[] = [
      { label: 'Check-in temel ödülü', amount: 10 },
      { label: `${state.profile.streakWeeks} haftalık seri bonusu`, amount: 5 },
    ];
    if (payload.photo) breakdown.push({ label: 'Anlık kare bonusu', amount: 10 });
    if (payload.withFriends.length > 0)
      breakdown.push({ label: 'Arkadaşlarla buluşma', amount: 10 });
    if (becameMayor) breakdown.push({ label: 'Yeni Başkanlık tacın!', amount: 25 });
    else if (isAlreadyMayor) breakdown.push({ label: 'Başkanlık koruma', amount: 5 });

    const coinsEarned = breakdown.reduce((sum, b) => sum + b.amount, 0);

    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        coins: prev.profile.coins + coinsEarned,
        totalCheckIns: prev.profile.totalCheckIns + 1,
      },
      venues: prev.venues.map((v) => {
        if (v.id !== venue.id) return v;
        return {
          ...v,
          myVisits: nextMyVisits,
          totalCheckIns: v.totalCheckIns + 1,
          energyLevel: Math.min(100, v.energyLevel + 4),
          mayorId: becameMayor ? 'me' : v.mayorId,
          mayorName: becameMayor ? prev.profile.name : v.mayorName,
          mayorVisits: becameMayor || isAlreadyMayor ? nextMyVisits : v.mayorVisits,
        };
      }),
      checkIns: [
        {
          id: `c-${Date.now()}`,
          userId: 'me',
          authorName: prev.profile.name,
          authorHandle: prev.profile.handle,
          authorAvatar: prev.profile.avatar,
          authorInitials: prev.profile.initials,
          authorColor: '#C25300',
          venueId: venue.id,
          note: payload.note,
          photo: payload.photo ?? venue.image,
          stickerId: payload.stickerId,
          createdAt: Date.now(),
          coinsEarned,
          likedByMe: false,
          likeCount: 0,
          isMayorCheckIn: becameMayor || isAlreadyMayor,
          withFriends: payload.withFriends,
          visibility: payload.visibility,
          comments: [],
        },
        ...prev.checkIns,
      ],
      quests: prev.quests.map((q) =>
        q.id === 'q1' ? { ...q, progress: Math.min(q.target, q.progress + 1) } : q
      ),
    }));

    setActiveTab('feed');
    return {
      coinsEarned,
      breakdown,
      becameMayor,
      venueName: venue.name,
    };
  };

  const handleAddVenue = (payload: {
    name: string;
    category: VenueCategory;
    district: string;
    address: string;
  }) => {
    const newVenueId = `v-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      venues: [
        {
          id: newVenueId,
          name: payload.name,
          category: payload.category,
          district: payload.district,
          address: payload.address,
          distanceMeters: 280 + Math.floor(Math.random() * 600),
          x: 25 + Math.floor(Math.random() * 55),
          y: 25 + Math.floor(Math.random() * 50),
          energyLevel: 35,
          mayorName: prev.profile.name,
          mayorId: 'me',
          mayorVisits: 1,
          myVisits: 1,
          totalCheckIns: 1,
          deals: [],
          tips: [],
          tags: [payload.category, payload.district],
        },
        ...prev.venues,
      ],
      profile: { ...prev.profile, coins: prev.profile.coins + 20 },
    }));
    showToast(`${payload.name} haritaya eklendi (+20 altın)`);
  };

  const handleClaimDeal = (venueId: string, dealId: string) => {
    setState((prev) => ({
      ...prev,
      venues: prev.venues.map((v) => {
        if (v.id !== venueId) return v;
        return {
          ...v,
          deals: v.deals.map((d) => (d.id === dealId ? { ...d, claimed: true } : d)),
        };
      }),
    }));
    showToast('Fırsat hesabına eklendi!');
  };

  const handleVotePoll = (venueId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      venues: prev.venues.map((v) => {
        if (v.id !== venueId || !v.poll) return v;
        const already = v.poll.votedOptionId;
        if (already === optionId) return v;
        return {
          ...v,
          poll: {
            ...v.poll,
            votedOptionId: optionId,
            options: v.poll.options.map((opt) => {
              if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
              if (opt.id === already) return { ...opt, votes: Math.max(0, opt.votes - 1) };
              return opt;
            }),
          },
        };
      }),
    }));
  };

  const handleAddTip = (venueId: string, text: string, isSecretMenu: boolean) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, coins: prev.profile.coins + 10 },
      venues: prev.venues.map((v) => {
        if (v.id !== venueId) return v;
        return {
          ...v,
          tips: [
            {
              id: `t-${Date.now()}`,
              authorName: prev.profile.name,
              text,
              isSecretMenu,
              createdAt: Date.now(),
              likes: 1,
              likedByMe: true,
            },
            ...v.tips,
          ],
        };
      }),
      quests: prev.quests.map((q) =>
        q.id === 'q2' ? { ...q, progress: Math.min(q.target, q.progress + 1) } : q
      ),
    }));
    showToast('İpucu paylaşıldı (+10 altın)');
  };

  const handleToggleTipLike = (venueId: string, tipId: string) => {
    setState((prev) => ({
      ...prev,
      venues: prev.venues.map((v) => {
        if (v.id !== venueId) return v;
        return {
          ...v,
          tips: v.tips.map((t) => {
            if (t.id !== tipId) return t;
            const next = !t.likedByMe;
            return { ...t, likedByMe: next, likes: Math.max(0, t.likes + (next ? 1 : -1)) };
          }),
        };
      }),
    }));
  };

  const handleSendMessage = (friendId: string, text: string, sendTreat = false) => {
    if (sendTreat && state.profile.coins < 15) {
      showToast('Kahve göndermek için 15 altın gerekiyor');
      return;
    }
    setState((prev) => {
      const exists = prev.threads.some((t) => t.friendId === friendId);
      const msg = {
        id: `m-${Date.now()}`,
        sender: 'me' as const,
        text,
        createdAt: Date.now(),
        treatSent: sendTreat,
      };
      return {
        ...prev,
        profile: sendTreat
          ? { ...prev.profile, coins: prev.profile.coins - 15 }
          : prev.profile,
        threads: exists
          ? prev.threads.map((t) =>
              t.friendId === friendId
                ? { ...t, unread: 0, messages: [...t.messages, msg] }
                : t
            )
          : [...prev.threads, { friendId, unread: 0, messages: [msg] }],
      };
    });
    if (sendTreat) showToast('Kahve ikramı sohbete gönderildi (-15 altın)');
  };

  const handleMarkThreadRead = (friendId: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) =>
        t.friendId === friendId ? { ...t, unread: 0 } : t
      ),
    }));
  };

  const handleMarkNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const handleAcceptWave = (notificationId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true, actionAccepted: true } : n
      ),
    }));
    showToast('Karşılık verildi!');
  };

  const handleToggleRouteJoin = (routeId: string) => {
    setState((prev) => ({
      ...prev,
      nightRoutes: prev.nightRoutes.map((r) => {
        if (r.id !== routeId) return r;
        const nextJoined = !r.joined;
        const members = nextJoined
          ? Array.from(new Set([...r.members, prev.profile.name]))
          : r.members.filter((m) => m !== prev.profile.name);
        return { ...r, joined: nextJoined, members };
      }),
    }));
  };

  const handleUpdateProfile = (name: string, bio: string, city: string) => {
    const initials = name
      .split(/\s+/)
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, name, bio, city, initials: initials || prev.profile.initials },
    }));
    showToast('Profilin kaydedildi');
  };

  const handleUnlockOrUpgradeSticker = (stickerId: string) => {
    const sticker = state.stickers.find((s) => s.id === stickerId);
    if (!sticker) return;
    const cost = sticker.unlocked ? sticker.upgradeCost : sticker.unlockCost;
    if (state.profile.coins < cost) {
      showToast(`Yetersiz altın (${cost} gerekiyor)`);
      return;
    }
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, coins: prev.profile.coins - cost },
      stickers: prev.stickers.map((s) =>
        s.id === stickerId
          ? { ...s, unlocked: true, level: Math.min(s.maxLevel, s.level + 1) }
          : s
      ),
    }));
    showToast(sticker.unlocked ? `${sticker.name} yükseltildi!` : `${sticker.name} açıldı!`);
  };

  const handleClaimQuest = (questId: string) => {
    const q = state.quests.find((item) => item.id === questId);
    if (!q || q.claimed || q.progress < q.target) return;
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, coins: prev.profile.coins + q.rewardCoins },
      quests: prev.quests.map((item) =>
        item.id === questId ? { ...item, claimed: true } : item
      ),
    }));
    showToast(`+${q.rewardCoins} altın kazandın!`);
  };

  const handleBuyOrEquipShopItem = (itemId: string) => {
    const item = state.shopItems.find((i) => i.id === itemId);
    if (!item) return;

    if (item.owned && item.frameValue) {
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, activeFrame: item.frameValue! },
      }));
      showToast(`${item.name} etkinleştirildi`);
      return;
    }

    if (state.profile.coins < item.cost) {
      showToast(`Yetersiz altın (${item.cost} gerekiyor)`);
      return;
    }

    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        coins: prev.profile.coins - item.cost + (item.id === 'sh5' ? 50 : 0),
        activeFrame: item.frameValue ?? prev.profile.activeFrame,
      },
      shopItems: prev.shopItems.map((si) =>
        si.id === itemId ? { ...si, owned: si.category === 'frame' ? true : si.owned } : si
      ),
      settings:
        item.id === 'sh4'
          ? { ...prev.settings, streakFreezeCount: prev.settings.streakFreezeCount + 1 }
          : prev.settings,
    }));

    showToast(
      item.id === 'sh4'
        ? 'Seri dondurma bileti eklendi!'
        : item.id === 'sh5'
        ? '+50 bonus altın uygulandı!'
        : `${item.name} satın alındı!`
    );
  };

  const openVenue = openVenueId ? state.venues.find((v) => v.id === openVenueId) : undefined;
  const openCheckInForComments = openCommentsId
    ? state.checkIns.find((c) => c.id === openCommentsId)
    : undefined;

  const navItems: { id: NavTab; label: string; icon: typeof Home }[] = [
    { id: 'feed', label: 'Akış', icon: Home },
    { id: 'map', label: 'Harita', icon: Compass },
    { id: 'social', label: 'Sosyal', icon: Users },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  const myMayorshipCount = state.venues.filter((v) => v.mayorId === 'me').length;

  const completeAuthAndEnterApp = (newName?: string, newHandle?: string) => {
    try {
      localStorage.setItem(ONBOARDING_KEY, 'true');
    } catch {
      // Ignore storage error
    }
    if (newName || newHandle) {
      const initials = (newName ?? state.profile.name)
        .split(/\s+/)
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          name: newName ?? prev.profile.name,
          handle: newHandle ?? prev.profile.handle,
          initials: initials || prev.profile.initials,
        },
      }));
    }
    setAppRoute('app');
    setActiveTab('feed');
  };

  if (appRoute === 'onboarding') {
    return (
      <OnboardingScreen
        onSkip={() => setAppRoute('login')}
        onGoToSignup={() => setAppRoute('signup')}
        onGoToLogin={() => setAppRoute('login')}
      />
    );
  }

  if (appRoute === 'login' || appRoute === 'signup' || appRoute === 'forgot') {
    return (
      <AuthScreen
        mode={appRoute}
        onBack={() => setAppRoute('onboarding')}
        onSwitchMode={(next) => setAppRoute(next)}
        onComplete={completeAuthAndEnterApp}
      />
    );
  }

  const handleOpenVenueMoment = (venueId: string) => {
    setOpenVenueId(null);
    setMomentVenueId(venueId);
  };

  const handleShareMoment = (venueId: string, photo?: string) => {
    const venue = state.venues.find((v) => v.id === venueId);
    if (!venue) return;
    setUnlockedMoments((prev) => {
      if (prev.includes(venueId)) return prev;
      const next = [...prev, venueId];
      try {
        localStorage.setItem(MOMENTS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        coins: prev.profile.coins + 30,
        totalCheckIns: prev.profile.totalCheckIns + 1,
      },
      checkIns: [
        {
          id: `cmom-${Date.now()}`,
          userId: 'me',
          authorName: prev.profile.name,
          authorHandle: prev.profile.handle,
          authorAvatar: prev.profile.avatar,
          authorInitials: prev.profile.initials,
          authorColor: '#C25300',
          venueId,
          note: `${venue.name} mekânından filtresiz anlık kare paylaşıldı!`,
          photo: photo ?? venue.image,
          stickerId: 'st-sun',
          createdAt: Date.now(),
          coinsEarned: 30,
          likedByMe: false,
          likeCount: 0,
          visibility: 'friends',
          comments: [],
        },
        ...prev.checkIns,
      ],
    }));
    showToast('Anlık kare paylaşıldı (+30 Altın)');
  };

  if (momentVenueId) {
    const mv = state.venues.find((v) => v.id === momentVenueId) ?? state.venues[0];
    if (mv) {
      return (
        <VenueMomentScreen
          venue={mv}
          userAvatar={state.profile.avatar}
          alreadyUnlocked={unlockedMoments.includes(mv.id)}
          onBack={() => setMomentVenueId(null)}
          onShareMoment={handleShareMoment}
        />
      );
    }
  }

  const persistMeetups = (next: MicroMeetup[]) => {
    setMicroMeetups(next);
    try {
      localStorage.setItem(MEETUPS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  if (meetupsOpen) {
    return (
      <MicroMeetupsScreen
        venues={state.venues}
        meetups={microMeetups}
        onBack={() => setMeetupsOpen(false)}
        onCreateMeetup={(title, venueId, durationLabel) => {
          const venue = state.venues.find((v) => v.id === venueId);
          const created: MicroMeetup = {
            id: `mm-${Date.now()}`,
            title,
            hostName: 'Sen',
            venueId,
            spotLabel: venue?.name ?? 'Yakında',
            remainingLabel: durationLabel,
            attendeeCount: 1,
            joined: true,
            createdByMe: true,
          };
          persistMeetups([created, ...microMeetups]);
          showToast('Anlık buluşma başlatıldı!');
        }}
        onToggleJoin={(id) => {
          const next = microMeetups.map((m) => {
            if (m.id !== id) return m;
            const joined = !m.joined;
            return {
              ...m,
              joined,
              attendeeCount: Math.max(1, m.attendeeCount + (joined ? 1 : -1)),
            };
          });
          persistMeetups(next);
        }}
        onOpenVenue={(vid) => {
          setMeetupsOpen(false);
          setOpenVenueId(vid);
        }}
      />
    );
  }

  if (cityEventsOpen) {
    return (
      <CityEventsScreen
        events={cityEvents}
        onBack={() => setCityEventsOpen(false)}
        onToggleJoin={(id) => {
          let earnedNow = false;
          const next = cityEvents.map((ev) => {
            if (ev.id !== id) return ev;
            const joined = !ev.joined;
            if (joined && !ev.rewardClaimed) earnedNow = true;
            return {
              ...ev,
              joined,
              rewardClaimed: ev.rewardClaimed || joined,
              attendeeCount: Math.max(0, ev.attendeeCount + (joined ? 1 : -1)),
            };
          });
          setCityEvents(next);
          try {
            localStorage.setItem(CITY_EVENTS_KEY, JSON.stringify(next));
          } catch {
            // Ignore storage error
          }
          if (earnedNow) {
            setState((prev) => ({
              ...prev,
              profile: { ...prev.profile, coins: prev.profile.coins + 20 },
            }));
            showToast('Etkinliğe katıldın! (+20 Altın)');
          }
        }}
        onOpenVenue={(vid) => {
          setCityEventsOpen(false);
          setOpenVenueId(vid);
        }}
        onOpenMicroMeetups={() => {
          setCityEventsOpen(false);
          setMeetupsOpen(true);
        }}
      />
    );
  }

  if (openFriendId) {
    const activeFriendProfile = state.friends.find((f) => f.id === openFriendId);
    if (activeFriendProfile) {
      const isFriendNow = !removedFriendIds.includes(activeFriendProfile.id);
      return (
        <>
          <FriendProfileScreen
            friend={activeFriendProfile}
            venues={state.venues}
            checkIns={state.checkIns}
            isFriend={isFriendNow}
            onBack={() => setOpenFriendId(null)}
            onToggleFriend={(fid) => {
              setRemovedFriendIds((prev) => {
                const removed = prev.includes(fid);
                const next = removed ? prev.filter((id) => id !== fid) : [...prev, fid];
                try {
                  localStorage.setItem(REMOVED_FRIENDS_KEY, JSON.stringify(next));
                } catch {
                  // Ignore storage error
                }
                showToast(
                  removed
                    ? `${activeFriendProfile.name} tekrar arkadaşlarına eklendi`
                    : `${activeFriendProfile.name} arkadaş listesinden çıkarıldı`
                );
                return next;
              });
            }}
            onOpenVenue={(vid) => {
              setOpenFriendId(null);
              setFriendsOpen(false);
              setStreaksOpen(false);
              setOpenVenueId(vid);
            }}
            onSendMeetupPlan={(fid) => {
              setOpenFriendId(null);
              handleMarkThreadRead(fid);
              setSelectedChatFriendId(fid);
              setChatFriendId(fid);
            }}
          />
          {toast && (
            <div
              role="status"
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#251913] dark:bg-[#F5DED4] text-white dark:text-[#251913] text-xs font-bold shadow-lg animate-surface-enter whitespace-nowrap"
            >
              {toast}
            </div>
          )}
        </>
      );
    }
  }

  if (chatFriendId) {
    const activeChatFriend = state.friends.find((f) => f.id === chatFriendId);
    if (activeChatFriend) {
      const chatVenue = state.venues.find((v) => v.id === activeChatFriend.lastVenueId);
      const chatThread = state.threads.find((t) => t.friendId === activeChatFriend.id);
      return (
        <>
          <FriendChatScreen
            friend={activeChatFriend}
            venue={chatVenue}
            messages={chatThread?.messages ?? []}
            onBack={() => setChatFriendId(null)}
            onOpenProfile={(fid) => setOpenFriendId(fid)}
            onSendMessage={handleSendMessage}
          />
          {toast && (
            <div
              role="status"
              className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#251913] dark:bg-[#F5DED4] text-white dark:text-[#251913] text-xs font-bold shadow-lg animate-surface-enter whitespace-nowrap"
            >
              {toast}
            </div>
          )}
        </>
      );
    }
  }

  if (settingsOpen) {
    return (
      <>
        <SettingsScreen
          profile={state.profile}
          settings={state.settings}
          onBack={() => setSettingsOpen(false)}
          onUpdate={(patch) =>
            setState((prev) => ({
              ...prev,
              settings: { ...prev.settings, ...patch },
            }))
          }
          onResetAll={() => {
            setState(resetState());
            showToast('Örnek veriler yenilendi');
          }}
          onOpenOnboarding={() => {
            setSettingsOpen(false);
            setAppRoute('onboarding');
          }}
          onOpenSafeReturn={() => {
            setSettingsOpen(false);
            pushOverlay({ type: 'safeReturn' });
          }}
          onSignOut={() => {
            setSettingsOpen(false);
            setAppRoute('login');
            showToast('Oturum kapatıldı');
          }}
          onNotify={showToast}
        />
        {toast && (
          <div
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#251913] dark:bg-[#F5DED4] text-white dark:text-[#251913] text-xs font-bold shadow-lg animate-surface-enter whitespace-nowrap"
          >
            {toast}
          </div>
        )}
      </>
    );
  }

  if (streaksOpen) {
    return (
      <FriendStreaksScreen
        profile={state.profile}
        friends={state.friends}
        streakFreezeCount={state.settings.streakFreezeCount}
        nudgedFriendIds={nudgedFriendIds}
        frozenFriendIds={frozenFriendIds}
        onBack={() => setStreaksOpen(false)}
        onUpdateStatusNote={handleUpdateStatusNote}
        onOpenChat={(fid) => {
          handleMarkThreadRead(fid);
          setSelectedChatFriendId(fid);
          setChatFriendId(fid);
        }}
        onOpenFriendProfile={(fid) => setOpenFriendId(fid)}
        onNudgeFriend={(fid) => {
          setNudgedFriendIds((prev) => (prev.includes(fid) ? prev : [...prev, fid]));
          showToast('Hatırlatma dürtmesi gönderildi!');
        }}
        onFreezeStreak={(fid) => {
          if (state.settings.streakFreezeCount <= 0) {
            showToast('Dondurma hakkın kalmadı');
            return;
          }
          setFrozenFriendIds((prev) => (prev.includes(fid) ? prev : [...prev, fid]));
          setState((prev) => ({
            ...prev,
            settings: {
              ...prev.settings,
              streakFreezeCount: Math.max(0, prev.settings.streakFreezeCount - 1),
            },
          }));
          showToast('Seri 24 saatliğine donduruldu!');
        }}
      />
    );
  }

  if (friendsOpen) {
    return (
      <FriendsDiscoverScreen
        friends={state.friends}
        venues={state.venues}
        requestedIds={friendRequests}
        onBack={() => setFriendsOpen(false)}
        onToggleAddFriend={(id, name) => {
          setFriendRequests((prev) => {
            const exists = prev.includes(id);
            showToast(exists ? `${name} isteği geri çekildi` : `${name} kişisine arkadaşlık isteği gönderildi!`);
            return exists ? prev.filter((item) => item !== id) : [...prev, id];
          });
        }}
        onOpenStreaks={() => {
          setFriendsOpen(false);
          setStreaksOpen(true);
        }}
        onOpenTasteRadar={() => {
          setFriendsOpen(false);
          pushOverlay({ type: 'tasteMatches' });
        }}
        onOpenFriendProfile={(fid) => setOpenFriendId(fid)}
      />
    );
  }

  const handleSpendCoins = (amount: number, _reason: string): boolean => {
    if (state.profile.coins < amount) {
      showToast(`Yetersiz altın (${amount} gerekiyor)`);
      return false;
    }
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, coins: prev.profile.coins - amount },
    }));
    return true;
  };

  const activeOverlay = overlayStack[overlayStack.length - 1];
  if (activeOverlay) {
    const toastNode = toast ? (
      <div
        role="status"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#251913] dark:bg-[#F5DED4] text-white dark:text-[#251913] text-xs font-bold shadow-lg animate-surface-enter whitespace-nowrap"
      >
        {toast}
      </div>
    ) : null;

    const getVenue = (vid?: string) =>
      state.venues.find((v) => v.id === vid) ?? state.venues[0];
    const getFriend = (fid?: string) =>
      state.friends.find((f) => f.id === fid) ?? state.friends[0];

    let screen: React.ReactNode = null;
    switch (activeOverlay.type) {
      case 'safeReturn':
        screen = (
          <SafeReturnScreen
            friends={state.friends}
            onBack={popOverlay}
            onShareToChat={(fid, msg) => handleSendMessage(fid, msg, false)}
            onNotify={showToast}
          />
        );
        break;
      case 'plans':
        screen = (
          <PlansScreen
            friends={state.friends}
            venues={state.venues}
            onBack={popOverlay}
            onOpenSquadNight={() => pushOverlay({ type: 'squadNight' })}
            onOpenCityEvents={() => {
              clearOverlays();
              setCityEventsOpen(true);
            }}
            onOpenChat={(fid) => {
              handleMarkThreadRead(fid);
              setChatFriendId(fid);
            }}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
            onNotify={showToast}
          />
        );
        break;
      case 'squadNight':
        screen = (
          <SquadNightScreen
            route={state.nightRoutes[0]}
            friends={state.friends}
            venues={state.venues}
            onBack={popOverlay}
            onToggleJoin={(routeId, earnedNow) => {
              handleToggleRouteJoin(routeId);
              if (earnedNow) {
                setState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, coins: prev.profile.coins + 50 },
                }));
                showToast('Ekibe katıldın! (+50 Altın)');
              }
            }}
            onOpenChat={(fid) => {
              handleMarkThreadRead(fid);
              setChatFriendId(fid);
            }}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
            onOpenMap={() => {
              clearOverlays();
              setActiveTab('map');
            }}
          />
        );
        break;
      case 'notifications':
        screen = (
          <NotificationsScreen
            notifications={state.notifications}
            friends={state.friends}
            onBack={popOverlay}
            onMarkAllRead={handleMarkNotificationsRead}
            onAcceptWave={handleAcceptWave}
            onOpenFriendProfile={(fid) => setOpenFriendId(fid)}
            onNotify={showToast}
          />
        );
        break;
      case 'tasteMatches':
        screen = (
          <TasteMatchesScreen
            friends={state.friends}
            onBack={popOverlay}
            onWave={(fid) => pushOverlay({ type: 'waveRequest', friendId: fid })}
            onTreat={(fid) => pushOverlay({ type: 'treatGift', friendId: fid })}
            onOpenFriendProfile={(fid) => setOpenFriendId(fid)}
          />
        );
        break;
      case 'venuePulse':
        screen = (
          <VenuePulseScreen
            venue={getVenue(activeOverlay.venueId)}
            friends={state.friends}
            onBack={popOverlay}
            onOpenMoment={(vid) => handleOpenVenueMoment(vid)}
            onOpenWall={(vid) => pushOverlay({ type: 'venueWall', venueId: vid })}
            onOpenRadar={(vid) => pushOverlay({ type: 'meetRadar', venueId: vid })}
            onNotify={showToast}
          />
        );
        break;
      case 'venueWall':
        screen = (
          <VenueWallScreen
            venue={getVenue(activeOverlay.venueId)}
            onBack={popOverlay}
            onVotePoll={handleVotePoll}
            onNotify={showToast}
          />
        );
        break;
      case 'venueLounge':
        screen = (
          <VenueLoungeScreen
            venue={getVenue(activeOverlay.venueId)}
            friends={state.friends}
            onBack={popOverlay}
            onOpenRadar={(vid) => pushOverlay({ type: 'meetRadar', venueId: vid })}
            onOpenMeetups={() => {
              clearOverlays();
              setMeetupsOpen(true);
            }}
            onOpenWave={(fid, vid) => pushOverlay({ type: 'waveRequest', friendId: fid, venueId: vid })}
          />
        );
        break;
      case 'meetRadar':
        screen = (
          <MeetRadarScreen
            venue={getVenue(activeOverlay.venueId)}
            friends={state.friends}
            ghostMode={state.settings.ghostMode}
            onToggleGhost={() =>
              setState((prev) => ({
                ...prev,
                settings: { ...prev.settings, ghostMode: !prev.settings.ghostMode },
              }))
            }
            onBack={popOverlay}
            onOpenSecretCrush={(vid) => pushOverlay({ type: 'secretCrush', venueId: vid })}
            onOpenIcebreaker={(vid) => pushOverlay({ type: 'icebreaker', venueId: vid })}
            onOpenWave={(fid, vid) => pushOverlay({ type: 'waveRequest', friendId: fid, venueId: vid })}
            onOpenTreat={(fid) => pushOverlay({ type: 'treatGift', friendId: fid })}
            onOpenChat={(fid) => {
              handleMarkThreadRead(fid);
              setChatFriendId(fid);
            }}
          />
        );
        break;
      case 'waveRequest':
        screen = (
          <WaveRequestScreen
            friend={getFriend(activeOverlay.friendId)}
            venue={activeOverlay.venueId ? getVenue(activeOverlay.venueId) : undefined}
            onBack={popOverlay}
            onSendWave={(fid, msg) => {
              handleWaveFriend(fid);
              handleSendMessage(fid, msg, false);
            }}
            onOpenChat={(fid) => {
              handleMarkThreadRead(fid);
              setChatFriendId(fid);
            }}
          />
        );
        break;
      case 'secretCrush':
        screen = (
          <SecretCrushScreen
            venue={getVenue(activeOverlay.venueId)}
            friends={state.friends}
            onBack={popOverlay}
            onOpenChat={(fid) => {
              handleMarkThreadRead(fid);
              setChatFriendId(fid);
            }}
            onOpenTreat={(fid) => pushOverlay({ type: 'treatGift', friendId: fid })}
          />
        );
        break;
      case 'icebreaker':
        screen = (
          <IcebreakerGameScreen
            venue={getVenue(activeOverlay.venueId)}
            friends={state.friends}
            onBack={popOverlay}
            onSendQuestionToChat={(fid, text) => {
              handleSendMessage(fid, text, false);
              showToast('Soru sohbete gönderildi!');
              setChatFriendId(fid);
            }}
          />
        );
        break;
      case 'treatGift':
        screen = (
          <TreatGiftScreen
            friend={getFriend(activeOverlay.friendId)}
            coins={state.profile.coins}
            onBack={popOverlay}
            onSendTreat={(fid, label, cost, note) => {
              if (!handleSpendCoins(cost, label)) return false;
              handleSendMessage(fid, `${label} ikram ettim! ${note}`, true);
              showToast(`${label} gönderildi (-${cost} Altın)`);
              return true;
            }}
          />
        );
        break;
      case 'musicBox':
        screen = (
          <MusicBoxScreen
            venue={getVenue(activeOverlay.venueId)}
            coins={state.profile.coins}
            onBack={popOverlay}
            onSpendCoins={handleSpendCoins}
            onNotify={showToast}
          />
        );
        break;
      case 'secretMenu':
        screen = (
          <SecretMenuScreen
            venue={getVenue(activeOverlay.venueId)}
            coins={state.profile.coins}
            onBack={popOverlay}
            onSpendCoins={handleSpendCoins}
            onNotify={showToast}
          />
        );
        break;
      case 'venuePerks':
        screen = (
          <VenuePerksScreen
            venue={getVenue(activeOverlay.venueId)}
            onBack={popOverlay}
            onClaimDeal={handleClaimDeal}
            onOpenMerchant={(vid) => pushOverlay({ type: 'merchant', venueId: vid })}
          />
        );
        break;
      case 'merchant':
        screen = (
          <MerchantDashboardScreen
            venue={getVenue(activeOverlay.venueId)}
            onBack={popOverlay}
            onNotify={showToast}
          />
        );
        break;
      case 'reels':
        screen = (
          <VenueReelsScreen
            venues={state.venues}
            onBack={popOverlay}
            onOpenCheckIn={(vid) => {
              clearOverlays();
              openCheckInFlow(vid);
            }}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
            onNotify={showToast}
          />
        );
        break;
      case 'socialSearch':
        screen = (
          <SocialSearchScreen
            venues={state.venues}
            curatedLists={state.curatedLists}
            onBack={popOverlay}
            onOpenLists={() => pushOverlay({ type: 'lists' })}
            onOpenReels={() => pushOverlay({ type: 'reels' })}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
            onNotify={showToast}
          />
        );
        break;
      case 'mayorships':
        screen = (
          <MayorshipsScreen
            venues={state.venues}
            onBack={popOverlay}
            onOpenCheckIn={(vid) => {
              clearOverlays();
              openCheckInFlow(vid);
            }}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
          />
        );
        break;
      case 'history':
        screen = (
          <CheckInHistoryScreen
            checkIns={state.checkIns}
            venues={state.venues}
            onBack={popOverlay}
            onOpenCheckInDetail={(id) => pushOverlay({ type: 'checkInDetail', checkInId: id })}
          />
        );
        break;
      case 'passport':
        screen = (
          <CityPassportScreen
            city={state.profile.city}
            onBack={popOverlay}
            onNotify={showToast}
          />
        );
        break;
      case 'wrapped':
        screen = (
          <CityWrappedScreen
            profile={state.profile}
            onBack={popOverlay}
            onClaimShareBonus={() => {
              setState((prev) => ({
                ...prev,
                profile: { ...prev.profile, coins: prev.profile.coins + 25 },
              }));
              showToast('Haftalık özet paylaşıldı (+25 Altın)');
            }}
          />
        );
        break;
      case 'quests':
        screen = (
          <WeeklyQuestsScreen
            quests={state.quests}
            coins={state.profile.coins}
            streakWeeks={state.profile.streakWeeks}
            onBack={popOverlay}
            onClaimQuest={handleClaimQuest}
          />
        );
        break;
      case 'stats':
        screen = (
          <StatsScreen
            profile={state.profile}
            venues={state.venues}
            onBack={popOverlay}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
          />
        );
        break;
      case 'lists':
        screen = (
          <CuratedListsScreen
            lists={state.curatedLists}
            venues={state.venues}
            onBack={popOverlay}
            onOpenMap={() => {
              clearOverlays();
              setActiveTab('map');
            }}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
            onNotify={showToast}
          />
        );
        break;
      case 'stickerAlbum':
        screen = (
          <StickerAlbumScreen
            stickers={state.stickers}
            coins={state.profile.coins}
            onBack={popOverlay}
            onUnlockOrUpgrade={handleUnlockOrUpgradeSticker}
          />
        );
        break;
      case 'editProfile':
        screen = (
          <EditProfileScreen
            profile={state.profile}
            onBack={popOverlay}
            onSave={(name, handle, city, bio) => {
              const initials = name
                .split(/\s+/)
                .map((p) => p[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              setState((prev) => ({
                ...prev,
                profile: {
                  ...prev.profile,
                  name,
                  handle,
                  city,
                  bio,
                  initials: initials || prev.profile.initials,
                },
              }));
              showToast('Profilin güncellendi');
            }}
          />
        );
        break;
      case 'goldShop':
        screen = (
          <GoldShopScreen
            items={state.shopItems}
            coins={state.profile.coins}
            activeFrame={state.profile.activeFrame}
            onBack={popOverlay}
            onBuyOrEquip={handleBuyOrEquipShopItem}
          />
        );
        break;
      case 'checkInDetail': {
        const ci =
          state.checkIns.find((c) => c.id === activeOverlay.checkInId) ??
          state.checkIns[0];
        screen = ci ? (
          <CheckInDetailScreen
            checkIn={ci}
            venue={state.venues.find((v) => v.id === ci.venueId)}
            onBack={popOverlay}
            onToggleLike={handleToggleLike}
            onAddComment={handleAddComment}
            onOpenVenue={(vid) => {
              clearOverlays();
              setOpenVenueId(vid);
            }}
            onNotify={showToast}
          />
        ) : null;
        break;
      }
    }

    return (
      <>
        {screen}
        {toastNode}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] transition-colors duration-200">
      {/* Compact Sticky Header (Mobile + Desktop) */}
      <header className="sticky top-0 z-30 h-14 bg-[var(--surface-lowest)]/95 backdrop-blur-md border-b border-[var(--outline-variant)] pt-safe">
        <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-4">
          {/* Zone 1: Brand mark */}
          <button
            type="button"
            onClick={() => setActiveTab('feed')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BrandMark size={28} />
            <span className="font-display font-extrabold text-xl tracking-tight text-[#C25300] dark:text-[#FF9F1C]">
              Swarm
            </span>
          </button>

          {/* Zone 2: Desktop single-line nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-bold whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'text-[#C25300] dark:text-[#FFB691] border-b-2 border-[#C25300] dark:border-[#FFB691]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary action + compact coins/theme */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('profile');
                setProfileSubTab('shop');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-[#FFF1EB] dark:bg-[#342721] text-[#7C5800] dark:text-[#FFDB9D] font-mono-num text-xs font-bold cursor-pointer"
              title="Altın bakiyen"
            >
              <Coins className="w-3.5 h-3.5 text-[#FFB800]" />
              {state.profile.coins}
            </button>

            <button
              type="button"
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, darkMode: !prev.settings.darkMode },
                }))
              }
              aria-label="Tema değiştir"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
            >
              {state.settings.darkMode ? (
                <Sun className="w-4.5 h-4.5 text-[#FFB800]" />
              ) : (
                <Moon className="w-4.5 h-4.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => pushOverlay({ type: 'notifications' })}
              aria-label="Bildirimler"
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface-low)] cursor-pointer"
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#C25300] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => openCheckInFlow()}
              className="hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Check-in Yap
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Layout */}
      <main className="max-w-7xl mx-auto px-4 py-4 pb-24 lg:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar (Desktop only) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 space-y-4">
          <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#FFEAE1] dark:bg-[#342721] flex items-center justify-center text-[#C25300] dark:text-[#FFB691] font-display font-extrabold text-base shrink-0">
                {state.profile.initials}
              </div>
              <div className="min-w-0">
                <div className="font-display font-extrabold text-sm text-[var(--text-main)] truncate">
                  {state.profile.name}
                </div>
                <div className="text-xs text-[var(--text-muted)] truncate">
                  {state.profile.city}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--outline-variant)] text-center">
              <div>
                <div className="font-mono-num text-sm font-bold text-[#9A4100] dark:text-[#FFB691]">
                  {state.profile.streakWeeks}h
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">Seri</div>
              </div>
              <div>
                <div className="font-mono-num text-sm font-bold text-[#7C5800] dark:text-[#FFDB9D]">
                  {myMayorshipCount}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">Başkanlık</div>
              </div>
              <div>
                <div className="font-mono-num text-sm font-bold text-[var(--text-main)]">
                  {state.profile.totalCheckIns}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">Check-in</div>
              </div>
            </div>
          </div>

          <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-2.5">
            <h3 className="font-display font-bold text-sm text-[var(--text-main)]">
              Haftalık Görevler
            </h3>
            {state.quests.map((q) => (
              <div key={q.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-main)] font-bold truncate pr-2">
                    {q.title}
                  </span>
                  <span className="font-mono-num text-[var(--text-muted)] shrink-0">
                    {Math.min(q.progress, q.target)}/{q.target}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--surface-low)] overflow-hidden">
                  <div
                    style={{
                      width: `${Math.min(100, Math.round((q.progress / q.target) * 100))}%`,
                    }}
                    className="h-full rounded-full bg-[#FF9F1C]"
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                setActiveTab('profile');
                setProfileSubTab('shop');
              }}
              className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline pt-1 cursor-pointer"
            >
              Ödülleri ve dükkanı aç
            </button>
          </div>
        </aside>

        {/* Center Main Content */}
        <section className="lg:col-span-6 min-w-0">
          {activeTab === 'feed' && (
            <FeedView
              profile={state.profile}
              friends={state.friends}
              venues={state.venues}
              checkIns={state.checkIns}
              stickers={state.stickers}
              miniEvents={state.miniEvents}
              onToggleLike={handleToggleLike}
              onOpenComments={(id) => setOpenCommentsId(id)}
              onOpenVenue={(id) => setOpenVenueId(id)}
              onWaveFriend={handleWaveFriend}
              onSendCoffee={handleSendCoffee}
              onUpdateStatusNote={handleUpdateStatusNote}
              onToggleEventJoin={handleToggleEventJoin}
              onOpenCheckIn={openCheckInFlow}
              onOpenVenueMoment={handleOpenVenueMoment}
              onOpenMicroMeetups={() => setMeetupsOpen(true)}
              onOpenCityEvents={() => setCityEventsOpen(true)}
              onOpenMapTab={() => setActiveTab('map')}
              onOpenSocialTab={(sub) => {
                setSocialSubTab(sub);
                setActiveTab('social');
              }}
              onOpenStreaks={() => setStreaksOpen(true)}
              onOpenFriends={() => setFriendsOpen(true)}
              onOpenFriendProfile={(fid) => setOpenFriendId(fid)}
              onOpenReels={() => pushOverlay({ type: 'reels' })}
              onOpenSocialSearch={() => pushOverlay({ type: 'socialSearch' })}
              onOpenCuratedLists={() => pushOverlay({ type: 'lists' })}
              onOpenTasteMatches={() => pushOverlay({ type: 'tasteMatches' })}
              onOpenPlans={() => pushOverlay({ type: 'plans' })}
              onOpenCheckInDetail={(id) => pushOverlay({ type: 'checkInDetail', checkInId: id })}
            />
          )}

          {activeTab === 'map' && (
            <MapDiscoverView
              venues={state.venues}
              curatedLists={state.curatedLists}
              onOpenVenue={(id) => setOpenVenueId(id)}
              onOpenCheckIn={openCheckInFlow}
              onAddVenue={handleAddVenue}
              onOpenPlans={() => pushOverlay({ type: 'plans' })}
              onOpenCuratedLists={() => pushOverlay({ type: 'lists' })}
            />
          )}

          {activeTab === 'social' && (
            <SocialView
              profile={state.profile}
              friends={state.friends}
              venues={state.venues}
              threads={state.threads}
              notifications={state.notifications}
              nightRoutes={state.nightRoutes}
              subTab={socialSubTab}
              onSubTabChange={setSocialSubTab}
              onSendMessage={handleSendMessage}
              onMarkThreadRead={handleMarkThreadRead}
              onMarkNotificationsRead={handleMarkNotificationsRead}
              onAcceptWave={handleAcceptWave}
              onWaveFriend={handleWaveFriend}
              onToggleRouteJoin={handleToggleRouteJoin}
              onOpenVenue={(id) => setOpenVenueId(id)}
              onOpenMicroMeetups={() => setMeetupsOpen(true)}
              onOpenCityEvents={() => setCityEventsOpen(true)}
              initialChatFriendId={selectedChatFriendId ?? undefined}
              onOpenFriendProfile={(fid) => setOpenFriendId(fid)}
              onOpenFullChat={(fid) => {
                handleMarkThreadRead(fid);
                setChatFriendId(fid);
              }}
              onOpenQuests={() => pushOverlay({ type: 'quests' })}
              onOpenShop={() => pushOverlay({ type: 'goldShop' })}
              onOpenSquadNight={() => pushOverlay({ type: 'squadNight' })}
              onOpenPlans={() => pushOverlay({ type: 'plans' })}
              onOpenNotificationsScreen={() => pushOverlay({ type: 'notifications' })}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              profile={state.profile}
              venues={state.venues}
              checkIns={state.checkIns}
              stickers={state.stickers}
              quests={state.quests}
              shopItems={state.shopItems}
              streakFreezeCount={state.settings.streakFreezeCount}
              subTab={profileSubTab}
              onSubTabChange={setProfileSubTab}
              onOpenSettings={() => setSettingsOpen(true)}
              onOpenVenue={(id) => setOpenVenueId(id)}
              onUpdateProfile={handleUpdateProfile}
              onUnlockOrUpgradeSticker={handleUnlockOrUpgradeSticker}
              onClaimQuest={handleClaimQuest}
              onBuyOrEquipShopItem={handleBuyOrEquipShopItem}
              onOpenFriends={() => setFriendsOpen(true)}
              onOpenProfileScreen={(scr) => {
                const map = {
                  wrapped: 'wrapped',
                  passport: 'passport',
                  lists: 'lists',
                  stats: 'stats',
                  edit: 'editProfile',
                  stickers: 'stickerAlbum',
                  mayorships: 'mayorships',
                  history: 'history',
                  quests: 'quests',
                  shop: 'goldShop',
                } as const;
                pushOverlay({ type: map[scr] });
              }}
            />
          )}
        </section>

        {/* Right Sidebar (Desktop only) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 space-y-4">
          <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#FF9F1C]" />
                Öne Çıkan Duraklar
              </h3>
            </div>
            <div className="space-y-2.5">
              {state.venues.slice(0, 4).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setOpenVenueId(v.id)}
                  className="w-full flex items-center justify-between gap-2 text-left hover:bg-[var(--surface-low)] p-2 -mx-2 rounded-[10px] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--text-main)] truncate flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#1D8FE1] shrink-0" />
                      {v.name}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {v.district} · Başkan: {v.mayorName.split(' ')[0]}
                    </div>
                  </div>
                  <span className="font-mono-num text-xs font-bold text-[#9A4100] dark:text-[#FFB691] shrink-0">
                    %{v.energyLevel}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-[16px] p-4 space-y-2.5">
            <h3 className="font-display font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
              <Crown className="w-4 h-4 text-[#FFB800]" />
              Haftanın Liderleri
            </h3>
            {state.friends
              .slice()
              .sort((a, b) => b.weeklyCoins - a.weeklyCoins)
              .slice(0, 3)
              .map((f, i) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setOpenFriendId(f.id)}
                  className="w-full flex items-center justify-between text-xs hover:bg-[var(--surface-low)] px-2 py-1.5 -mx-2 rounded-[10px] transition-colors cursor-pointer"
                >
                  <span className="text-[var(--text-main)] font-bold truncate">
                    #{i + 1} {f.name}
                  </span>
                  <span className="font-mono-num font-bold text-[#7C5800] dark:text-[#FFDB9D]">
                    {f.weeklyCoins}
                  </span>
                </button>
              ))}
            <button
              type="button"
              onClick={() => {
                setActiveTab('social');
                setSocialSubTab('leaderboard');
              }}
              className="text-xs font-bold text-[#00609B] dark:text-[#9BCBFF] hover:underline pt-1 cursor-pointer"
            >
              Tam sıralamayı gör
            </button>
          </div>
        </aside>
      </main>

      {/* Mobile Bottom Navigation Bar with Central Elevated Swarm Check-in Button */}
      <nav
        aria-label="Alt navigasyon"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface-lowest)]/95 backdrop-blur-md border-t border-[var(--outline-variant)] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-16 px-2">
          {navItems.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                  active ? 'text-[#C25300] dark:text-[#FFB691]' : 'text-[var(--text-muted)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-bold leading-none">{item.label}</span>
              </button>
            );
          })}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => openCheckInFlow()}
              aria-label="Check-in Yap"
              className="-mt-6 w-14 h-14 rounded-full bg-[#C25300] hover:bg-[#9A4100] text-white flex items-center justify-center shadow-lg shadow-[#C25300]/35 ring-4 ring-[var(--bg)] active:scale-95 transition-transform cursor-pointer"
            >
              <Plus className="w-7 h-7 stroke-[2.6]" />
            </button>
          </div>

          {navItems.slice(2).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                  active ? 'text-[#C25300] dark:text-[#FFB691]' : 'text-[var(--text-muted)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-bold leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals & Sheets */}
      {checkInOpen && (
        <CheckInModal
          venues={state.venues}
          friends={state.friends}
          stickers={state.stickers}
          initialVenueId={checkInVenueId}
          onClose={() => setCheckInOpen(false)}
          onConfirm={handleConfirmCheckIn}
        />
      )}

      {openVenue && (
        <VenueDetailSheet
          venue={openVenue}
          recentCheckIns={state.checkIns.filter((c) => c.venueId === openVenue.id)}
          onClose={() => setOpenVenueId(null)}
          onCheckIn={(vid) => openCheckInFlow(vid)}
          onClaimDeal={handleClaimDeal}
          onVotePoll={handleVotePoll}
          onAddTip={handleAddTip}
          onToggleTipLike={handleToggleTipLike}
          onOpenMoment={handleOpenVenueMoment}
          onOpenVenueScreen={(scr, vid) => {
            if (scr === 'lounge') pushOverlay({ type: 'venueLounge', venueId: vid });
            else if (scr === 'radar') pushOverlay({ type: 'meetRadar', venueId: vid });
            else if (scr === 'pulse') pushOverlay({ type: 'venuePulse', venueId: vid });
            else if (scr === 'wall') pushOverlay({ type: 'venueWall', venueId: vid });
            else if (scr === 'music') pushOverlay({ type: 'musicBox', venueId: vid });
            else if (scr === 'perks') pushOverlay({ type: 'venuePerks', venueId: vid });
            else if (scr === 'secret') pushOverlay({ type: 'secretMenu', venueId: vid });
            else if (scr === 'search') pushOverlay({ type: 'socialSearch' });
            else if (scr === 'reels') pushOverlay({ type: 'reels' });
          }}
        />
      )}

      {openCheckInForComments && (
        <CommentsSheet
          checkIn={openCheckInForComments}
          venue={state.venues.find((v) => v.id === openCheckInForComments.venueId)}
          onClose={() => setOpenCommentsId(null)}
          onAddComment={handleAddComment}
        />
      )}

      {/* Subtle Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#251913] dark:bg-[#F5DED4] text-white dark:text-[#251913] text-xs font-bold shadow-lg animate-surface-enter whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
