const actions = require('../../utils/actions');

Page({
  data: {
    state: actions.cloneInitialState(),
    currentBook: {},
    equippedAccessory: null,
    logModalBookId: '',
    modals: {
      log: false,
      dress: false,
      snap: false
    },
    toast: ''
  },

  onLoad() {
    this.toastTimer = null;
    const state = actions.loadState();
    if (state.activeTab === 'circles') {
      state.hasUnreadCircles = false;
    }
    this.setData({
      state,
      currentBook: actions.getCurrentBook(state),
      equippedAccessory: actions.getEquippedAccessory(state)
    });
  },

  onUnload() {
    if (this.toastTimer) clearTimeout(this.toastTimer);
  },

  commitState(nextState, message) {
    this.setData({
      state: nextState,
      currentBook: actions.getCurrentBook(nextState),
      equippedAccessory: actions.getEquippedAccessory(nextState)
    });
    actions.saveState(nextState);
    if (message) this.showToast(message);
  },

  showToast(message) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.setData({ toast: message });
    this.toastTimer = setTimeout(() => {
      this.setData({ toast: '' });
    }, 2800);
  },

  onSelectTab(e) {
    const tab = e.detail.tab;
    this.commitState(actions.selectTab(this.data.state, tab));
  },

  onGoHome() {
    this.commitState(actions.selectTab(this.data.state, 'pet'));
  },

  onToggleParent() {
    const result = actions.toggleParentMode(this.data.state);
    this.commitState(result.state, result.message);
  },

  onSetParentMode(e) {
    const result = actions.setParentMode(this.data.state, e.detail.value);
    this.commitState(result.state, result.message);
  },

  onOpenPetActions() {
    const runLater = (fn) => setTimeout(fn, 90);
    wx.showActionSheet({
      itemList: ['Feed Book 喂书', 'Dress Up 换装', 'Pet Snap 拍照'],
      success: (res) => {
        const index = res.tapIndex;
        if (index === 0) {
          runLater(() => this.onFeedBook());
        } else if (index === 1) {
          runLater(() => this.onOpenDressUp());
        } else if (index === 2) {
          runLater(() => this.onOpenPetSnap());
        }
      }
    });
  },

  onFeedBook() {
    const result = actions.feedBook(this.data.state);
    this.commitState(result.state, result.message);
  },

  onOpenDressUp() {
    this.setData({ 'modals.dress': true });
  },

  onCloseDressUp() {
    this.setData({ 'modals.dress': false });
  },

  onSelectAccessory(e) {
    const next = actions.selectAccessory(this.data.state, e.detail.accessoryId);
    this.commitState(next);
  },

  onOpenPetSnap() {
    const next = actions.preparePetSnap(this.data.state);
    this.setData({ 'modals.snap': true });
    this.commitState(next);
  },

  onClosePetSnap() {
    this.setData({ 'modals.snap': false });
  },

  onOpenReadingSpace() {
    this.commitState(actions.selectTab(this.data.state, 'books'));
  },

  onOpenLogModal(e) {
    const detail = (e && e.detail) || {};
    const currentBook = actions.getCurrentBook(this.data.state);
    const bookId = detail.bookId || (currentBook && currentBook.id) || '';
    this.setData({
      logModalBookId: bookId,
      'modals.log': true
    });
  },

  onCloseLogModal() {
    this.setData({ 'modals.log': false });
  },

  onSaveReadingLog(e) {
    const { bookId, minutes, thought, title, author, rating } = e.detail;
    const result = actions.saveReadingLog(this.data.state, bookId, minutes, thought, {
      title,
      author,
      rating
    });
    this.setData({ 'modals.log': false });
    this.commitState(result.state, result.message);
  },

  onStartReadingBook(e) {
    const result = actions.startReadingBook(this.data.state, e.detail.bookId);
    this.commitState(result.state, result.message);
  },

  onToggleCheer(e) {
    const next = actions.toggleCheer(this.data.state, e.detail.postId);
    this.commitState(next);
  },

  onToggleWant(e) {
    const result = actions.toggleWantFromPost(this.data.state, e.detail.postId);
    this.commitState(result.state, result.message);
  },

  onShareReadingCard(e) {
    const { circle, quote } = e.detail;
    const result = actions.shareReadingCard(this.data.state, circle, quote);
    this.setData({ 'modals.snap': false });
    this.commitState(result.state, result.message);
  },

  onTogglePinShelf(e) {
    const result = actions.togglePinShelf(this.data.state, e.detail.pickId);
    this.commitState(result.state, result.message);
  },

  onCycleVisibility() {
    this.commitState(actions.cycleCircleVisibility(this.data.state));
  },

  onCyclePosting() {
    this.commitState(actions.cyclePostingPermission(this.data.state));
  },

  onSelectVisibility(e) {
    this.commitState(actions.setCircleVisibility(this.data.state, e.detail.value));
  },

  onSelectPosting(e) {
    this.commitState(actions.setPostingPermission(this.data.state, e.detail.value));
  },

  onToggleVirtualStickers() {
    this.commitState(actions.toggleVirtualStickers(this.data.state));
  },

  onAdjustLimit(e) {
    this.commitState(actions.adjustLimit(this.data.state, e.detail.delta));
  },

  onExitParentMode() {
    const result = actions.exitParentMode(this.data.state);
    this.commitState(result.state, result.message);
  },

  onResetDemo() {
    const doReset = () => {
      actions.clearSavedState();
      this.commitState(actions.cloneInitialState(), 'Demo state restored · 已重置演示数据');
    };
    if (typeof wx.showModal === 'function') {
      wx.showModal({
        title: 'Reset Progress 重置演示数据',
        content: '确定要重置当前阅读记录、宠物进度和演示数据吗？',
        confirmText: '重置',
        confirmColor: '#AD1C62',
        cancelText: '取消',
        success: (res) => {
          if (res && res.confirm) doReset();
        }
      });
    } else {
      doReset();
    }
  },

  noop() {},

  onShareAppMessage() {
    return {
      title: 'Read & Grow 阅读成长星球',
      path: '/pages/index/index'
    };
  }
});
