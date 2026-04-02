/**
 * leader 路由
 */
const express = require('express');
const router = express.Router();

// Mock 队列数据
const QUEUE = [
  {
    id: 1,
    user_name: '张建国',
    user_dept_name: '办公室',
    type: '请示',
    file_no: '办字〔2026〕第12号',
    urgency: 'special',
    urgency_label: '特提',
    status: 'calling',
    status_label: '叫号中',
    estimated_duration: 20,
    companions: ['王科员', '赵秘书'],
    queue_position: 1,
    created_at: '2026-03-27 14:30'
  },
  {
    id: 2,
    user_name: '刘秘书',
    user_dept_name: '人事处',
    type: '汇报',
    file_no: null,
    urgency: 'urgent',
    urgency_label: '特急',
    status: 'waiting',
    status_label: '待叫号',
    estimated_duration: 15,
    companions: [],
    queue_position: 2,
    created_at: '2026-03-27 14:45'
  },
  {
    id: 3,
    user_name: '陈科员',
    user_dept_name: '财务处',
    type: '请示',
    file_no: '财字〔2026〕第8号',
    urgency: 'expedited',
    urgency_label: '加急',
    status: 'waiting',
    status_label: '待叫号',
    estimated_duration: 25,
    companions: ['孙处长'],
    queue_position: 3,
    created_at: '2026-03-27 15:00'
  },
  {
    id: 4,
    user_name: '周主任',
    user_dept_name: '综合处',
    type: '汇报',
    file_no: null,
    urgency: 'normal',
    urgency_label: '平件',
    status: 'waiting',
    status_label: '待叫号',
    estimated_duration: 10,
    companions: [],
    queue_position: 4,
    created_at: '2026-03-27 15:15'
  }
];

/**
 * 获取领导的队列
 * GET /api/leader/queue
 */
router.get('/queue', (req, res) => {
  // 模拟统计数据
  const statistics = {
    waiting_count: QUEUE.filter(q => q.status === 'waiting').length,
    calling_count: QUEUE.filter(q => q.status === 'calling').length,
    arrived_count: QUEUE.filter(q => q.status === 'arrived').length,
    completed_today: 5
  };
  
  res.json({
    code: 0,
    data: {
      queue: QUEUE,
      statistics,
      leader_status: 'available'
    }
  });
});

/**
 * 切换接待状态
 * POST /api/leader/status
 */
router.post('/status', (req, res) => {
  const { status } = req.body;
  
  // TODO: 更新领导的接待状态
  
  res.json({
    code: 0,
    message: '状态更新成功',
    data: {
      status
    }
  });
});

/**
 * 获取接待记录
 * GET /api/leader/history
 */
router.get('/history', (req, res) => {
  const history = [
    {
      id: 10,
      user_name: '吴科长',
      user_dept_name: '宣传处',
      type: '请示',
      file_no: '宣字〔2026〕第15号',
      urgency: 'urgent',
      urgency_label: '特急',
      estimated_duration: 20,
      actual_duration: 25,
      status: 'completed',
      status_label: '已完成',
      created_at: '2026-03-27 11:00',
      complete_time: '2026-03-27 11:25'
    },
    {
      id: 9,
      user_name: '郑主任',
      user_dept_name: '后勤处',
      type: '汇报',
      file_no: null,
      urgency: 'normal',
      urgency_label: '平件',
      estimated_duration: 15,
      actual_duration: 12,
      status: 'completed',
      status_label: '已完成',
      created_at: '2026-03-27 10:30',
      complete_time: '2026-03-27 10:42'
    },
    {
      id: 8,
      user_name: '冯秘书',
      user_dept_name: '组织部',
      type: '请示',
      file_no: '组字〔2026〕第7号',
      urgency: 'expedited',
      urgency_label: '加急',
      estimated_duration: 30,
      actual_duration: 35,
      status: 'completed',
      status_label: '已完成',
      created_at: '2026-03-27 09:00',
      complete_time: '2026-03-27 09:35'
    }
  ];
  
  // 模拟统计数据
  const statistics = {
    today: 5,
    week: 23,
    month: 87
  };
  
  res.json({
    code: 0,
    data: {
      history,
      statistics
    }
  });
});

module.exports = router;
