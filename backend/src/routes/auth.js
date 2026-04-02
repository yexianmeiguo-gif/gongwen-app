/**
 * 认证路由 - 登录/验证码
 */

const express = require('express');
const router = express.Router();

// Mock 数据库
const mockUsers = [
  { id: 1, phone: '13800138000', name: '李主任', role: 'leader', dept_name: '办公室' },
  { id: 2, phone: '13800138001', name: '张建国', role: 'staff', dept_name: '办公室' },
  { id: 3, phone: '13800138002', name: '系统管理员', role: 'admin', dept_name: '信息中心' }
];

const mockCodes = {}; // 存储验证码

/**
 * POST /api/auth/send-code
 * 发送验证码
 */
router.post('/send-code', (req, res) => {
  const { phone } = req.body;

  if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
    return res.status(400).json({
      code: 400,
      message: '手机号格式不正确'
    });
  }

  // 生成6位验证码
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  mockCodes[phone] = {
    code,
    expireAt: Date.now() + 5 * 60 * 1000 // 5分钟过期
  };

  console.log(`📱 [验证码] ${phone}: ${code}`);

  res.json({
    code: 0,
    message: '验证码发送成功',
    data: {
      phone,
      expire: 300 // 5分钟
    }
  });
});

/**
 * POST /api/auth/login
 * 登录
 */
router.post('/login', (req, res) => {
  const { phone, code } = req.body;

  if (!phone || !code) {
    return res.status(400).json({
      code: 400,
      message: '手机号和验证码不能为空'
    });
  }

  // 验证验证码
  const savedCode = mockCodes[phone];
  if (!savedCode) {
    return res.status(400).json({
      code: 400,
      message: '请先获取验证码'
    });
  }

  if (savedCode.expireAt < Date.now()) {
    delete mockCodes[phone];
    return res.status(400).json({
      code: 400,
      message: '验证码已过期'
    });
  }

  if (savedCode.code !== code) {
    return res.status(400).json({
      code: 400,
      message: '验证码错误'
    });
  }

  // 验证成功，删除验证码
  delete mockCodes[phone];

  // 查找用户
  const user = mockUsers.find(u => u.phone === phone);
  if (!user) {
    return res.status(404).json({
      code: 404,
      message: '用户不存在'
    });
  }

  // 生成token（Mock）
  const token = `mock_token_${user.id}_${Date.now()}`;

  res.json({
    code: 0,
    message: '登录成功',
    data: {
      token,
      userInfo: {
        id: user.id,
        phone: user.phone,
        name: user.name,
        role: user.role,
        dept_name: user.dept_name
      }
    }
  });
});

/**
 * POST /api/auth/logout
 * 退出登录
 */
router.post('/logout', (req, res) => {
  res.json({
    code: 0,
    message: '退出登录成功'
  });
});

module.exports = router;
