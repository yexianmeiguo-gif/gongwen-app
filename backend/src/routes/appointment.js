/**
 * appointment 路由
 */
const express = require('express');
const router = express.Router();

// Mock 预约数据
let APPOINTMENTS = [
  {
    id: 1,
    user_id: 4,
    user_name: '张建国',
    user_dept_name: '办公室',
    leader_id: 1,
    leader_name: '李主任',
    matter_type: '请示',
    file_no: '办字〔2026〕第12号',
    urgency: 'urgent',
    urgency_label: '特急',
    estimated_duration: 20,
    companions: '王科员,赵秘书',
    status: 'waiting',
    status_label: '待叫号',
    queue_position: 2,
    created_at: '2026-03-27 14:30',
    updated_at: '2026-03-27 14:30'
  },
  {
    id: 2,
    user_id: 4,
    user_name: '张建国',
    user_dept_name: '办公室',
    leader_id: 2,
    leader_name: '王处长',
    matter_type: '汇报',
    file_no: null,
    urgency: 'normal',
    urgency_label: '平件',
    estimated_duration: 15,
    companions: '',
    status: 'waiting',
    status_label: '待叫号',
    queue_position: 5,
    created_at: '2026-03-27 15:00',
    updated_at: '2026-03-27 15:00'
  },
  {
    id: 3,
    user_id: 4,
    user_name: '张建国',
    user_dept_name: '办公室',
    leader_id: 3,
    leader_name: '赵局长',
    matter_type: '请示',
    file_no: '财字〔2026〕第8号',
    urgency: 'expedited',
    urgency_label: '加急',
    estimated_duration: 30,
    companions: '',
    status: 'completed',
    status_label: '已完成',
    created_at: '2026-03-26 10:00',
    updated_at: '2026-03-26 10:35',
    complete_time: '2026-03-26 10:35'
  }
];

let nextId = 4;

/**
 * 获取预约列表
 * GET /api/appointments?status=waiting,calling
 */
router.get('/', (req, res) => {
  const { status } = req.query;
  let appointments = APPOINTMENTS;
  
  // 筛选状态
  if (status && status !== 'all') {
    const statusList = status.split(',');
    appointments = appointments.filter(a => statusList.includes(a.status));
  }
  
  // 按创建时间倒序
  appointments.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  
  res.json({
    code: 0,
    data: {
      appointments
    }
  });
});

/**
 * 创建预约
 * POST /api/appointments
 */
router.post('/', (req, res) => {
  const {
    leader_id,
    matter_type,
    file_no,
    urgency,
    estimated_duration,
    companions
  } = req.body;
  
  // 模拟创建
  const newAppointment = {
    id: nextId++,
    user_id: 4, // 模拟当前用户
    user_name: '张建国',
    user_dept_name: '办公室',
    leader_id,
    leader_name: leader_id === 1 ? '李主任' : leader_id === 2 ? '王处长' : '赵局长',
    matter_type,
    file_no: file_no || null,
    urgency,
    urgency_label: urgency === 'special' ? '特提' : 
                   urgency === 'urgent' ? '特急' : 
                   urgency === 'expedited' ? '加急' : '平件',
    estimated_duration,
    companions: companions || '',
    status: 'waiting',
    status_label: '待叫号',
    queue_position: APPOINTMENTS.filter(a => a.leader_id === leader_id && a.status === 'waiting').length + 1,
    created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
    updated_at: new Date().toISOString().slice(0, 19).replace('T', ' ')
  };
  
  APPOINTMENTS.push(newAppointment);
  
  res.json({
    code: 0,
    message: '预约成功',
    data: {
      appointment: newAppointment
    }
  });
});

/**
 * 获取预约详情
 * GET /api/appointments/:id
 */
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const appointment = APPOINTMENTS.find(a => a.id === id);
  
  if (!appointment) {
    return res.status(404).json({
      code: 404,
      message: '预约不存在'
    });
  }
  
  res.json({
    code: 0,
    data: {
      appointment
    }
  });
});

/**
 * 取消预约
 * DELETE /api/appointments/:id
 */
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = APPOINTMENTS.findIndex(a => a.id === id);
  
  if (index === -1) {
    return res.status(404).json({
      code: 404,
      message: '预约不存在'
    });
  }
  
  // 标记为已取消
  APPOINTMENTS[index].status = 'cancelled';
  APPOINTMENTS[index].status_label = '已取消';
  APPOINTMENTS[index].cancel_time = new Date().toISOString().slice(0, 19).replace('T', ' ');
  
  res.json({
    code: 0,
    message: '取消成功'
  });
});

module.exports = router;
