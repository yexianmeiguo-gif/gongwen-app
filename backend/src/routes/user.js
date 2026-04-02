/**
 * user 路由
 */
const express = require('express');
const router = express.Router();

// Mock 用户数据
const USERS = [
  {
    id: 1,
    name: '李主任',
    phone: '13800138000',
    dept_name: '办公室',
    position: '办公室主任',
    role: 'leader',
    available_status: 'available'
  },
  {
    id: 2,
    name: '王处长',
    phone: '13800138001',
    dept_name: '人事处',
    position: '人事处处长',
    role: 'leader',
    available_status: 'available'
  },
  {
    id: 3,
    name: '赵局长',
    phone: '13800138002',
    dept_name: '财务局',
    position: '财务局局长',
    role: 'leader',
    available_status: 'busy'
  },
  {
    id: 4,
    name: '张建国',
    phone: '13800138001',
    dept_name: '办公室',
    position: '科员',
    role: 'staff'
  },
  {
    id: 5,
    name: '刘秘书',
    phone: '13800138011',
    dept_name: '人事处',
    position: '秘书',
    role: 'staff'
  },
  {
    id: 6,
    name: '陈科员',
    phone: '13800138012',
    dept_name: '财务处',
    position: '科员',
    role: 'staff'
  },
  {
    id: 7,
    name: '周主任',
    phone: '13800138013',
    dept_name: '综合处',
    position: '主任',
    role: 'staff'
  },
  {
    id: 8,
    name: '系统管理员',
    phone: '13800138002',
    dept_name: '信息中心',
    position: '管理员',
    role: 'admin'
  }
];

/**
 * 获取用户信息
 * GET /api/user/info
 */
router.get('/info', (req, res) => {
  // 从 token 中获取用户ID（这里简化处理）
  const userId = 4; // 模拟当前登录用户为张建国
  const user = USERS.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({
      code: 404,
      message: '用户不存在'
    });
  }
  
  res.json({
    code: 0,
    data: {
      userInfo: user
    }
  });
});

/**
 * 获取领导列表
 * GET /api/user/leaders
 */
router.get('/leaders', (req, res) => {
  const leaders = USERS.filter(u => u.role === 'leader');
  
  // 添加排队人数（模拟）
  const leadersWithQueue = leaders.map(leader => ({
    ...leader,
    waiting_count: Math.floor(Math.random() * 5)
  }));
  
  res.json({
    code: 0,
    data: {
      leaders: leadersWithQueue
    }
  });
});

/**
 * 获取用户列表（管理员）
 * GET /api/user/list
 */
router.get('/list', (req, res) => {
  // 添加角色标签
  const usersWithLabel = USERS.map(user => ({
    ...user,
    role_label: user.role === 'leader' ? '领导' : 
                user.role === 'admin' ? '管理员' : '办事员',
    phone: user.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') // 脱敏
  }));
  
  res.json({
    code: 0,
    data: {
      users: usersWithLabel
    }
  });
});

/**
 * 删除用户
 * DELETE /api/user/:id
 */
router.delete('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  
  // 模拟删除
  const index = USERS.findIndex(u => u.id === userId);
  
  if (index === -1) {
    return res.status(404).json({
      code: 404,
      message: '用户不存在'
    });
  }
  
  // 注意：这里只是模拟，实际不会真的删除
  res.json({
    code: 0,
    message: '删除成功'
  });
});

module.exports = router;
