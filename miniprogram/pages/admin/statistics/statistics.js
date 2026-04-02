// pages/admin/statistics/statistics.js
Page({
  data: {
    userInfo: {
      name: '系统管理员'
    },
    
    // Mock 总体统计
    totalStats: {
      total_appointments: 487,
      completed_rate: 94,
      avg_duration: 22,
      urgent_count: 38
    },
    
    // Mock 近7日趋势
    dailyTrend: [
      { date: '03-26', count: 18 },
      { date: '03-27', count: 23 },
      { date: '03-28', count: 15 },
      { date: '03-29', count: 12 },
      { date: '03-30', count: 19 },
      { date: '03-31', count: 21 },
      { date: '04-01', count: 16 }
    ],
    
    // Mock 各部门统计
    deptStats: [
      { dept: '办公室', count: 127 },
      { dept: '人事处', count: 98 },
      { dept: '财务处', count: 85 },
      { dept: '综合处', count: 73 },
      { dept: '行政处', count: 104 }
    ],
    
    // Mock 领导接待量
    leaderStats: [
      { leader: '李主任', dept: '办公室', count: 156 },
      { leader: '王处长', dept: '人事处', count: 132 },
      { leader: '张科长', dept: '财务处', count: 118 },
      { leader: '赵主任', dept: '综合处', count: 81 }
    ]
  },

  onLoad() {
    console.log('[Mock] 使用统计测试数据');
  }
});
