# 机关公文签批预约叫号系统 - 后端API

## 项目简介

基于 Express.js 的后端 API 服务，为小程序提供数据支持。

## 技术栈

- **运行时**: Node.js 18+
- **框架**: Express.js
- **数据库**: Mock 数据（待接入真实数据库）
- **认证**: 手机验证码登录

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动服务器
```bash
# 开发模式（自动重启）
npm run dev

# 生产模式
npm start
```

### 3. 测试接口
```bash
# 健康检查
curl http://localhost:3000/health

# 发送验证码
curl -X POST http://localhost:3000/api/auth/send-code \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800138000"}'

# 登录（使用服务器日志中的验证码）
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800138000","code":"123456"}'
```

## API 文档

### 认证接口

#### 1. 发送验证码
```
POST /api/auth/send-code
```

**请求体**：
```json
{
  "phone": "13800138000"
}
```

**响应**：
```json
{
  "code": 200,
  "message": "验证码发送成功",
  "data": {
    "phone": "13800138000",
    "expire": 300
  }
}
```

#### 2. 登录
```
POST /api/auth/login
```

**请求体**：
```json
{
  "phone": "13800138000",
  "code": "123456"
}
```

**响应**：
```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "mock_token_1_xxxxx",
    "user": {
      "id": 1,
      "phone": "13800138000",
      "name": "李主任",
      "role": "leader",
      "dept_name": "办公室"
    }
  }
}
```

#### 3. 退出登录
```
POST /api/auth/logout
```

**响应**：
```json
{
  "code": 200,
  "message": "退出登录成功"
}
```

### 用户接口
```
GET /api/user/info - 获取用户信息
GET /api/user/leaders - 获取领导列表
```

### 预约接口
```
GET /api/appointments - 获取预约列表
POST /api/appointments - 创建预约
GET /api/appointments/:id - 获取预约详情
DELETE /api/appointments/:id - 取消预约
```

### 队列接口
```
GET /api/queue - 获取队列列表
POST /api/queue/:id/call - 叫号
POST /api/queue/:id/arrived - 标记到场
POST /api/queue/:id/complete - 标记完成
```

### 领导接口
```
GET /api/leader/queue - 获取当前队列
POST /api/leader/status - 切换接待状态
GET /api/leader/history - 获取接待记录
```

### 管理接口
```
GET /api/admin/users - 获取用户列表
POST /api/admin/users - 添加用户
PUT /api/admin/users/:id - 更新用户
DELETE /api/admin/users/:id - 删除用户
GET /api/admin/statistics - 获取统计数据
GET /api/admin/settings - 获取系统设置
PUT /api/admin/settings - 更新系统设置
```

## Mock 用户

当前系统内置3个测试用户：

| 手机号 | 姓名 | 角色 | 部门 |
|--------|------|------|------|
| 13800138000 | 李主任 | leader | 办公室 |
| 13800138001 | 张建国 | staff | 办公室 |
| 13800138002 | 系统管理员 | admin | 信息中心 |

## 目录结构

```
backend/
├── src/
│   ├── main.js           # 入口文件
│   ├── routes/           # 路由
│   │   ├── auth.js       # 认证路由（已实现）
│   │   ├── user.js       # 用户路由（待实现）
│   │   ├── appointment.js # 预约路由（待实现）
│   │   ├── queue.js      # 队列路由（待实现）
│   │   ├── leader.js     # 领导路由（待实现）
│   │   └── admin.js      # 管理路由（待实现）
│   ├── controllers/      # 控制器（待实现）
│   ├── services/         # 业务逻辑（待实现）
│   ├── models/           # 数据模型（待实现）
│   ├── middleware/       # 中间件（待实现）
│   └── config/           # 配置（待实现）
├── package.json
└── README.md
```

## 开发进度

- [x] 项目初始化
- [x] Express 框架搭建
- [x] 认证接口（登录/验证码）
- [ ] 用户接口
- [ ] 预约接口
- [ ] 队列接口
- [ ] 领导接口
- [ ] 管理接口
- [ ] 数据库集成
- [ ] JWT 认证
- [ ] 参数验证
- [ ] 错误处理
- [ ] 日志系统
- [ ] API 文档（Swagger）

## 下一步

1. **数据库接入**
   - 选择数据库（MySQL/PostgreSQL/MongoDB）
   - 设计数据表
   - 编写ORM模型

2. **完善API**
   - 实现所有路由
   - 添加JWT认证
   - 参数验证（使用 Joi/Validator）

3. **部署**
   - 添加环境变量
   - Docker化
   - CI/CD配置

## 环境变量

创建 `.env` 文件：

```env
PORT=3000
NODE_ENV=development

# 数据库（待配置）
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=gongwen
# DB_USER=postgres
# DB_PASSWORD=password

# JWT（待配置）
# JWT_SECRET=your_secret_key
# JWT_EXPIRE=7d
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可

MIT
