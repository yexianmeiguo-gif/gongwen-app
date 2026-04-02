// pages/staff/home/home.js
const { API } = require('../../../utils/config.js');
const { get, del } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    userInfo: {
      name: '张建国',
      phone: '13800138832',
      dept_name: '办公室',
      position: '科员'
    },
    appointments: [
      {
        id: 1,
        leader_name: '李主任',
        type: '请示',
        urgency: 'urgent',
        urgency_label: '特急',
        status: 'waiting',
        status_label: '待叫号',
        queue_position: 2,
        estimated_duration: 20,
        created_at: '2026-03-27 14:30'
      },
      {
        id: 2,
        leader_name: '王处长',
        type: '汇报',
        urgency: 'normal',
        urgency_label: '平件',
        status: 'calling',
        status_label: '叫号中',
        queue_position: 1,
        estimated_duration: 15,
        created_at: '2026-03-27 15:00'
      }
    ]
  },

  onLoad() {
    // 跳过登录检查，使用假数据
    console.log('[Mock] 使用测试数据');
  },

  onShow() {
    // 不刷新数据
  },

  goAppointment() {
    wx.navigateTo({
      url: '/pages/staff/appointment/appointment'
    });
  },

  goQueue() {
    wx.switchTab({
      url: '/pages/staff/queue/queue'
    });
  },

  goMine() {
    wx.switchTab({
      url: '/pages/staff/mine/mine'
    });
  },

  viewDetail(e) {
    wx.showToast({
      title: '查看详情（演示）',
      icon: 'none'
    });
  },

  cancelAppointment(e) {
    wx.showModal({
      title: '确认取消',
      content: '这是演示模式，实际需要后端接口',
      showCancel: false
    });
  }
});
