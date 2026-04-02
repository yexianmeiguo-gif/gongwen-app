// pages/admin/home/home.js
Page({
  data: {
    userInfo: {
      name: '系统管理员',
      role: 'admin'
    },
    
    // Mock 统计数据
    stats: {
      total_users: 128,
      total_leaders: 15,
      today_appointments: 23,
      today_completed: 18,
      waiting: 3,
      calling: 2,
      completed: 18,
      cancelled: 0
    },
    
    // Mock 最近活动
    recentActivity: [
      {
        id: 1,
        icon: '✅',
        title: '张建国完成了签批',
        time: '2分钟前'
      },
      {
        id: 2,
        icon: '📢',
        title: '李主任叫号：刘秘书',
        time: '5分钟前'
      },
      {
        id: 3,
        icon: '📝',
        title: '陈科员提交了新预约',
        time: '10分钟前'
      },
      {
        id: 4,
        icon: '👤',
        title: '新用户王科员注册成功',
        time: '15分钟前'
      },
      {
        id: 5,
        icon: '🔄',
        title: '周主任切换为可接待状态',
        time: '20分钟前'
      }
    ]
  },

  onLoad() {
    console.log('[Mock] 使用管理员测试数据');
  },

  goUsers() {
    wx.navigateTo({
      url: '/pages/admin/users/users'
    });
  },

  goStatistics() {
    wx.navigateTo({
      url: '/pages/admin/statistics/statistics'
    });
  },

  goSettings() {
    wx.navigateTo({
      url: '/pages/admin/settings/settings'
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
