Component({
  properties: {
    weeklyMinutes: { type: Number, value: 0 },
    booksReadCount: { type: Number, value: 0 },
    books: { type: Array, value: [] }
  },

  data: {
    filter: 'all',
    visibleBooks: []
  },

  observers: {
    'books, filter': function (books, filter) {
      this.updateVisibleBooks(books || [], filter || 'all');
    }
  },

  lifetimes: {
    attached() {
      this.updateVisibleBooks(this.data.books || [], this.data.filter || 'all');
    }
  },

  methods: {
    updateVisibleBooks(books, filter) {
      const filtered = filter === 'all'
        ? books
        : books.filter((book) => book.status === filter);

      const visibleBooks = filtered.map((book) => {
        const isWant = book.status === 'want';
        const isReading = book.status === 'reading';
        const rating = Number(book.rating) || 0;
        let badgeClass = 'pill-mint';
        let badgeLabel = 'Finished 已读完';
        const parts = book.titleZh ? [book.titleZh] : [];

        if (isWant) {
          badgeClass = 'pill-sunny';
          badgeLabel = 'Want to Read 想读';
          if (book.recommendedBy) {
            parts.push(book.recommendedBy);
          }
        } else if (isReading) {
          badgeClass = 'pill-berry';
          badgeLabel = 'Reading 在读';
          if (book.todayMinutes) {
            parts.push(book.todayMinutes + ' min today');
          }
        } else if (book.xpReward) {
          parts.push('Unlocked +' + book.xpReward + ' Science XP');
        }

        return Object.assign({}, book, {
          isWant,
          isReading,
          badgeClass,
          badgeLabel,
          metaText: parts.join(' · '),
          starItems: [1, 2, 3, 4, 5].map((value) => ({
            value,
            filled: value <= rating
          }))
        });
      });

      this.setData({ visibleBooks });
    },

    onFilterTap(e) {
      const filter = e.currentTarget.dataset.filter;
      if (filter && filter !== this.data.filter) {
        this.setData({ filter });
      }
    },

    onLogTap() {
      this.triggerEvent('log', { bookId: '' });
    },

    onBookTap(e) {
      this.triggerEvent('log', { bookId: e.currentTarget.dataset.id });
    },

    onStartTap(e) {
      this.triggerEvent('start', { bookId: e.currentTarget.dataset.id });
    }
  }
});
