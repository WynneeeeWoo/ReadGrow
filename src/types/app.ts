export type TabId = 'pet' | 'books' | 'circles' | 'settings';

export type BookStatus = 'reading' | 'finished' | 'want';

export type CircleCategory = 'class' | 'grade' | 'interest';

export type CircleVisibility = 'Class 仅班级' | 'Grade 仅年级' | 'Private 仅自己';
export type PostingPermission = 'Cards 预设卡' | 'Moderated 老师审核' | 'Read Only 仅浏览';

export interface BookItem {
  id: string;
  title: string;
  titleZh: string;
  coverUrl: string;
  status: BookStatus;
  progress: number;
  todayMinutes?: number;
  xpReward?: number;
  quote?: string;
  recommendedBy?: string;
  category: string;
}

export interface PetAccessory {
  id: string;
  name: string;
  nameZh: string;
  icon: string;
  unlocked: boolean;
  unlockHint: string;
}

export interface PetState {
  name: string;
  level: number;
  xp: number;
  maxXp: number;
  category: string;
  habitat: string;
  mood: string;
  message: string;
  avatarUrl: string;
  equippedAccessoryId: string | null;
}

export interface CirclePost {
  id: string;
  circles: CircleCategory[];
  authorName: string;
  petName: string;
  avatarUrl: string;
  classLabel: string;
  timeAgo: string;
  badgeText: string;
  badgeVariant: 'berry' | 'tertiary';
  bookId: string;
  bookTitle: string;
  bookCoverUrl: string;
  quote: string;
  cheered: boolean;
  cheerCount: number;
  savedToWant: boolean;
}

export interface LibraryPick {
  id: string;
  shelfCode: string;
  statusLabel: string;
  title: string;
  locationText: string;
  coverUrl: string;
  pinned: boolean;
}

export interface ParentControls {
  parentModeActive: boolean;
  circleVisibility: CircleVisibility;
  postingPermission: PostingPermission;
  virtualStickersOnly: boolean;
  dailyLimitMinutes: number;
  usedEntertainmentMinutes: number;
}

export interface AppState {
  activeTab: TabId;
  hasUnreadCircles: boolean;
  todayMinutes: number;
  dailyGoalMinutes: number;
  weeklyMinutes: number;
  booksReadCount: number;
  pet: PetState;
  accessories: PetAccessory[];
  books: BookItem[];
  posts: CirclePost[];
  libraryPicks: LibraryPick[];
  parentControls: ParentControls;
}
