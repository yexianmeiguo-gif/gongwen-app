// pages/admin/settings/settings.js
const { URGENCY_OPTIONS, TYPE_OPTIONS, DURATION_OPTIONS } = require('../../../utils/config.js');

Page({
  data: {
    userInfo: {
      name: '系统管理员'
    },
    
    urgencyOptions: URGENCY_OPTIONS,
    typeOptions: TYPE_OPTIONS,
    durationOptions: DURATION_OPTIONS
  },

  onLoad() {
    console.log('[Mock] 使用配置测试数据');
  },

  editUrgency(e) {
    const value = e.currentTarget.dataset.value;
    wx.showToast({
      title: '编辑紧急程度（演示）',
      icon: 'none'
    });
  },

  editType(e) {
    const value = e.currentTarget.dataset.value;
    wx.showToast({
      title: '编辑事项类型（演示）',
      icon: 'none'
    });
  },

  deleteType(e) {
    const value = e.currentTarget.dataset.value;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除该事项类型吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '删除成功（演示）',
            icon: 'success'
          });
        }
      }
    });
  },

  addType() {
    wx.showToast({
      title: '添加事项类型（演示）',
      icon: 'none'
    });
  }
});
