App({
  globalData: {
    appName: 'Read & Grow 阅读成长星球',
    authInfo: null
  },

  onLaunch() {
    const { loadState, saveState } = require('./utils/actions');
    const { silentLogin, getAuthInfo } = require('./utils/auth');

    saveState(loadState());
    this.globalData.authInfo = getAuthInfo();

    silentLogin().then((info) => {
      this.globalData.authInfo = info;
    });
  },

  onShow() {
    if (typeof wx.checkSession !== 'function') return;
    wx.checkSession({
      fail: () => {
        const { silentLogin } = require('./utils/auth');
        silentLogin().then((info) => {
          this.globalData.authInfo = info;
        });
      }
    });
  }
});
