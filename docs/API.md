# API 接口文档

## 基础说明

### 接口基础地址
```
生产环境: https://your-domain.com/api
测试环境: http://localhost:3000/api
```

### 统一响应格式
```json
{
  "code": 0,           // 状态码（0-成功，非0-失败）
  "message": "成功",   // 提示信息
  "data": {}           // 响应数据
}
```

### 错误码说明
| 错误码 | 说明 |
|--------|------|
| 0 | 成功 |
| 1001 | 参数错误 |
| 1002 | 手机号格式错误 |
| 1003 | 验证码错误或已过期 |
| 2001 | 未授权（未登录） |
| 2002 | 账号已停用 |
| 2003 | 无权限操作 |
| 3001 | 预约不存在 |
| 3002 | 预约已取消 |
| 3003 | 预约已完成 |
| 5000 | 服务器内部错误 |

### 请求头
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Authorization | string | 是（登录后） | Bearer {token} |
| Content-Type | string | 是 | application/json |

---

## 1. 认证模块

### 1.1 发送验证码
```http
POST /auth/send-code
```

**请求参数**
```json
{
  "phone": "13800138000"  // 手机号
}
```

**响应示例**
```json
{
  "code": 0,
  "message": "验证码已发送",
  "data": {
    "expire_in": 300  // 有效期（秒）
  }
}
```

### 1.2 登录
```http
POST /auth/login
```

**请求参数**
```json
{
  "phone": "13800138000",  // 手机号
  "code": "123456"         // 验证码
}
```

**响应示例**
```json
{
  "code": 0,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": 1,
      "name": "张主任",
      "phone": "13800138000",
      "role": "leader",        // staff/leader/admin
      "dept_id": 1,
      "dept_name": "办公室",
      "position": "办公室主任",
      "available_status": "available",  // available-可接待, busy-暂不接待（仅领导）
      "auto_call": false       // 是否自动叫号（仅领导）
    }
  }
}
```

### 1.3 退出登录
```http
POST /auth/logout
```

**请求参数**
无

**响应示例**
```json
{
  "code": 0,
  "message": "退出成功"
}
```

---

## 2. 用户模块

### 2.1 获取用户信息
```http
GET /user/info
```

**响应示例**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "name": "张主任",
    "phone": "13800138000",
    "role": "leader",
    "dept_id": 1,
    "dept_name": "办公室",
    "position": "办公室主任",
    "available_status": "available",
    "auto_call": false
  }
}
```

### 2.2 获取领导列表
```http
GET /user/leaders
```

**响应示例**
```json
{
  "code": 0,
  "data": {
    "leaders": [
      {
        "id": 1,
        "name": "张主任",
        "dept_name": "办公室",
        "position": "办公室主任",
        "available_status": "available",  // 当前接待状态
        "waiting_count": 3                // 当前排队人数
      },
      {
        "id": 2,
        "name": "李处长",
        "dept_name": "人事处",
        "position": "人事处处长",
        "available_status": "busy",
        "waiting_count": 0
      }
    ]
  }
}
```

---

## 3. 预约模块

### 3.1 创建预约
```http
POST /appointments
```

**请求参数**
```json
{
  "leader_id": 1,               // 领导ID（必填）
  "type": "请示",               // 事项类型（必填）
  "file_no": "机关函〔2024〕1号", // 文件文号（可选）
  "urgency": "urgent",          // 紧急程度（special/urgent/expedited/normal，必填）
  "estimated_duration": 20,     // 预计时长（分钟，必填）
  "companions": ["王科员", "赵秘书"],  // 陪同人员（可选）
  "remark": "需要讨论预算方案"   // 备注（可选）
}
```

**响应示例**
```json
{
  "code": 0,
  "message": "预约成功",
  "data": {
    "appointment_id": 123,
    "queue_position": 2  // 当前排队位次
  }
}
```

### 3.2 我的预约列表
```http
GET /appointments?status=waiting&page=1&limit=10
```

**请求参数（Query）**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| status | string | 否 | 状态筛选（waiting/calling/arrived/completed/cancelled） |
| page | number | 否 | 页码（默认1） |
| limit | number | 否 | 每页数量（默认10） |

**响应示例**
```json
{
  "code": 0,
  "data": {
    "total": 15,
    "page": 1,
    "limit": 10,
    "list": [
      {
        "id": 123,
        "leader_id": 1,
        "leader_name": "张主任",
        "type": "请示",
        "file_no": "机关函〔2024〕1号",
        "urgency": "urgent",
        "urgency_label": "特急",
        "estimated_duration": 20,
        "companions": ["王科员", "赵秘书"],
        "status": "waiting",
        "status_label": "待叫号",
        "queue_position": 2,
        "created_at": "2024-03-27 14:30:00"
      }
    ]
  }
}
```

### 3.3 预约详情
```http
GET /appointments/:id
```

**响应示例**
```json
{
  "code": 0,
  "data": {
    "id": 123,
    "user_id": 3,
    "user_name": "王科员",
    "user_dept": "综合科",
    "leader_id": 1,
    "leader_name": "张主任",
    "type": "请示",
    "file_no": "机关函〔2024〕1号",
    "urgency": "urgent",
    "urgency_label": "特急",
    "estimated_duration": 20,
    "companions": ["王科员", "赵秘书"],
    "status": "calling",
    "status_label": "叫号中",
    "queue_position": 1,
    "call_time": "2024-03-27 15:00:00",
    "created_at": "2024-03-27 14:30:00",
    "remark": "需要讨论预算方案"
  }
}
```

### 3.4 取消预约
```http
DELETE /appointments/:id/cancel
```

**请求参数**
```json
{
  "reason": "临时有事"  // 取消原因（可选）
}
```

**响应示例**
```json
{
  "code": 0,
  "message": "取消成功"
}
```

---

## 4. 队列模块（领导端）

### 4.1 查询队列
```http
GET /queue/:leaderId
```

**响应示例**
```json
{
  "code": 0,
  "data": {
    "leader": {
      "id": 1,
      "name": "张主任",
      "available_status": "available",
      "auto_call": false
    },
    "queue": [
      {
        "id": 123,
        "user_name": "王科员",
        "user_dept": "综合科",
        "type": "请示",
        "file_no": "机关函〔2024〕1号",
        "urgency": "urgent",
        "urgency_label": "特急",
        "estimated_duration": 20,
        "companions": ["王科员", "赵秘书"],
        "status": "calling",
        "status_label": "叫号中",
        "queue_position": 1,
        "created_at": "2024-03-27 14:30:00"
      },
      {
        "id": 124,
        "user_name": "赵秘书",
        "user_dept": "文秘科",
        "type": "汇报",
        "urgency": "normal",
        "urgency_label": "平件",
        "estimated_duration": 15,
        "status": "waiting",
        "status_label": "待叫号",
        "queue_position": 2,
        "created_at": "2024-03-27 14:35:00"
      }
    ],
    "statistics": {
      "waiting_count": 2,     // 待叫号数量
      "calling_count": 1,     // 叫号中数量
      "arrived_count": 0,     // 已到场数量
      "completed_today": 5    // 今日已完成数量
    }
  }
}
```

### 4.2 叫号
```http
POST /queue/call/:appointmentId
```

**请求参数**
```json
{
  "joint_leaders": [      // 联合叫号（可选）
    {
      "id": 2,
      "name": "李处长"
    }
  ]
}
```

**响应示例**
```json
{
  "code": 0,
  "message": "叫号成功",
  "data": {
    "appointment_id": 123,
    "call_time": "2024-03-27 15:00:00"
  }
}
```

### 4.3 标记到场
```http
POST /queue/arrived/:appointmentId
```

**响应示例**
```json
{
  "code": 0,
  "message": "已标记到场"
}
```

### 4.4 标记完成
```http
POST /queue/completed/:appointmentId
```

**响应示例**
```json
{
  "code": 0,
  "message": "已完成"
}
```

---

## 5. 领导模块

### 5.1 更新接待状态
```http
PATCH /leader/status
```

**请求参数**
```json
{
  "available_status": "available",  // available-可接待, busy-暂不接待
  "auto_call": true                 // 是否开启自动叫号（可选）
}
```

**响应示例**
```json
{
  "code": 0,
  "message": "状态已更新"
}
```

### 5.2 接待记录
```http
GET /leader/history?page=1&limit=10&start_date=2024-03-01&end_date=2024-03-27
```

**请求参数（Query）**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | number | 否 | 页码（默认1） |
| limit | number | 否 | 每页数量（默认10） |
| start_date | string | 否 | 开始日期（YYYY-MM-DD） |
| end_date | string | 否 | 结束日期（YYYY-MM-DD） |

**响应示例**
```json
{
  "code": 0,
  "data": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "list": [
      {
        "id": 120,
        "user_name": "王科员",
        "user_dept": "综合科",
        "type": "请示",
        "urgency": "urgent",
        "urgency_label": "特急",
        "estimated_duration": 20,
        "actual_duration": 25,  // 实际用时（分钟）
        "call_time": "2024-03-27 09:00:00",
        "arrive_time": "2024-03-27 09:02:00",
        "complete_time": "2024-03-27 09:25:00",
        "status": "completed",
        "status_label": "已完成"
      }
    ]
  }
}
```

---

## 6. 操作日志模块

### 6.1 记录操作日志
```http
POST /logs
```

**请求参数**
```json
{
  "action": "create_appointment",  // 操作动作
  "target_type": "appointment",     // 操作对象类型
  "target_id": 123,                 // 操作对象ID
  "details": {                      // 详细信息（JSON）
    "leader_name": "张主任",
    "type": "请示",
    "urgency": "urgent"
  }
}
```

**响应示例**
```json
{
  "code": 0,
  "message": "日志已记录"
}
```

---

## 附录

### 紧急程度枚举
| 值 | 说明 |
|----|------|
| special | 特提 |
| urgent | 特急 |
| expedited | 加急 |
| normal | 平件 |

### 预约状态枚举
| 值 | 说明 |
|----|------|
| waiting | 待叫号 |
| calling | 叫号中 |
| arrived | 已到场 |
| completed | 已完成 |
| cancelled | 已取消 |

### 用户角色枚举
| 值 | 说明 |
|----|------|
| staff | 办事人员 |
| leader | 领导 |
| admin | 管理员 |

### 接待状态枚举
| 值 | 说明 |
|----|------|
| available | 可接待 |
| busy | 暂不接待 |
