/**
 * admin 路由
 */
const express = require('express');
const router = express.Router();

/**
 * 获取统计数据
 * GET /api/admin/statistics
 */
router.get('/statistics', (req, res) => {
  const statistics = {
    // 整体数据
    total_appointments: 487,
    completion_rate: 94,
    avg_duration: 22,
    urgent_count: 38,
    
    // 近7日趋势
    trend: [
      { date: '03-21', count: 65 },
      { date: '03-22', count: 58 },
      { date: '03-23', count: 72 },
      { date: '03-24', count: 68 },
      { date: '03-25', count: 75 },
      { date: '03-26', count: 70 },
      { date: '03-27', count: 79 }
    ],
    
    // 各部门统计
    departments: [
      { name: '办公室', count: 125, completion_rate: 96 },
      { name: '人事处', count: 98, completion_rate: 94 },
      { name: '财务处', count: 87, completion_rate: 92 },
      { name: '综合处', count: 76, completion_rate: 95 },
      { name: '宣传处', count: 65, completion_rate: 93 }
    ],
    
    // 领导接待量排行
    leaders: [
      { name: '李主任', count: 156, avg_duration: 21 },
      { name: '王处长', count: 134, avg_duration: 19 },
      { name: '赵局长', count: 112, avg_duration: 25 },
      { name: '张科长', count: 85, avg_duration: 18 }
    ]
  };
  
  res.json({
    code: 0,
    data: statistics
  });
});

/**
 * 获取系统设置
 * GET /api/admin/settings
 */
router.get('/settings', (req, res) => {
  const settings = {
    urgency_options: [
      { value: 'special', label: '特提', color: '#FF4D4F' },
      { value: 'urgent', label: '特急', color: '#FF7A45' },
      { value: 'expedited', label: '加急', color: '#FFA940' },
      { value: 'normal', label: '平件', color: '#D9D9D9' }
    ],
    type_options: [
      { value: '请示', label: '请示' },
      { value: '报告', label: '报告' },
      { value: '汇报', label: '汇报' },
      { value: '其他', label: '其他' }
    ],
    duration_options: [
      { value: 10, label: '10分钟' },
      { value: 15, label: '15分钟' },
      { value: 20, label: '20分钟' },
      { value: 30, label: '30分钟' },
      { value: 45, label: '45分钟' },
      { value: 60, label: '60分钟' }
    ]
  };
  
  res.json({
    code: 0,
    data: settings
  });
});

/**
 * 更新系统设置
 * PUT /api/admin/settings
 */
router.put('/settings', (req, res) => {
  // TODO: 保存系统设置
  
  res.json({
    code: 0,
    message: '设置保存成功'
  });
});

module.exports = router;
