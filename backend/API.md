# API 接口文档

## 📋 完整接口列表

### 🔐 认证接口 (`/api/auth`)

| 方法 | 路径 | 说明 | Mock数据 |
|------|------|------|----------|
| POST | `/api/auth/send-code` | 发送验证码 | ✅ |
| POST | `/api/auth/login` | 登录 | ✅ |
| POST | `/api/auth/logout` | 退出登录 | ✅ |

**Mock 用户**：
- `13800138000` - 李主任 (leader)
- `13800138001` - 张建国 (staff)
- `13800138002` - 系统管理员 (admin)

---

### 👤 用户接口 (`/api/user`)

| 方法 | 路径 | 说明 | Mock数据 |
|------|------|------|----------|
| GET | `/api/user/info` | 获取用户信息 | ✅ |
| GET | `/api/user/leaders` | 获取领导列表 | ✅ (3个领导) |
| GET | `/api/user/list` | 获取用户列表（管理员） | ✅ (8个用户) |
| DELETE | `/api/user/:id` | 删除用户 | ✅ |

---

### 📅 预约接口 (`/api/appointments`)

| 方法 | 路径 | 说明 | Mock数据 |
|------|------|------|----------|
| GET | `/api/appointments?status=` | 获取预约列表 | ✅ (3条记录) |
| POST | `/api/appointments` | 创建预约 | ✅ |
| GET | `/api/appointments/:id` | 获取预约详情 | ✅ |
| DELETE | `/api/appointments/:id` | 取消预约 | ✅ |

**查询参数**：
- `status`: `waiting,calling` / `completed` / `cancelled` / `all`

---

### 🎯 队列接口 (`/api/queue`)

| 方法 | 路径 | 说明 | Mock数据 |
|------|------|------|----------|
| GET | `/api/queue/my` | 获取我的排队预约 | ✅ |
| POST | `/api/queue/:id/call` | 叫号 | ✅ |
| POST | `/api/queue/:id/arrived` | 标记到场 | ✅ |
| POST | `/api/queue/:id/complete` | 标记完成 | ✅ |

---

### 👔 领导接口 (`/api/leader`)

| 方法 | 路径 | 说明 | Mock数据 |
|------|------|------|----------|
| GET | `/api/leader/queue` | 获取领导的队列 | ✅ (4条记录) |
| POST | `/api/leader/status` | 切换接待状态 | ✅ |
| GET | `/api/leader/history` | 获取接待记录 | ✅ (3条历史) |

---

### 🔧 管理接口 (`/api/admin`)

| 方法 | 路径 | 说明 | Mock数据 |
|------|------|------|----------|
| GET | `/api/admin/statistics` | 获取统计数据 | ✅ |
| GET | `/api/admin/settings` | 获取系统设置 | ✅ |
| PUT | `/api/admin/settings` | 更新系统设置 | ✅ |

---

## 📊 返回格式

### 成功响应
```json
{
  "code": 0,
  "message": "success",
  "data": {
    ...
  }
}
```

### 错误响应
```json
{
  "code": 404,
  "message": "资源不存在"
}
```

---

## 🧪 测试示例

### 登录
```bash
# 1. 发送验证码
curl -X POST http://localhost:3000/api/auth/send-code \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800138000"}'

# 2. 登录
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800138000","code":"123456"}'
```

### 获取数据
```bash
# 获取领导列表
curl http://localhost:3000/api/user/leaders

# 获取预约列表（待叫号）
curl http://localhost:3000/api/appointments?status=waiting

# 获取领导队列
curl http://localhost:3000/api/leader/queue
```

### 创建预约
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "leader_id": 1,
    "matter_type": "请示",
    "file_no": "办字〔2026〕第1号",
    "urgency": "urgent",
    "estimated_duration": 20,
    "companions": "王科员"
  }'
```

---

## 📝 接口完成度

| 模块 | 完成度 | 说明 |
|------|--------|------|
| 认证接口 | 100% | ✅ 全部完成 |
| 用户接口 | 100% | ✅ 全部完成 |
| 预约接口 | 100% | ✅ 全部完成 |
| 队列接口 | 100% | ✅ 全部完成 |
| 领导接口 | 100% | ✅ 全部完成 |
| 管理接口 | 100% | ✅ 全部完成 |

**总计**: **23个接口**，全部使用 Mock 数据实现。
