const IMAGES = {
  astroSprout: '/assets/images/astro-sprout.svg',
  bookSolarSystem: '/assets/images/book-solar-system.svg',
  bookWildRobot: '/assets/images/book-wild-robot.svg',
  bookCharlottesWeb: '/assets/images/book-charlottes-web.svg',
  bookCustom: '/assets/images/book-custom.svg',
  petPalettePuff: '/assets/images/pet-palette-puff.svg',
  petPixelFox: '/assets/images/pet-pixel-fox.svg'
};

const INITIAL_STATE = {
  activeTab: 'pet',
  hasUnreadCircles: true,
  todayMinutes: 35,
  dailyGoalMinutes: 30,
  weeklyMinutes: 145,
  booksReadCount: 6,
  pet: {
    name: 'Astro-Sprout 小星芽',
    level: 4,
    xp: 240,
    maxXp: 300,
    category: 'Science',
    habitat: 'Space Lab 太空实验室',
    mood: 'Curious 好奇',
    message: '"Tell me what happened on Mars next! 火星上接下来发生了什么？"',
    avatarUrl: IMAGES.astroSprout,
    equippedAccessoryId: null
  },
  accessories: [
    {
      id: 'goggles',
      name: 'Space Goggles',
      nameZh: '太空护目镜',
      icon: 'visibility',
      iconPath: '/assets/icons/eye.svg',
      unlocked: true,
      unlockHint: 'Default Space Lab gear'
    },
    {
      id: 'compass',
      name: 'Forest Compass',
      nameZh: '森林指南针',
      icon: 'explore',
      iconPath: '/assets/icons/compass.svg',
      unlocked: true,
      unlockHint: 'Unlocked from The Wild Robot'
    },
    {
      id: 'star_badge',
      name: 'Planet Star Pin',
      nameZh: '行星勋章',
      icon: 'military_tech',
      iconPath: '/assets/icons/medal.svg',
      unlocked: true,
      unlockHint: '30 min daily goal streak'
    },
    {
      id: 'antenna_crown',
      name: 'Nebula Crown',
      nameZh: '星云王冠',
      icon: 'crown',
      iconPath: '/assets/icons/crown.svg',
      unlocked: false,
      unlockHint: 'Reach LV.5 to unlock'
    }
  ],
  books: [
    {
      id: 'solar-system',
      title: 'Magic School Bus: Lost in the Solar System',
      titleZh: '神奇校车：迷失太阳系',
      author: 'Joanna Cole & Bruce Degen',
      rating: 4,
      coverUrl: IMAGES.bookSolarSystem,
      status: 'reading',
      progress: 68,
      todayMinutes: 35,
      quote: '"Saturn\'s rings are made of ice and rocks! 土星环原来是冰块和石头组成的！"',
      category: 'Science'
    },
    {
      id: 'wild-robot',
      title: 'The Wild Robot',
      titleZh: '荒野机器人',
      author: 'Peter Brown',
      rating: 5,
      coverUrl: IMAGES.bookWildRobot,
      status: 'finished',
      progress: 100,
      xpReward: 40,
      quote: '"Roz learned to be gentle with every forest animal. 罗兹学会了温柔对待小动物。"',
      category: 'Adventure'
    },
    {
      id: 'charlottes-web',
      title: "Charlotte's Web",
      titleZh: '夏洛的网',
      author: 'E. B. White',
      rating: 4,
      coverUrl: IMAGES.bookCharlottesWeb,
      status: 'want',
      progress: 0,
      recommendedBy: 'Recommended by Class 3B',
      category: 'Story'
    }
  ],
  posts: [
    {
      id: 'post-momo',
      circles: ['class'],
      authorName: 'Momo',
      petName: '小彩团',
      avatarUrl: IMAGES.petPalettePuff,
      classLabel: 'Class 3B',
      timeAgo: '12m ago',
      badgeText: 'Pet Snap',
      badgeVariant: 'berry',
      bookId: 'charlottes-web',
      bookTitle: "Charlotte's Web 夏洛的网",
      bookCoverUrl: IMAGES.bookCharlottesWeb,
      quote: '"Wilbur and Charlotte\'s friendship made me smile! 小猪和夏洛的友谊太温暖了！"',
      cheered: false,
      cheerCount: 6,
      savedToWant: false
    },
    {
      id: 'post-leo',
      circles: ['class', 'grade', 'interest'],
      authorName: 'Leo',
      petName: '小灵狐',
      avatarUrl: IMAGES.petPixelFox,
      classLabel: 'Class 3B',
      timeAgo: '1h ago',
      badgeText: 'Finished',
      badgeVariant: 'tertiary',
      bookId: 'wild-robot',
      bookTitle: 'The Wild Robot 荒野机器人',
      bookCoverUrl: IMAGES.bookWildRobot,
      quote: '"Best nature adventure! Unlocked a compass for Pixel-Fox. 帮小灵狐解锁了指南针！"',
      cheered: false,
      cheerCount: 9,
      savedToWant: false
    },
    {
      id: 'post-sunny',
      circles: ['grade', 'interest'],
      authorName: 'Mia',
      petName: '小星芽同学',
      avatarUrl: IMAGES.astroSprout,
      classLabel: 'Class 3A',
      timeAgo: '2h ago',
      badgeText: 'Science Pick',
      badgeVariant: 'berry',
      bookId: 'solar-system',
      bookTitle: 'Magic School Bus: Lost in the Solar System',
      bookCoverUrl: IMAGES.bookSolarSystem,
      quote: '"Jupiter has a giant red storm that lasted hundreds of years! 木星大红斑好神奇！"',
      cheered: false,
      cheerCount: 4,
      savedToWant: false
    }
  ],
  libraryPicks: [
    {
      id: 'lib-1',
      shelfCode: 'SHELF A-04',
      statusLabel: 'Available',
      title: 'Magic School Bus: Solar System',
      locationText: '2F North · 科普区第4架',
      coverUrl: IMAGES.bookSolarSystem,
      pinned: false
    },
    {
      id: 'lib-2',
      shelfCode: 'SHELF B-11',
      statusLabel: 'Available',
      title: 'The Wild Robot 荒野机器人',
      locationText: '2F East · 冒险故事第11架',
      coverUrl: IMAGES.bookWildRobot,
      pinned: false
    },
    {
      id: 'lib-3',
      shelfCode: 'SHELF C-02',
      statusLabel: 'Available',
      title: "Charlotte's Web 夏洛的网",
      locationText: '1F Story Corner · 故事角第2架',
      coverUrl: IMAGES.bookCharlottesWeb,
      pinned: false
    }
  ],
  parentControls: {
    parentModeActive: false,
    circleVisibility: 'Class 仅班级',
    postingPermission: 'Cards 预设卡',
    virtualStickersOnly: true,
    dailyLimitMinutes: 15,
    usedEntertainmentMinutes: 5
  }
};

module.exports = {
  IMAGES,
  INITIAL_STATE
};
