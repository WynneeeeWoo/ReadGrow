const { INITIAL_STATE } = require('./initial-data');

const STORAGE_KEY = 'read_and_grow_state_v1';
const TABS = ['pet', 'books', 'circles', 'settings'];
const VISIBILITY_OPTIONS = ['Class 仅班级', 'Grade 仅年级', 'Private 仅自己'];
const POSTING_OPTIONS = ['Cards 预设卡', 'Moderated 老师审核', 'Read Only 仅浏览'];

function cloneInitialState() {
  return JSON.parse(JSON.stringify(INITIAL_STATE));
}

function isValidState(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      value.pet &&
      Array.isArray(value.books) &&
      value.books.length > 0 &&
      Array.isArray(value.accessories) &&
      Array.isArray(value.posts) &&
      Array.isArray(value.libraryPicks) &&
      value.parentControls
  );
}

function mergeState(saved) {
  const base = cloneInitialState();
  const books = saved.books.map((book) => {
    const seed = base.books.find((item) => item.id === book.id) || {};
    return Object.assign({}, book, {
      author: typeof book.author === 'string' ? book.author : (seed.author || ''),
      rating: typeof book.rating === 'number' ? book.rating : (seed.rating || 0)
    });
  });
  return Object.assign(base, saved, {
    books,
    pet: Object.assign(base.pet, saved.pet),
    parentControls: Object.assign(base.parentControls, saved.parentControls)
  });
}

function loadState() {
  try {
    const raw = wx.getStorageSync(STORAGE_KEY);
    const parsed = typeof raw === 'string' && raw ? JSON.parse(raw) : raw;
    if (!isValidState(parsed)) return cloneInitialState();
    const merged = mergeState(parsed);
    if (TABS.indexOf(merged.activeTab) === -1) merged.activeTab = 'pet';
    return merged;
  } catch (err) {
    return cloneInitialState();
  }
}

function saveState(state) {
  try {
    wx.setStorageSync(STORAGE_KEY, state);
  } catch (err) {}
}

function clearSavedState() {
  try {
    wx.removeStorageSync(STORAGE_KEY);
  } catch (err) {}
}

function getCurrentBook(state) {
  return state.books.find((book) => book.status === 'reading') || state.books[0];
}

function getEquippedAccessory(state) {
  return state.accessories.find((item) => item.id === state.pet.equippedAccessoryId) || null;
}

function grantPetXp(prev, deltaXp) {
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
    accessories: prev.accessories.map((item) =>
      item.id === 'antenna_crown' && unlockedCrown
        ? Object.assign({}, item, { unlocked: true })
        : item
    )
  };
}

function selectTab(state, tab) {
  if (TABS.indexOf(tab) === -1) return state;
  return Object.assign({}, state, {
    activeTab: tab,
    hasUnreadCircles: tab === 'circles' ? false : state.hasUnreadCircles
  });
}

function toggleParentMode(state) {
  const nextParentActive = !state.parentControls.parentModeActive;
  return {
    state: Object.assign({}, state, {
      activeTab: nextParentActive ? 'settings' : state.activeTab,
      parentControls: Object.assign({}, state.parentControls, {
        parentModeActive: nextParentActive
      })
    }),
    message: nextParentActive
      ? 'Parent Controls opened · 已进入家长管理'
      : 'Exited Parent Mode · 已退出家长模式'
  };
}

function feedBook(state) {
  if (
    state.parentControls.usedEntertainmentMinutes >=
    state.parentControls.dailyLimitMinutes
  ) {
    return {
      state: Object.assign({}, state, {
        pet: Object.assign({}, state.pet, {
          mood: 'Resting 休息中',
          message:
            '"Pet play timer is full today! Log reading anytime to keep growing! 今日娱乐时间到啦，随时可以打卡阅读哦！"'
        })
      }),
      message: 'Daily pet play limit reached · Reading logs are never blocked'
    };
  }

  const gained = grantPetXp(state, 15);
  const leveledUp = gained.nextLevel > state.pet.level;
  return {
    state: Object.assign({}, state, {
      accessories: gained.accessories,
      parentControls: Object.assign({}, state.parentControls, {
        usedEntertainmentMinutes: state.parentControls.usedEntertainmentMinutes + 1
      }),
      pet: Object.assign({}, state.pet, {
        xp: gained.nextXp,
        level: gained.nextLevel,
        mood: leveledUp ? 'Leveled Up! 升级啦' : 'Delighted 开心',
        message: '"Yum! Solar System facts give me +15 XP! 吸收了太阳系知识！"'
      })
    }),
    message: null
  };
}

function selectAccessory(state, accessoryId) {
  const selected = state.accessories.find((item) => item.id === accessoryId);
  return Object.assign({}, state, {
    pet: Object.assign({}, state.pet, {
      equippedAccessoryId: accessoryId || null,
      mood: selected ? 'Stylish 酷炫' : 'Curious 好奇',
      message: selected
        ? `"${selected.name} equipped! Ready for Chapter 5! ${selected.nameZh}已戴好！"`
        : '"Back to classic Space Lab look! 换回经典太空造型啦！"'
    })
  });
}

function preparePetSnap(state) {
  return Object.assign({}, state, {
    pet: Object.assign({}, state.pet, {
      mood: 'Starry 闪耀',
      message: '"Reading Card snapshot ready! 生成了今日阅读宠物卡！"'
    })
  });
}

function saveReadingLog(state, bookId, minutes, thought, bookInfo) {
  const mins = Math.max(1, Math.round(Number(minutes) || 30));
  const xpGain = mins >= 30 ? 35 : mins >= 20 ? 25 : 20;
  const progressGain = Math.max(8, Math.round(mins * 0.6));
  const info = bookInfo || {};
  const cleanTitle = info.title !== undefined ? String(info.title).trim() : '';
  const authorProvided = info.author !== undefined;
  const cleanAuthor = authorProvided ? String(info.author).trim() : '';
  const ratingProvided = info.rating !== undefined;
  const rating = ratingProvided ? Math.max(0, Math.min(5, Math.round(Number(info.rating) || 0))) : 0;
  const existingById = bookId ? state.books.find((book) => book.id === bookId) : null;

  let targetId = null;
  let createdNew = false;
  if (cleanTitle) {
    const byTitle = state.books.find((book) => book.title.toLowerCase() === cleanTitle.toLowerCase());
    if (byTitle) {
      targetId = byTitle.id;
    } else {
      targetId = `book-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      createdNew = true;
    }
  } else if (existingById) {
    targetId = existingById.id;
  }

  if (!targetId) return { state, message: null, bookId: null };

  let booksSource = state.books;
  if (!state.books.some((book) => book.id === targetId)) {
    createdNew = true;
    booksSource = [
      {
        id: targetId,
        title: cleanTitle,
        titleZh: '',
        author: cleanAuthor,
        rating,
        coverUrl: '/assets/images/book-custom.svg',
        status: 'reading',
        progress: 0,
        todayMinutes: 0,
        quote: '',
        category: 'Custom'
      }
    ].concat(state.books);
  }

  let finishedNow = false;
  const nextBooks = booksSource.map((book) => {
    if (book.id !== targetId) return book;
    const nextProgress = Math.min(100, book.progress + progressGain);
    const becomesFinished = nextProgress >= 100 && book.status !== 'finished';
    if (becomesFinished) finishedNow = true;
    return Object.assign({}, book, {
      author: authorProvided ? cleanAuthor : book.author || '',
      rating: ratingProvided ? rating : book.rating || 0,
      status: nextProgress >= 100 ? 'finished' : 'reading',
      progress: nextProgress,
      todayMinutes: (book.todayMinutes || 0) + mins,
      quote: thought ? `"${thought}"` : book.quote
    });
  });

  const gained = grantPetXp(state, finishedNow ? xpGain + 40 : xpGain);
  return {
    state: Object.assign({}, state, {
      todayMinutes: state.todayMinutes + mins,
      weeklyMinutes: state.weeklyMinutes + mins,
      booksReadCount: state.booksReadCount + (finishedNow ? 1 : 0),
      books: nextBooks,
      accessories: gained.accessories,
      pet: Object.assign({}, state.pet, {
        xp: gained.nextXp,
        level: gained.nextLevel,
        mood: finishedNow ? 'Proud 自豪' : 'Growing 成长中',
        message: `"Logged +${mins} reading mins! Keep exploring! 阅读打卡成功！"`
      })
    }),
    bookId: targetId,
    message: createdNew
      ? `Added & logged ${mins} min · 已添加书籍并打卡`
      : `Logged ${mins} min · +${xpGain} Growth XP!`
  };
}

function startReadingBook(state, bookId) {
  const target = state.books.find((book) => book.id === bookId);
  if (!target) return { state, message: null };
  return {
    state: Object.assign({}, state, {
      books: state.books.map((book) =>
        book.id === bookId
          ? Object.assign({}, book, {
              status: 'reading',
              progress: Math.max(book.progress, 5),
              todayMinutes: 0
            })
          : book
      )
    }),
    message: `Started reading ${target.title} · 已加入正在读`
  };
}

function toggleCheer(state, postId) {
  return Object.assign({}, state, {
    posts: state.posts.map((post) => {
      if (post.id !== postId) return post;
      const nextCheered = !post.cheered;
      return Object.assign({}, post, {
        cheered: nextCheered,
        cheerCount: nextCheered ? post.cheerCount + 1 : Math.max(0, post.cheerCount - 1)
      });
    })
  });
}

function toggleWantFromPost(state, postId) {
  const post = state.posts.find((item) => item.id === postId);
  if (!post) return { state, message: null };
  const nextSaved = !post.savedToWant;
  const alreadyOnShelf = state.books.some((book) => book.id === post.bookId);
  const nextBooks =
    nextSaved && !alreadyOnShelf
      ? state.books.concat([
          {
            id: post.bookId,
            title: post.bookTitle,
            titleZh: post.bookTitle,
            coverUrl: post.bookCoverUrl,
            status: 'want',
            progress: 0,
            recommendedBy: `Recommended by ${post.authorName}`,
            category: 'Story'
          }
        ])
      : state.books;

  return {
    state: Object.assign({}, state, {
      books: nextBooks,
      posts: state.posts.map((item) =>
        item.id === postId ? Object.assign({}, item, { savedToWant: nextSaved }) : item
      )
    }),
    message: nextSaved
      ? `Saved ${post.bookTitle} to Want to Read · 已加入想读书架`
      : 'Removed from saved list'
  };
}

function shareReadingCard(state, circle, quote) {
  const currentBook = getCurrentBook(state);
  const safeCircle = ['class', 'grade', 'interest'].indexOf(circle) !== -1 ? circle : 'class';
  const text = quote && quote.trim() ? quote.trim() : 'Happy reading today!';
  const nextPost = {
    id: `post-wynne-${Date.now()}`,
    circles: [safeCircle],
    authorName: 'Wynne',
    petName: '小星芽',
    avatarUrl: state.pet.avatarUrl,
    classLabel: 'Class 3B',
    timeAgo: 'Just now',
    badgeText: 'Pet Snap',
    badgeVariant: 'berry',
    bookId: currentBook.id,
    bookTitle: currentBook.titleZh ? `${currentBook.title} ${currentBook.titleZh}` : currentBook.title,
    bookCoverUrl: currentBook.coverUrl,
    quote: `"${text}"`,
    cheered: false,
    cheerCount: 1,
    savedToWant: false
  };

  return {
    state: Object.assign({}, state, {
      activeTab: 'circles',
      hasUnreadCircles: false,
      posts: [nextPost].concat(state.posts)
    }),
    message: 'Shared Reading Card to Circles · 阅读卡已分享'
  };
}

function togglePinShelf(state, pickId) {
  const pick = state.libraryPicks.find((item) => item.id === pickId);
  return {
    state: Object.assign({}, state, {
      libraryPicks: state.libraryPicks.map((item) =>
        item.id === pickId ? Object.assign({}, item, { pinned: !item.pinned }) : item
      )
    }),
    message: pick
      ? !pick.pinned
        ? `Pinned ${pick.shelfCode} (${pick.locationText})`
        : `Unpinned ${pick.shelfCode}`
      : null
  };
}

function cycleOption(state, key, options) {
  const idx = options.indexOf(state.parentControls[key]);
  const next = options[(idx + 1) % options.length];
  return Object.assign({}, state, {
    parentControls: Object.assign({}, state.parentControls, { [key]: next })
  });
}

function cycleCircleVisibility(state) {
  return cycleOption(state, 'circleVisibility', VISIBILITY_OPTIONS);
}

function cyclePostingPermission(state) {
  return cycleOption(state, 'postingPermission', POSTING_OPTIONS);
}

function setCircleVisibility(state, value) {
  if (VISIBILITY_OPTIONS.indexOf(value) === -1) return state;
  return Object.assign({}, state, {
    parentControls: Object.assign({}, state.parentControls, { circleVisibility: value })
  });
}

function setPostingPermission(state, value) {
  if (POSTING_OPTIONS.indexOf(value) === -1) return state;
  return Object.assign({}, state, {
    parentControls: Object.assign({}, state.parentControls, { postingPermission: value })
  });
}

function setParentMode(state, active) {
  const nextActive = Boolean(active);
  return {
    state: Object.assign({}, state, {
      activeTab: nextActive ? 'settings' : state.activeTab,
      parentControls: Object.assign({}, state.parentControls, {
        parentModeActive: nextActive
      })
    }),
    message: nextActive
      ? 'Parent Mode opened · 已开启家长管理'
      : 'Parent Mode off · 已关闭家长管理'
  };
}

function toggleVirtualStickers(state) {
  return Object.assign({}, state, {
    parentControls: Object.assign({}, state.parentControls, {
      virtualStickersOnly: !state.parentControls.virtualStickersOnly
    })
  });
}

function adjustLimit(state, delta) {
  return Object.assign({}, state, {
    parentControls: Object.assign({}, state.parentControls, {
      dailyLimitMinutes: Math.max(
        5,
        Math.min(45, state.parentControls.dailyLimitMinutes + Number(delta))
      )
    })
  });
}

function exitParentMode(state) {
  return {
    state: Object.assign({}, state, {
      activeTab: 'pet',
      parentControls: Object.assign({}, state.parentControls, {
        parentModeActive: false
      })
    }),
    message: 'Exited Parent Mode · 返回宠物主页'
  };
}

module.exports = {
  STORAGE_KEY,
  cloneInitialState,
  loadState,
  saveState,
  clearSavedState,
  getCurrentBook,
  getEquippedAccessory,
  selectTab,
  toggleParentMode,
  feedBook,
  selectAccessory,
  preparePetSnap,
  saveReadingLog,
  startReadingBook,
  toggleCheer,
  toggleWantFromPost,
  shareReadingCard,
  togglePinShelf,
  cycleCircleVisibility,
  cyclePostingPermission,
  setCircleVisibility,
  setPostingPermission,
  setParentMode,
  toggleVirtualStickers,
  adjustLimit,
  exitParentMode
};
