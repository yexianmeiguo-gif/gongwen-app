/**
 * queue 路由
 */
const express = require('express');
const router = express.Router();

// 使用 appointment 中的数据
const appointmentRoutes = require('./appointment');

/**
 * 获取我的排队预约
 * GET /api/queue/my
 */
router.get('/my', (req, res) => {
  // 模拟获取当前用户的队列中的预约
  const userId = 4; // 模拟当前用户
  
  // 这里需要从 appointment 模块获取数据
  // 简化处理：直接返回 Mock 数据
  const myAppointment = {
    id: 1,
    leader_name: '李主任',
    type: '请示',
    urgency: 'urgent',
    urgency_label: '特急',
    status: 'waiting',
    status_label: '待叫号',
    queue_position: 2,
    estimated_duration: 20,
    estimated_wait_time: 15,
    created_at: '2026-03-27 14:30'
  };
  
  res.json({
    code: 0,
    data: {
      appointment: myAppointment
    }
  });
});

/**
 * 叫号
 * POST /api/queue/:id/call
 */
router.post('/:id/call', (req, res) => {
  const id = parseInt(req.params.id);
  
  // TODO: 更新预约状态为 calling
  
  res.json({
    code: 0,
    message: '叫号成功'
  });
});

/**
 * 标记到场
 * POST /api/queue/:id/arrived
 */
router.post('/:id/arrived', (req, res) => {
  const id = parseInt(req.params.id);
  
  // TODO: 更新预约状态为 arrived
  
  res.json({
    code: 0,
    message: '已标记到场'
  });
});

/**
 * 标记完成
 * POST /api/queue/:id/complete
 */
router.post('/:id/complete', (req, res) => {
  const id = parseInt(req.params.id);
  
  // TODO: 更新预约状态为 completed
  
  res.json({
    code: 0,
    message: '已标记完成'
  });
});

module.exports = router;
