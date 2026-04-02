# 部署运行说明

## 环境要求

### 后端
- Java 8+ 或 Node.js 14+
- MySQL 5.7+
- Redis（可选，用于验证码缓存）

### 小程序
- 微信开发者工具 最新稳定版
- 微信小程序账号（已认证）

---

## 一、数据库初始化

### 1. 创建数据库
```bash
mysql -u root -p
```

执行建表SQL:
```bash
mysql -u root -p < database/schema.sql
```

### 2. 验证数据
登录MySQL查看:
```sql
USE gongwen_appointment;

-- 查看部门
SELECT * FROM departments;

-- 查看用户
SELECT * FROM users;
```

**注意**：示例用户密码/验证码由后端生成，初始数据仅供测试。

---

## 二、后端部署

### 方案A：Java + Spring Boot

#### 1. 配置数据库连接
编辑 `application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/gongwen_appointment?useUnicode=true&characterEncoding=utf8&useSSL=false
    username: root
    password: your_password
    
server:
  port: 8080
```

#### 2. 启动服务
```bash
mvn spring-boot:run
```

#### 3. 验证接口
访问 `http://localhost:8080/api/health`，应返回 `{"status": "ok"}`

---

### 方案B：Node.js + Express

#### 1. 安装依赖
```bash
cd backend
npm install
```

#### 2. 配置环境变量
创建 `.env` 文件:
```bash
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=gongwen_appointment

JWT_SECRET=your_jwt_secret_key
PORT=3000
```

#### 3. 启动服务
```bash
npm start
```

#### 4. 验证接口
访问 `http://localhost:3000/api/health`

---

## 三、小程序部署

### 1. 配置后端地址
编辑 `miniprogram/utils/config.js`:
```javascript
const API_BASE_URL = 'https://your-domain.com/api';  // 生产环境
// const API_BASE_URL = 'http://localhost:3000/api';  // 本地调试
```

### 2. 配置服务器域名
登录[微信公众平台](https://mp.weixin.qq.com/)：
1. 开发 → 开发管理 → 开发设置
2. 服务器域名 → request合法域名，添加后端域名
   - 示例：`https://your-domain.com`

### 3. 导入项目
1. 打开微信开发者工具
2. 导入项目，选择 `miniprogram/` 目录
3. 填写 AppID（从微信公众平台获取）

### 4. 编译预览
点击"编译"按钮，确保无报错。

### 5. 真机调试
1. 点击"预览"按钮
2. 手机微信扫码
3. 测试登录、预约、叫号流程

### 6. 上传代码
1. 点击"上传"按钮
2. 填写版本号和项目备注
3. 登录微信公众平台提交审核

---

## 四、生产环境配置

### 1. HTTPS证书
后端服务必须启用HTTPS（小程序要求）:
```nginx
server {
    listen 443 ssl;
    server_name your-domain.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    location /api/ {
        proxy_pass http://localhost:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 2. 数据库优化
```sql
-- 创建索引
ALTER TABLE appointments ADD INDEX idx_leader_status_created (leader_id, status, created_at);

-- 定期清理过期验证码
DELETE FROM verification_codes WHERE expire_at < NOW() - INTERVAL 1 DAY;
```

### 3. 日志管理
- 操作日志定期归档（建议保留6个月）
- 敏感操作日志不可删除

---

## 五、测试流程

### 1. 登录测试
- 手机号：`13800138000`（张主任-领导）
- 手机号：`13800138002`（王科员-办事人员）

### 2. 办事人员端测试
1. 登录
2. 首页 → 发起预约
3. 排队页查看位次
4. 收到叫号通知后到场

### 3. 领导端测试
1. 登录（领导账号）
2. 首页 → 查看队列
3. 点击"叫号"按钮
4. 标记"已到场" → "已完成"
5. 查看接待记录

---

## 六、常见问题

### Q1: 小程序提示"不在request合法域名列表中"
**解决**：在微信公众平台添加服务器域名，或开发者工具勾选"不校验合法域名"（仅开发调试）

### Q2: 登录时提示"验证码错误"
**检查**：
1. 后端是否正确发送验证码
2. 验证码是否已过期（默认5分钟）
3. Redis/数据库连接是否正常

### Q3: 队列位次不更新
**解决**：
1. 检查WebSocket连接（如使用实时推送）
2. 前端定时轮询队列接口（建议30秒）

### Q4: 水印不显示
**检查**：
1. `app.globalData.watermark` 是否正确初始化
2. 页面WXML是否包含水印组件

---

## 七、安全建议

### 1. 接口安全
- 所有接口启用JWT认证
- 敏感操作增加二次验证
- 限制API调用频率（防刷）

### 2. 数据安全
- 数据库连接使用SSL
- 敏感字段加密存储
- 定期备份数据库

### 3. 操作审计
- 所有操作写入日志表
- 日志包含IP、UserAgent、时间戳
- 禁止删除或修改日志

---

## 八、运维监控

### 1. 性能监控
- 监控API响应时间
- 监控数据库慢查询
- 监控小程序错误日志

### 2. 业务监控
- 每日预约数量统计
- 叫号平均等待时间
- 取消率监控

### 3. 告警设置
- 服务异常自动告警
- 数据库连接失败告警
- 磁盘空间不足告警

---

## 联系方式

技术支持：[待填写]  
文档版本：v1.0  
更新日期：2024-03-27
