// pages/staff/login/login.js
const { API } = require('../../../utils/config.js');
const { post } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    phone: '',             // 手机号
    code: '',              // 验证码
    canSendCode: false,    // 是否可以发送验证码
    canLogin: false,       // 是否可以登录
    codeButtonText: '获取验证码',  // 验证码按钮文字
    countdown: 60          // 倒计时秒数
  },

  /**
   * 页面加载
   */
  onLoad() {
    console.log('[Login] 页面加载');
  },

  /**
   * 手机号输入
   */
  onPhoneInput(e) {
    const phone = e.detail.value;
    this.setData({
      phone,
      canSendCode: this.validatePhone(phone),
      canLogin: this.validatePhone(phone) && this.data.code.length === 6
    });
  },

  /**
   * 验证码输入
   */
  onCodeInput(e) {
    const code = e.detail.value;
    this.setData({
      code,
      canLogin: this.validatePhone(this.data.phone) && code.length === 6
    });
  },

  /**
   * 验证手机号格式
   */
  validatePhone(phone) {
    return /^1[3-9]\d{9}$/.test(phone);
  },

  /**
   * 发送验证码
   */
  sendCode() {
    if (!this.data.canSendCode) {
      return;
    }

    const { phone } = this.data;

    // 调用后端接口发送验证码
    post(API.SEND_CODE, { phone }, { needAuth: false })
      .then(() => {
        wx.showToast({
          title: '验证码已发送',
          icon: 'success',
          duration: 2000
        });

        // 开始倒计时
        this.startCountdown();
      })
      .catch((err) => {
        console.error('发送验证码失败:', err);
      });
  },

  /**
   * 开始倒计时
   */
  startCountdown() {
    // 完全禁用倒计时，避免 timeout
    this.setData({
      canSendCode: false,
      codeButtonText: '已发送'
    });
    
    // 3秒后允许重新发送（不显示倒计时）
    setTimeout(() => {
      this.setData({
        canSendCode: true,
        codeButtonText: '重新获取'
      });
    }, 3000);
  },

  /**
   * 登录
   */
  login() {
    if (!this.data.canLogin) {
      return;
    }

    const { phone, code } = this.data;

    // 调用登录接口
    post(API.LOGIN, { phone, code }, { needAuth: false })
      .then((res) => {
        // 保存用户信息和token
        app.setUserInfo(res.userInfo, res.token);

        wx.showToast({
          title: '登录成功',
          icon: 'success',
          duration: 1500
        });
      })
      .catch((err) => {
        console.error('登录失败:', err);
      });
  }
});
