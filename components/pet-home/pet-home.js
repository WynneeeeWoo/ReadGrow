Component({
  properties: {
    pet: {
      type: Object,
      value: {}
    },
    equippedAccessory: {
      type: Object,
      value: null
    },
    todayMinutes: {
      type: Number,
      value: 0
    },
    dailyGoalMinutes: {
      type: Number,
      value: 30
    },
    currentBook: {
      type: Object,
      value: {}
    }
  },

  data: {
    xpPercent: 0
  },

  observers: {
    pet(pet) {
      const p = pet || {};
      const maxXp = p.maxXp || 300;
      const xpPercent = Math.min(100, Math.round(((p.xp || 0) / maxXp) * 100));
      if (xpPercent !== this.data.xpPercent) {
        this.setData({ xpPercent });
      }
    }
  },

  methods: {
    onOpenActions() {
      this.triggerEvent('openactions');
    },
    onLog() {
      this.triggerEvent('log');
    },
    onOpenBooks() {
      this.triggerEvent('openbooks');
    }
  }
});
