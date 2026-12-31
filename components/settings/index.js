Component({
  properties: {
    avatarUrl: { type: String, value: '' },
    libraryPicks: { type: Array, value: [] },
    parentControls: { type: Object, value: {} }
  },

  data: {
    searchQuery: '',
    displayedPicks: [],
    visibilityOptions: ['Class 仅班级', 'Grade 仅年级', 'Private 仅自己'],
    postingOptions: ['Cards 预设卡', 'Moderated 老师审核', 'Read Only 仅浏览'],
    visibilityIndex: 0,
    postingIndex: 0
  },

  observers: {
    libraryPicks: function (libraryPicks) {
      this.setData({
        displayedPicks: this.filterPicks(this.data.searchQuery, libraryPicks || [])
      });
    },
    parentControls: function () {
      this.syncControlIndices();
    }
  },

  lifetimes: {
    attached() {
      this.setData({
        displayedPicks: this.filterPicks(this.data.searchQuery, this.data.libraryPicks || [])
      });
      this.syncControlIndices();
    }
  },

  methods: {
    syncControlIndices() {
      const pc = this.data.parentControls || {};
      const visibilityIndex = Math.max(0, this.data.visibilityOptions.indexOf(pc.circleVisibility));
      const postingIndex = Math.max(0, this.data.postingOptions.indexOf(pc.postingPermission));
      if (visibilityIndex !== this.data.visibilityIndex || postingIndex !== this.data.postingIndex) {
        this.setData({ visibilityIndex, postingIndex });
      }
    },

    filterPicks(query, picks) {
      const trimmed = (query || '').trim().toLowerCase();
      if (!trimmed) {
        return picks.slice(0, 2);
      }
      return picks.filter((pick) => {
        const title = String(pick.title || '').toLowerCase();
        const shelfCode = String(pick.shelfCode || '').toLowerCase();
        const locationText = String(pick.locationText || '').toLowerCase();
        return title.indexOf(trimmed) !== -1
          || shelfCode.indexOf(trimmed) !== -1
          || locationText.indexOf(trimmed) !== -1;
      });
    },

    onSearchInput(e) {
      const searchQuery = e.detail.value;
      this.setData({
        searchQuery,
        displayedPicks: this.filterPicks(searchQuery, this.data.libraryPicks || [])
      });
    },

    onPinTap(e) {
      this.triggerEvent('pin', { pickId: e.currentTarget.dataset.id });
    },

    onVisibilityChange(e) {
      const index = Number(e.detail.value) || 0;
      this.setData({ visibilityIndex: index });
      this.triggerEvent('selectvisibility', {
        value: this.data.visibilityOptions[index]
      });
    },

    onPostingChange(e) {
      const index = Number(e.detail.value) || 0;
      this.setData({ postingIndex: index });
      this.triggerEvent('selectposting', {
        value: this.data.postingOptions[index]
      });
    },

    onParentModeSwitch(e) {
      this.triggerEvent('setparentmode', { value: Boolean(e.detail.value) });
    },

    onToggleStickers() {
      this.triggerEvent('togglestickers');
    },

    onLimitChange(e) {
      const next = Number(e.detail.value);
      const current = Number(this.data.parentControls.dailyLimitMinutes) || 15;
      if (Number.isFinite(next) && next !== current) {
        this.triggerEvent('adjustlimit', { delta: next - current });
      }
    },

    onExitParent() {
      this.triggerEvent('exitparent');
    },

    onMoreSettings() {
      const emitReset = () => setTimeout(() => this.triggerEvent('reset'), 80);
      if (typeof wx.showActionSheet !== 'function') {
        this.triggerEvent('reset');
        return;
      }
      wx.showActionSheet({
        itemList: ['Reset Progress 重置演示数据'],
        success: (res) => {
          if (res && res.tapIndex === 0) emitReset();
        }
      });
    }
  }
});
