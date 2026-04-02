// app.js - 小程序入口文件
App({
  // 全局数据
  globalData: {
    userInfo: null,      // 用户信息（登录后存储）
    token: null,         // 登录凭证
    role: null,          // 用户角色（staff/leader/admin）
    watermark: ''        // 水印文本（用户姓名 + 时间）
  },

  /**
   * 小程序初始化
   */
  onLaunch() {
    console.log('[App] 小程序启动');
    
    // 检查登录状态
    this.checkLoginStatus();
    
    // 初始化水印
    this.initWatermark();
  },

  /**
   * 检查登录状态
   */
  checkLoginStatus() {
    const token = wx.getStorageSync('token');
    const userInfo = wx.getStorageSync('userInfo');
    
    if (token && userInfo) {
      this.globalData.token = token;
      this.globalData.userInfo = userInfo;
      this.globalData.role = userInfo.role;
      console.log('[App] 用户已登录:', userInfo.name);
    } else {
      console.log('[App] 用户未登录');
    }
  },

  /**
   * 初始化水印
   */
  initWatermark() {
    const userInfo = this.globalData.userInfo;
    if (userInfo) {
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      this.globalData.watermark = `${userInfo.name} ${dateStr}`;
    }
  },

  /**
   * 设置用户信息（登录后调用）
   */
  setUserInfo(userInfo, token) {
    this.globalData.userInfo = userInfo;
    this.globalData.token = token;
    this.globalData.role = userInfo.role;
    
    // 持久化存储
    wx.setStorageSync('userInfo', userInfo);
    wx.setStorageSync('token', token);
    
    // 更新水印
    this.initWatermark();
    
    // 延迟跳转，避免阻塞
    setTimeout(() => {
      // 根据角色跳转到对应首页
      if (userInfo.role === 'leader') {
        wx.reLaunch({
          url: '/pages/leader/home/home'
        });
      } else if (userInfo.role === 'admin') {
        wx.reLaunch({
          url: '/pages/admin/home/home'
        });
      } else {
        wx.reLaunch({
          url: '/pages/staff/home/home'
        });
      }
    }, 500);
  },

  /**
   * 退出登录
   */
  logout() {
    this.globalData.userInfo = null;
    this.globalData.token = null;
    this.globalData.role = null;
    this.globalData.watermark = '';
    
    wx.clearStorageSync();
    wx.reLaunch({
      url: '/pages/staff/login/login'
    });
  },

  /**
   * 检查是否登录
   */
  checkLogin() {
    if (!this.globalData.token) {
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
      return false;
    }
    return true;
  }
});
