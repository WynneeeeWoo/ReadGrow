import { useEffect, useState } from 'react';
import { BottomTabBar } from './components/BottomTabBar';
import { CirclesView } from './components/CirclesView';
import { HeaderBar } from './components/HeaderBar';
import {
  DressUpModal,
  LogReadingModal,
  PetSnapModal,
  QuickMenuModal,
} from './components/Modals';
import { PetHomeView } from './components/PetHomeView';
import { ReadingSpaceView } from './components/ReadingSpaceView';
import { SettingsView } from './components/SettingsView';
import { INITIAL_STATE } from './data/initialData';
import {
  AppState,
  CircleCategory,
  CircleVisibility,
  PostingPermission,
  TabId,
} from './types/app';

const STORAGE_KEY = 'read_and_grow_state_v1';

const VISIBILITY_OPTIONS: CircleVisibility[] = [
  'Class 仅班级',
  'Grade 仅年级',
  'Private 仅自己',
];

const POSTING_OPTIONS: PostingPermission[] = [
  'Cards 预设卡',
  'Moderated 老师审核',
  'Read Only 仅浏览',
];

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || !parsed.pet || !Array.isArray(parsed.books)) {
      return INITIAL_STATE;
    }
    return parsed;
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [logModalBookId, setLogModalBookId] = useState<string | null>(null);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [isDressModalOpen, setIsDressModalOpen] = useState(false);
  const [isSnapModalOpen, setIsSnapModalOpen] = useState(false);
  const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string) => {
    setToast(message);
  };

  const currentBook =
    state.books.find((b) => b.status === 'reading') ?? state.books[0];

  const equippedAccessory =
    state.accessories.find((a) => a.id === state.pet.equippedAccessoryId) ?? null;

  const grantPetXp = (prev: AppState, deltaXp: number) => {
    let nextXp = prev.pet.xp + deltaXp;
    let nextLevel = prev.pet.level;
    while (nextXp >= prev.pet.maxXp) {
      nextXp -= prev.pet.maxXp;
      nextLevel += 1;
    }
    const unlockedCrown = nextLevel >= 5;
    return {
      nextXp,
      nextLevel,
      accessories: prev.accessories.map((acc) =>
        acc.id === 'antenna_crown' && unlockedCrown
          ? { ...acc, unlocked: true }
          : acc
      ),
    };
  };

  const handleSelectTab = (tab: TabId) => {
    setState((prev) => ({
      ...prev,
      activeTab: tab,
      hasUnreadCircles: tab === 'circles' ? false : prev.hasUnreadCircles,
    }));
  };

  const handleToggleParentMode = () => {
    setState((prev) => {
      const nextParentActive = !prev.parentControls.parentModeActive;
      return {
        ...prev,
        activeTab: nextParentActive ? 'settings' : prev.activeTab,
        parentControls: {
          ...prev.parentControls,
          parentModeActive: nextParentActive,
        },
      };
    });
    showToast(
      state.parentControls.parentModeActive
        ? 'Exited Parent Mode · 已退出家长模式'
        : 'Parent Controls opened · 已进入家长管理'
    );
  };

  const handleFeedBook = () => {
    if (
      state.parentControls.usedEntertainmentMinutes >=
      state.parentControls.dailyLimitMinutes
    ) {
      setState((prev) => ({
        ...prev,
        pet: {
          ...prev.pet,
          mood: 'Resting 休息中',
          message:
            '"Pet play timer is full today! Log reading anytime to keep growing! 今日娱乐时间到啦，随时可以打卡阅读哦！"',
        },
      }));
      showToast('Daily pet play limit reached · Reading logs are never blocked');
      return;
    }

    setState((prev) => {
      const { nextXp, nextLevel, accessories } = grantPetXp(prev, 15);
      const leveledUp = nextLevel > prev.pet.level;
      return {
        ...prev,
        accessories,
        parentControls: {
          ...prev.parentControls,
          usedEntertainmentMinutes:
            prev.parentControls.usedEntertainmentMinutes + 1,
        },
        pet: {
          ...prev.pet,
          xp: nextXp,
          level: nextLevel,
          mood: leveledUp ? 'Leveled Up! 升级啦' : 'Delighted 开心',
          message:
            '"Yum! Solar System facts give me +15 XP! 吸收了太阳系知识！"',
        },
      };
    });
  };

  const handleSelectAccessory = (accessoryId: string | null) => {
    const selected = state.accessories.find((a) => a.id === accessoryId);
    setState((prev) => ({
      ...prev,
      pet: {
        ...prev.pet,
        equippedAccessoryId: accessoryId,
        mood: selected ? 'Stylish 酷炫' : 'Curious 好奇',
        message: selected
          ? `"${selected.name} equipped! Ready for Chapter 5! ${selected.nameZh}已戴好！"`
          : '"Back to classic Space Lab look! 换回经典太空造型啦！"',
      },
    }));
  };

  const handleOpenPetSnap = () => {
    setState((prev) => ({
      ...prev,
      pet: {
        ...prev.pet,
        mood: 'Starry 闪耀',
        message:
          '"Reading Card snapshot ready! 生成了今日阅读宠物卡！"',
      },
    }));
    setIsSnapModalOpen(true);
  };

  const handleOpenLogModal = (bookId?: string) => {
    setLogModalBookId(bookId ?? currentBook.id);
    setIsLogModalOpen(true);
  };

  const handleSaveReadingLog = (
    bookId: string,
    minutes: number,
    thought: string
  ) => {
    const xpGain = minutes >= 30 ? 35 : minutes >= 20 ? 25 : 20;
    const progressGain = Math.max(8, Math.round(minutes * 0.6));

    setState((prev) => {
      let finishedNow = false;
      const nextBooks = prev.books.map((book) => {
        if (book.id !== bookId) return book;
        const nextProgress = Math.min(100, book.progress + progressGain);
        const becomesFinished = nextProgress >= 100 && book.status !== 'finished';
        if (becomesFinished) finishedNow = true;
        return {
          ...book,
          status: nextProgress >= 100 ? ('finished' as const) : ('reading' as const),
          progress: nextProgress,
          todayMinutes: (book.todayMinutes ?? 0) + minutes,
          quote: thought ? `"${thought}"` : book.quote,
        };
      });

      const { nextXp, nextLevel, accessories } = grantPetXp(
        prev,
        finishedNow ? xpGain + 40 : xpGain
      );

      return {
        ...prev,
        todayMinutes: prev.todayMinutes + minutes,
        weeklyMinutes: prev.weeklyMinutes + minutes,
        booksReadCount: prev.booksReadCount + (finishedNow ? 1 : 0),
        books: nextBooks,
        accessories,
        pet: {
          ...prev.pet,
          xp: nextXp,
          level: nextLevel,
          mood: finishedNow ? 'Proud 自豪' : 'Growing 成长中',
          message: `"Logged +${minutes} reading mins! Keep exploring! 阅读打卡成功！"`,
        },
      };
    });

    setIsLogModalOpen(false);
    showToast(`Logged ${minutes} min · +${xpGain} Growth XP!`);
  };

  const handleStartReadingBook = (bookId: string) => {
    const target = state.books.find((b) => b.id === bookId);
    if (!target) return;
    setState((prev) => ({
      ...prev,
      books: prev.books.map((b) =>
        b.id === bookId
          ? { ...b, status: 'reading', progress: Math.max(b.progress, 5), todayMinutes: 0 }
          : b
      ),
    }));
    showToast(`Started reading ${target.title} · 已加入正在读`);
  };

  const handleToggleCheer = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post;
        const nextCheered = !post.cheered;
        return {
          ...post,
          cheered: nextCheered,
          cheerCount: nextCheered ? post.cheerCount + 1 : post.cheerCount - 1,
        };
      }),
    }));
  };

  const handleToggleWantFromPost = (postId: string) => {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;

    setState((prev) => {
      const nextSaved = !post.savedToWant;
      const alreadyOnShelf = prev.books.some((b) => b.id === post.bookId);
      const nextBooks =
        nextSaved && !alreadyOnShelf
          ? [
              ...prev.books,
              {
                id: post.bookId,
                title: post.bookTitle,
                titleZh: post.bookTitle,
                coverUrl: post.bookCoverUrl,
                status: 'want' as const,
                progress: 0,
                recommendedBy: `Recommended by ${post.authorName}`,
                category: 'Story',
              },
            ]
          : prev.books;

      return {
        ...prev,
        books: nextBooks,
        posts: prev.posts.map((p) =>
          p.id === postId ? { ...p, savedToWant: nextSaved } : p
        ),
      };
    });

    showToast(
      !post.savedToWant
        ? `Saved ${post.bookTitle} to Want to Read · 已加入想读书架`
        : 'Removed from saved list'
    );
  };

  const handleShareReadingCard = (circle: CircleCategory, quote: string) => {
    setState((prev) => ({
      ...prev,
      activeTab: 'circles',
      hasUnreadCircles: false,
      posts: [
        {
          id: `post-wynne-${Date.now()}`,
          circles: [circle],
          authorName: 'Wynne',
          petName: '小星芽',
          avatarUrl: prev.pet.avatarUrl,
          classLabel: 'Class 3B',
          timeAgo: 'Just now',
          badgeText: 'Pet Snap',
          badgeVariant: 'berry',
          bookId: currentBook.id,
          bookTitle: `${currentBook.title} ${currentBook.titleZh}`,
          bookCoverUrl: currentBook.coverUrl,
          quote: `"${quote}"`,
          cheered: false,
          cheerCount: 1,
          savedToWant: false,
        },
        ...prev.posts,
      ],
    }));
    setIsSnapModalOpen(false);
    showToast('Shared Reading Card to Circles · 阅读卡已分享');
  };

  const handleTogglePinShelf = (pickId: string) => {
    const pick = state.libraryPicks.find((p) => p.id === pickId);
    setState((prev) => ({
      ...prev,
      libraryPicks: prev.libraryPicks.map((p) =>
        p.id === pickId ? { ...p, pinned: !p.pinned } : p
      ),
    }));
    if (pick) {
      showToast(
        !pick.pinned
          ? `Pinned ${pick.shelfCode} (${pick.locationText})`
          : `Unpinned ${pick.shelfCode}`
      );
    }
  };

  const handleCycleCircleVisibility = () => {
    setState((prev) => {
      const idx = VISIBILITY_OPTIONS.indexOf(prev.parentControls.circleVisibility);
      const next = VISIBILITY_OPTIONS[(idx + 1) % VISIBILITY_OPTIONS.length];
      return {
        ...prev,
        parentControls: { ...prev.parentControls, circleVisibility: next },
      };
    });
  };

  const handleCyclePostingPermission = () => {
    setState((prev) => {
      const idx = POSTING_OPTIONS.indexOf(prev.parentControls.postingPermission);
      const next = POSTING_OPTIONS[(idx + 1) % POSTING_OPTIONS.length];
      return {
        ...prev,
        parentControls: { ...prev.parentControls, postingPermission: next },
      };
    });
  };

  const handleToggleVirtualStickers = () => {
    setState((prev) => ({
      ...prev,
      parentControls: {
        ...prev.parentControls,
        virtualStickersOnly: !prev.parentControls.virtualStickersOnly,
      },
    }));
  };

  const handleAdjustLimit = (delta: number) => {
    setState((prev) => ({
      ...prev,
      parentControls: {
        ...prev.parentControls,
        dailyLimitMinutes: Math.max(
          5,
          Math.min(45, prev.parentControls.dailyLimitMinutes + delta)
        ),
      },
    }));
  };

  const handleExitParentMode = () => {
    setState((prev) => ({
      ...prev,
      activeTab: 'pet',
      parentControls: { ...prev.parentControls, parentModeActive: false },
    }));
    showToast('Exited Parent Mode · 返回宠物主页');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    setIsQuickMenuOpen(false);
    showToast('Demo state restored · 已重置演示数据');
  };

  return (
    <div className="min-h-screen w-full bg-light-surface md:bg-[#F3E8ED] flex justify-center">
      <div className="min-h-screen w-full max-w-[448px] bg-light-surface flex flex-col justify-between md:border-x-2 md:border-light-on-surface relative">
        <div>
          <HeaderBar
            parentModeActive={state.parentControls.parentModeActive}
            onGoHome={() => handleSelectTab('pet')}
            onToggleParentMode={handleToggleParentMode}
            onOpenQuickMenu={() => setIsQuickMenuOpen(true)}
          />

          {state.activeTab === 'pet' && (
            <PetHomeView
              pet={state.pet}
              equippedAccessory={equippedAccessory}
              todayMinutes={state.todayMinutes}
              dailyGoalMinutes={state.dailyGoalMinutes}
              currentBook={currentBook}
              onFeedBook={handleFeedBook}
              onOpenDressUp={() => setIsDressModalOpen(true)}
              onOpenPetSnap={handleOpenPetSnap}
              onOpenLogModal={() => handleOpenLogModal(currentBook.id)}
              onOpenReadingSpace={() => handleSelectTab('books')}
            />
          )}

          {state.activeTab === 'books' && (
            <ReadingSpaceView
              weeklyMinutes={state.weeklyMinutes}
              booksReadCount={state.booksReadCount}
              books={state.books}
              onOpenLogModal={handleOpenLogModal}
              onStartReadingBook={handleStartReadingBook}
            />
          )}

          {state.activeTab === 'circles' && (
            <CirclesView
              posts={state.posts}
              postingPermission={state.parentControls.postingPermission}
              onToggleCheer={handleToggleCheer}
              onToggleWant={handleToggleWantFromPost}
              onOpenShareModal={handleOpenPetSnap}
            />
          )}

          {state.activeTab === 'settings' && (
            <SettingsView
              avatarUrl={state.pet.avatarUrl}
              libraryPicks={state.libraryPicks}
              parentControls={state.parentControls}
              onTogglePinShelf={handleTogglePinShelf}
              onCycleCircleVisibility={handleCycleCircleVisibility}
              onCyclePostingPermission={handleCyclePostingPermission}
              onToggleVirtualStickers={handleToggleVirtualStickers}
              onAdjustLimit={handleAdjustLimit}
              onExitParentMode={handleExitParentMode}
            />
          )}
        </div>

        <BottomTabBar
          activeTab={state.activeTab}
          hasUnreadCircles={state.hasUnreadCircles}
          onSelectTab={handleSelectTab}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-[380px] w-[calc(100%-2.5rem)] rounded-full bg-light-on-surface text-light-surface-container-lowest border-2 border-light-on-surface px-4 py-2 shadow-[0_3px_0_0_#FF6FA7] text-center font-label text-label-sm"
          >
            {toast}
          </div>
        )}
      </div>

      {isLogModalOpen && (
        <LogReadingModal
          books={state.books}
          initialBookId={logModalBookId ?? currentBook.id}
          onClose={() => setIsLogModalOpen(false)}
          onSave={handleSaveReadingLog}
        />
      )}

      {isDressModalOpen && (
        <DressUpModal
          accessories={state.accessories}
          equippedId={state.pet.equippedAccessoryId}
          onSelectAccessory={handleSelectAccessory}
          onClose={() => setIsDressModalOpen(false)}
        />
      )}

      {isSnapModalOpen && (
        <PetSnapModal
          pet={state.pet}
          currentBook={currentBook}
          todayMinutes={state.todayMinutes}
          parentControls={state.parentControls}
          onSharePost={handleShareReadingCard}
          onClose={() => setIsSnapModalOpen(false)}
        />
      )}

      {isQuickMenuOpen && (
        <QuickMenuModal
          usedMinutes={state.parentControls.usedEntertainmentMinutes}
          limitMinutes={state.parentControls.dailyLimitMinutes}
          onResetDemo={handleResetDemo}
          onClose={() => setIsQuickMenuOpen(false)}
        />
      )}
    </div>
  );
}
