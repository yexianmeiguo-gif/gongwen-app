// pages/leader/history/history.js
const { API } = require('../../../utils/config.js');
const { get } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    // Mock 领导信息
    userInfo: {
      name: '李主任',
      phone: '13800138000'
    },
    
    // Mock 统计数据
    statistics: {
      today: 5,
      this_week: 23,
      this_month: 87
    },
    
    // Mock 接待记录
    history: [
      {
        id: 1,
        user_name: '张建国',
        user_dept: '办公室',
        type: '请示',
        urgency: 'urgent',
        urgency_label: '特急',
        estimated_duration: 20,
        actual_duration: 25,
        complete_time: '2026-03-27 15:30'
      },
      {
        id: 2,
        user_name: '刘秘书',
        user_dept: '人事处',
        type: '汇报',
        urgency: 'normal',
        urgency_label: '平件',
        estimated_duration: 15,
        actual_duration: 12,
        complete_time: '2026-03-27 14:20'
      },
      {
        id: 3,
        user_name: '王科员',
        user_dept: '综合处',
        type: '请示',
        urgency: 'expedited',
        urgency_label: '加急',
        estimated_duration: 30,
        actual_duration: 35,
        complete_time: '2026-03-27 11:45'
      },
      {
        id: 4,
        user_name: '赵主任',
        user_dept: '财务处',
        type: '汇报',
        urgency: 'normal',
        urgency_label: '平件',
        estimated_duration: 20,
        actual_duration: 18,
        complete_time: '2026-03-27 10:15'
      },
      {
        id: 5,
        user_name: '陈处长',
        user_dept: '行政处',
        type: '请示',
        urgency: 'special',
        urgency_label: '特提',
        estimated_duration: 25,
        actual_duration: 20,
        complete_time: '2026-03-27 09:30'
      }
    ],
    
    page: 1,
    limit: 10,
    hasMore: false
  },

  onLoad() {
    console.log('[Mock] 使用测试数据');
  },

  loadMore() {
    if (!this.data.hasMore) {
      wx.showToast({
        title: '没有更多了',
        icon: 'none'
      });
      return;
    }

    wx.showToast({
      title: '加载更多（演示）',
      icon: 'none'
    });
  },

  onPullDownRefresh() {
    console.log('[Mock] 下拉刷新');
    setTimeout(() => {
      wx.stopPullDownRefresh();
      wx.showToast({
        title: '刷新成功（演示）',
        icon: 'success'
      });
    }, 1000);
  }
});
