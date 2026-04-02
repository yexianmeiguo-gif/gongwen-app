// pages/staff/appointment/appointment.js
const { API, TYPE_OPTIONS, getUrgencyLabel } = require('../../../utils/config.js');
const { post, get } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    // Mock 用户信息
    userInfo: {
      name: '张建国',
      phone: '13800138832'
    },

    // 表单数据
    leaderIndex: -1,
    leaderOptions: [
      { id: 1, name: '李主任', dept_name: '办公室', available_status: 'available' },
      { id: 2, name: '王处长', dept_name: '人事处', available_status: 'available' },
      { id: 3, name: '赵局长', dept_name: '财务局', available_status: 'busy' }
    ],
    typeIndex: -1,
    typeOptions: ['请示', '报告', '汇报', '其他'],
    fileNo: '',
    urgency: 'normal',
    duration: '',
    companions: '',

    canSubmit: false
  },

  onLoad() {
    console.log('[Mock] 使用测试数据');
  },

  onLeaderChange(e) {
    const index = parseInt(e.detail.value);
    this.setData({
      leaderIndex: index
    }, () => {
      this.validateForm();
    });
  },

  onTypeChange(e) {
    const index = parseInt(e.detail.value);
    this.setData({
      typeIndex: index
    }, () => {
      this.validateForm();
    });
  },

  onFileNoInput(e) {
    this.setData({
      fileNo: e.detail.value
    });
  },

  selectUrgency(e) {
    const urgency = e.currentTarget.dataset.value;
    this.setData({
      urgency
    }, () => {
      this.validateForm();
    });
  },

  onDurationInput(e) {
    const duration = parseInt(e.detail.value) || '';
    this.setData({
      duration
    }, () => {
      this.validateForm();
    });
  },

  onCompanionsInput(e) {
    this.setData({
      companions: e.detail.value
    });
  },

  validateForm() {
    const { leaderIndex, typeIndex, urgency, duration } = this.data;
    const canSubmit = leaderIndex !== -1 && typeIndex !== -1 && urgency && duration > 0;
    this.setData({
      canSubmit
    });
  },

  cancel() {
    wx.showModal({
      title: '确认取消',
      content: '是否放弃填写预约信息？',
      success: (res) => {
        if (res.confirm) {
          wx.navigateBack();
        }
      }
    });
  },

  submit() {
    if (!this.data.canSubmit) {
      return;
    }

    const { leaderIndex, leaderOptions, typeIndex, typeOptions, fileNo, urgency, duration, companions } = this.data;

    // 构造预约数据
    const appointmentData = {
      leader_id: leaderOptions[leaderIndex].id,
      matter_type: typeOptions[typeIndex],
      file_no: fileNo || '',
      urgency: urgency,
      estimated_duration: duration,
      companions: companions || ''
    };

    // 调用后端接口提交预约
    post(API.APPOINTMENTS, appointmentData)
      .then((res) => {
        wx.showToast({
          title: '预约成功',
          icon: 'success',
          duration: 2000
        });

        // 跳转到排队状态页
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/staff/queue/queue'
          });
        }, 2000);
      })
      .catch((err) => {
        console.error('预约失败:', err);
        // 错误已由 request.js 统一处理
      });
  }
});
