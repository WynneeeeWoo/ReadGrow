Component({
  properties: {
    books: {
      type: Array,
      value: []
    },
    initialBookId: {
      type: String,
      value: ''
    }
  },

  data: {
    selectableBooks: [],
    bookLabels: [],
    selectedIndex: 0,
    bookTitle: '',
    author: '',
    rating: 0,
    ratingLabel: '未评分',
    stars: [],
    durationOptions: [
      { value: 30, label: '30 minutes' },
      { value: 60, label: '60 minutes' }
    ],
    timeMode: 'preset',
    minutes: 30,
    customMinutes: '',
    customFocused: false,
    thought: ''
  },

  lifetimes: {
    attached() {
      this.initBooks();
    }
  },

  methods: {
    initBooks() {
      const books = (this.data.books || []).slice().sort((a, b) => {
        return (a.status === 'finished' ? 1 : 0) - (b.status === 'finished' ? 1 : 0);
      });
      const foundIndex = books.findIndex((b) => b.id === this.data.initialBookId);
      const selectedIndex = foundIndex >= 0 ? foundIndex : 0;
      const bookLabels = books.map((b) => `${b.title} (${b.progress}%)`);
      this.setData({
        selectableBooks: books,
        bookLabels,
        selectedIndex
      });
      this.applyBookAtIndex(selectedIndex);
    },

    applyBookAtIndex(index) {
      const book = this.data.selectableBooks[index];
      const rating = book && Number(book.rating) ? Number(book.rating) : 0;
      this.setData({
        selectedIndex: index,
        bookTitle: book ? book.title : '',
        author: book ? book.author || '' : '',
        rating,
        stars: this.buildStars(rating),
        ratingLabel: this.formatRatingLabel(rating)
      });
    },

    buildStars(rating) {
      return [1, 2, 3, 4, 5].map((value) => ({
        value,
        filled: value <= rating
      }));
    },

    formatRatingLabel(rating) {
      return rating > 0 ? `${rating} / 5` : '未评分';
    },

    onBookChange(e) {
      this.applyBookAtIndex(Number(e.detail.value) || 0);
    },

    onTitleInput(e) {
      this.setData({ bookTitle: e.detail.value });
    },

    onAuthorInput(e) {
      this.setData({ author: e.detail.value });
    },

    onStarTap(e) {
      const tapped = Number(e.currentTarget.dataset.rating) || 0;
      const nextRating = this.data.rating === tapped ? 0 : tapped;
      this.setData({
        rating: nextRating,
        stars: this.buildStars(nextRating),
        ratingLabel: this.formatRatingLabel(nextRating)
      });
    },

    onPresetTap(e) {
      const minutes = Number(e.currentTarget.dataset.minutes) || 30;
      this.setData({
        timeMode: 'preset',
        minutes,
        customFocused: false
      });
    },

    onCustomModeTap() {
      this.setData({
        timeMode: 'custom',
        customFocused: true
      });
    },

    onCustomInputTap() {
      if (this.data.timeMode !== 'custom') {
        this.setData({ timeMode: 'custom' });
      }
    },

    onCustomMinutesInput(e) {
      this.setData({
        timeMode: 'custom',
        customMinutes: e.detail.value,
        minutes: Number(e.detail.value) || 0
      });
    },

    onThoughtInput(e) {
      this.setData({
        thought: e.detail.value
      });
    },

    getEffectiveMinutes() {
      if (this.data.timeMode === 'preset') {
        return Number(this.data.minutes) || 30;
      }
      const raw = String(this.data.customMinutes || '').trim();
      if (!/^\d+$/.test(raw)) return null;
      const mins = Number(raw);
      if (!Number.isFinite(mins) || mins < 1 || mins > 480) return null;
      return mins;
    },

    showNotice(title) {
      if (typeof wx.showToast === 'function') {
        wx.showToast({ title, icon: 'none', duration: 2200 });
      }
    },

    submit() {
      const title = String(this.data.bookTitle || '').trim();
      if (!title) {
        this.showNotice('请填写 Book Title 书名');
        return;
      }
      const minutes = this.getEffectiveMinutes();
      if (!minutes) {
        this.showNotice('请输入 1–480 分钟');
        return;
      }
      const lowerTitle = title.toLowerCase();
      const existing = this.data.selectableBooks.find(
        (book) => String(book.title || '').toLowerCase() === lowerTitle
      );
      this.triggerEvent('save', {
        bookId: existing ? existing.id : '',
        title,
        author: String(this.data.author || '').trim(),
        rating: this.data.rating,
        minutes,
        thought: (this.data.thought || '').trim()
      });
    },

    onClose() {
      this.triggerEvent('close');
    },

    noop() {}
  }
});
