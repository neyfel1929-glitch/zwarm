export type VenueCategory = 'Kafe' | 'Restoran' | 'Bar' | 'Park' | 'Fırın' | 'Kültür';

export type NavTab = 'feed' | 'map' | 'social' | 'profile';

export type SocialSubTab = 'leaderboard' | 'messages' | 'notifications' | 'radar';

export type ProfileSubTab = 'stickers' | 'mayorships' | 'passport' | 'shop';

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  city: string;
  bio: string;
  avatar: string;
  initials: string;
  coins: number;
  streakWeeks: number;
  totalCheckIns: number;
  activeFrame: 'none' | 'gold' | 'ember' | 'sea';
  statusNote: string;
  statusUpdatedAt: number;
}

export interface Friend {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  initials: string;
  color: string;
  statusNote: string;
  lastVenueId: string;
  lastSeenAt: number;
  streakWeeks: number;
  weeklyCoins: number;
  isFavorite: boolean;
  isOnlineNearby: boolean;
  distanceLabel: string;
  sharedTaste: string;
  wavedToday?: boolean;
}

export interface VenueDeal {
  id: string;
  title: string;
  detail: string;
  claimed?: boolean;
}

export interface VenueTip {
  id: string;
  authorName: string;
  text: string;
  isSecretMenu?: boolean;
  createdAt: number;
  likes: number;
  likedByMe?: boolean;
}

export interface VenuePollOption {
  id: string;
  label: string;
  votes: number;
}

export interface VenuePoll {
  id: string;
  question: string;
  options: VenuePollOption[];
  votedOptionId?: string;
}

export interface Venue {
  id: string;
  name: string;
  category: VenueCategory;
  district: string;
  address: string;
  distanceMeters: number;
  x: number; // map percentage 0-100
  y: number; // map percentage 0-100
  image?: string;
  energyLevel: number; // 0-100 live crowd energy
  mayorName: string;
  mayorId: string;
  mayorVisits: number;
  myVisits: number;
  totalCheckIns: number;
  deals: VenueDeal[];
  tips: VenueTip[];
  poll?: VenuePoll;
  tags: string[];
}

export interface CheckInComment {
  id: string;
  authorName: string;
  authorInitials: string;
  authorColor: string;
  text: string;
  createdAt: number;
}

export interface CheckIn {
  id: string;
  userId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar?: string;
  authorInitials: string;
  authorColor: string;
  venueId: string;
  note: string;
  photo?: string;
  stickerId?: string;
  createdAt: number;
  coinsEarned: number;
  likedByMe: boolean;
  likeCount: number;
  isMayorCheckIn?: boolean;
  withFriends?: string[];
  visibility: 'friends' | 'public' | 'private';
  comments: CheckInComment[];
  coffeeSent?: boolean;
}

export interface Sticker {
  id: string;
  name: string;
  description: string;
  category: string;
  accent: string;
  icon: 'coffee' | 'crown' | 'flame' | 'map' | 'music' | 'sun' | 'croissant' | 'heart';
  unlocked: boolean;
  level: number;
  maxLevel: number;
  unlockCost: number;
  upgradeCost: number;
}

export interface Quest {
  id: string;
  title: string;
  detail: string;
  progress: number;
  target: number;
  rewardCoins: number;
  claimed: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  category: 'frame' | 'boost' | 'perk';
  owned: boolean;
  frameValue?: 'gold' | 'ember' | 'sea';
}

export interface CuratedList {
  id: string;
  title: string;
  curator: string;
  summary: string;
  venueIds: string[];
}

export interface MiniEvent {
  id: string;
  title: string;
  venueId: string;
  timeLabel: string;
  attendeeCount: number;
  joined: boolean;
}

export interface MicroMeetup {
  id: string;
  title: string;
  hostName: string;
  venueId: string;
  spotLabel: string;
  remainingLabel: string;
  spotsLeftLabel?: string;
  attendeeCount: number;
  joined: boolean;
  createdByMe?: boolean;
}

export interface CityEvent {
  id: string;
  category: 'sport' | 'culture' | 'music';
  title: string;
  timeAndPlace: string;
  venueId: string;
  description: string;
  attendeeCount: number;
  joined: boolean;
  rewardClaimed?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'friend';
  text: string;
  createdAt: number;
  treatSent?: boolean;
}

export interface MessageThread {
  friendId: string;
  unread: number;
  messages: ChatMessage[];
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'wave' | 'mayor' | 'coffee' | 'quest';
  actorName: string;
  text: string;
  createdAt: number;
  read: boolean;
  actionAccepted?: boolean;
  friendId?: string;
}

export interface NightRoute {
  id: string;
  title: string;
  hostName: string;
  timeLabel: string;
  venueIds: string[];
  members: string[];
  joined: boolean;
}

export interface AppSettings {
  darkMode: boolean;
  ghostMode: boolean;
  shareExactDistance: boolean;
  notificationsEnabled: boolean;
  streakFreezeCount: number;
  shareNeighborhood?: boolean;
  allowTagging?: boolean;
  notifyMayorship?: boolean;
  notifyNearbyFriends?: boolean;
  notifyWeeklyLeaderboard?: boolean;
}

export interface SwarmState {
  profile: UserProfile;
  friends: Friend[];
  venues: Venue[];
  checkIns: CheckIn[];
  stickers: Sticker[];
  quests: Quest[];
  shopItems: ShopItem[];
  curatedLists: CuratedList[];
  miniEvents: MiniEvent[];
  threads: MessageThread[];
  notifications: NotificationItem[];
  nightRoutes: NightRoute[];
  settings: AppSettings;
}
