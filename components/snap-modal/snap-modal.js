const DEFAULT_QUOTE = 'Exploring new pages with Astro-Sprout today! 今天和小星芽一起探索新故事！';

Component({
  properties: {
    pet: {
      type: Object,
      value: {}
    },
    currentBook: {
      type: Object,
      value: {}
    },
    todayMinutes: {
      type: Number,
      value: 0
    },
    parentControls: {
      type: Object,
      value: {}
    }
  },

  data: {
    circle: 'class',
    quote: '',
    isReadOnly: false,
    circles: [
      { key: 'class', label: 'Class 3B' },
      { key: 'grade', label: 'Grade 3' },
      { key: 'interest', label: 'Sci-Fi' }
    ]
  },

  lifetimes: {
    attached() {
      const currentBook = this.data.currentBook || {};
      const parentControls = this.data.parentControls || {};
      const rawQuote = typeof currentBook.quote === 'string'
        ? currentBook.quote.replace(/^["']+|["']+$/g, '').trim()
        : '';
      this.setData({
        quote: rawQuote || DEFAULT_QUOTE,
        isReadOnly: parentControls.postingPermission === 'Read Only 仅浏览'
      });
    }
  },

  methods: {
    onQuoteInput(e) {
      this.setData({
        quote: e.detail.value
      });
    },

    onCircleTap(e) {
      this.setData({
        circle: e.currentTarget.dataset.circle
      });
    },

    onShare() {
      const quote = (this.data.quote || '').trim() || 'Happy reading today!';
      this.triggerEvent('share', {
        circle: this.data.circle,
        quote
      });
    },

    onClose() {
      this.triggerEvent('close');
    },

    noop() {}
  }
});
