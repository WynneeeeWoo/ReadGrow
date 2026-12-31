Component({
  properties: {
    activeTab: {
      type: String,
      value: 'pet'
    },
    hasUnreadCircles: {
      type: Boolean,
      value: true
    }
  },

  data: {
    tabs: [
      { id: 'pet', label: 'Pet 宠物', icon: 'pets', iconPink: 'pets-pink' },
      { id: 'books', label: 'Read 书架', icon: 'book', iconPink: 'book-pink' },
      { id: 'circles', label: 'Circles 圈子', icon: 'groups', iconPink: 'groups-pink' },
      { id: 'settings', label: 'Settings 设置', icon: 'settings', iconPink: 'settings-pink' }
    ]
  },

  methods: {
    onSelectTab(e) {
      const { tab } = e.currentTarget.dataset;
      this.triggerEvent('select', { tab });
    }
  }
});
