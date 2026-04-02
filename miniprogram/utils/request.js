/**
 * 网络请求封装
 */

const { USE_MOCK, API_BASE_URL } = require('./config.js');
const app = getApp();

/**
 * Mock 数据
 */
const MOCK_DATA = {
  '/auth/login': {
    code: 0,
    data: {
      userInfo: {
        id: 1,
        name: '张三',
        phone: '13800138000',
        department: '办公室',
        role: 'staff'
      },
      token: 'mock-token-123456'
    }
  },
  '/auth/send-code': {
    code: 0,
    message: '验证码已发送'
  }
};

/**
 * 发起 HTTP 请求
 * @param {Object} options - 请求配置
 * @param {String} options.url - 请求路径（相对路径）
 * @param {String} options.method - 请求方法（GET/POST/PUT/DELETE）
 * @param {Object} options.data - 请求参数
 * @param {Boolean} options.needAuth - 是否需要登录认证（默认 true）
 * @param {Boolean} options.showLoading - 是否显示加载提示（默认 true）
 * @returns {Promise}
 */
function request(options) {
  const {
    url,
    method = 'GET',
    data = {},
    needAuth = true,
    showLoading = true
  } = options;

  // 显示加载提示
  if (showLoading) {
    wx.showLoading({
      title: '加载中...',
      mask: true
    });
  }

  return new Promise((resolve, reject) => {
    // 【Mock 模式】直接返回假数据
    if (USE_MOCK) {
      wx.hideLoading();
      const mockResponse = MOCK_DATA[url];
      if (mockResponse) {
        // 模拟网络延迟
        setTimeout(() => {
          if (mockResponse.code === 0) {
            resolve(mockResponse.data || mockResponse);
          } else {
            wx.showToast({
              title: mockResponse.message || '请求失败',
              icon: 'none',
              duration: 2000
            });
            reject(mockResponse);
          }
        }, 300);
      } else {
        // 没有 Mock 数据，返回空
        setTimeout(() => {
          resolve({ message: 'Mock 数据未配置' });
        }, 300);
      }
      return;
    }

    // 检查登录状态
    if (needAuth && !app.globalData.token) {
      wx.hideLoading();
      wx.showModal({
        title: '提示',
        content: '请先登录',
        showCancel: false,
        success: () => {
          wx.reLaunch({
            url: '/pages/staff/login/login'
          });
        }
      });
      reject({ message: '未登录' });
      return;
    }

    // 构建请求头
    const header = {
      'Content-Type': 'application/json'
    };
    if (needAuth && app.globalData.token) {
      header['Authorization'] = `Bearer ${app.globalData.token}`;
    }

    // 发起请求
    wx.request({
      url: API_BASE_URL + url,
      method,
      data,
      header,
      success: (res) => {
        wx.hideLoading();

        if (res.statusCode === 200) {
          // 请求成功
          if (res.data.code === 0) {
            resolve(res.data.data || res.data);
          } else {
            // 业务错误
            wx.showToast({
              title: res.data.message || '请求失败',
              icon: 'none',
              duration: 2000
            });
            reject(res.data);
          }
        } else if (res.statusCode === 401) {
          // 未授权，跳转登录
          wx.showModal({
            title: '提示',
            content: '登录已过期，请重新登录',
            showCancel: false,
            success: () => {
              app.logout();
            }
          });
          reject({ message: '未授权' });
        } else {
          // 其他错误
          wx.showToast({
            title: '网络错误',
            icon: 'none',
            duration: 2000
          });
          reject({ message: '网络错误' });
        }
      },
      fail: (err) => {
        wx.hideLoading();
        wx.showToast({
          title: '网络请求失败',
          icon: 'none',
          duration: 2000
        });
        reject(err);
      }
    });
  });
}

/**
 * GET 请求
 */
function get(url, data, options = {}) {
  return request({
    url,
    method: 'GET',
    data,
    ...options
  });
}

/**
 * POST 请求
 */
function post(url, data, options = {}) {
  return request({
    url,
    method: 'POST',
    data,
    ...options
  });
}

/**
 * PUT 请求
 */
function put(url, data, options = {}) {
  return request({
    url,
    method: 'PUT',
    data,
    ...options
  });
}

/**
 * DELETE 请求
 */
function del(url, data, options = {}) {
  return request({
    url,
    method: 'DELETE',
    data,
    ...options
  });
}

/**
 * PATCH 请求
 */
function patch(url, data, options = {}) {
  return request({
    url,
    method: 'PATCH',
    data,
    ...options
  });
}

module.exports = {
  request,
  get,
  post,
  put,
  del,
  patch
};
