const { loginUrl } = require('./config');

const AUTH_STORAGE_KEY = 'read_and_grow_auth_v1';

function createLocalUserId() {
  return 'local_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
}

function loadAuthInfo() {
  try {
    const raw = wx.getStorageSync(AUTH_STORAGE_KEY);
    const parsed = typeof raw === 'string' && raw ? JSON.parse(raw) : raw;
    if (parsed && typeof parsed === 'object' && parsed.localUserId) {
      return parsed;
    }
  } catch (err) {}
  return null;
}

function saveAuthInfo(info) {
  try {
    wx.setStorageSync(AUTH_STORAGE_KEY, info);
  } catch (err) {}
}

function ensureAuthInfo() {
  const existing = loadAuthInfo();
  if (existing) return existing;
  const created = {
    localUserId: createLocalUserId(),
    openid: '',
    lastLoginAt: 0
  };
  saveAuthInfo(created);
  return created;
}

function exchangeCodeWithBackend(code, info) {
  return new Promise((resolve) => {
    if (!loginUrl || typeof wx.request !== 'function') {
      resolve(info);
      return;
    }
    wx.request({
      url: loginUrl,
      method: 'POST',
      data: { code },
      timeout: 8000,
      success(res) {
        const body = (res && res.data) || {};
        const data = body.data && typeof body.data === 'object' ? body.data : body;
        const openid = data.openid || body.openid || '';
        if (openid) {
          info.openid = openid;
          info.accountId = openid;
        }
        saveAuthInfo(info);
        resolve(info);
      },
      fail() {
        resolve(info);
      }
    });
  });
}

function silentLogin() {
  const info = ensureAuthInfo();
  return new Promise((resolve) => {
    if (typeof wx.login !== 'function') {
      resolve(info);
      return;
    }
    wx.login({
      timeout: 8000,
      success(res) {
        info.lastLoginAt = Date.now();
        if (res && res.code) {
          saveAuthInfo(info);
          exchangeCodeWithBackend(res.code, info).then(resolve);
        } else {
          saveAuthInfo(info);
          resolve(info);
        }
      },
      fail() {
        saveAuthInfo(info);
        resolve(info);
      }
    });
  });
}

function getAuthInfo() {
  return ensureAuthInfo();
}

module.exports = {
  AUTH_STORAGE_KEY,
  silentLogin,
  getAuthInfo
};
