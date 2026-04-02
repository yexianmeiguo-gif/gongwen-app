# 部署指南

## 🚀 快速部署到 Render

### 1️⃣ 前置准备

- [x] GitHub 账号
- [x] Render 账号（用GitHub登录：https://render.com）
- [ ] 微信小程序管理员权限

---

### 2️⃣ 推送代码到 GitHub

```bash
cd ~/.openclaw/workspace/gongwen-appointment
git remote add origin https://github.com/YOUR_USERNAME/gongwen-appointment.git
git push -u origin main
```

---

### 3️⃣ 在 Render 创建服务

1. 登录 Render: https://render.com
2. 点击 **"New"** → **"Web Service"**
3. 连接 GitHub 仓库：`gongwen-appointment`
4. 配置：
   - **Name**: `gongwen-appointment-api`
   - **Environment**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && node src/main.js`
   - **Health Check Path**: `/health`
5. 点击 **"Create Web Service"**

---

### 4️⃣ 获取部署URL

部署完成后，Render 会给你一个URL，类似：
```
https://gongwen-appointment-api.onrender.com
```

---

### 5️⃣ 配置小程序

修改 `miniprogram/utils/config.js`:

```javascript
const API_BASE_URL = 'https://gongwen-appointment-api.onrender.com/api';
```

---

### 6️⃣ 配置合法域名

在微信小程序管理后台：

1. 登录 https://mp.weixin.qq.com
2. **开发** → **开发管理** → **开发设置**
3. **服务器域名** → **request合法域名**
4. 添加：`https://gongwen-appointment-api.onrender.com`
5. 保存并等待审核（通常立即生效）

---

### 7️⃣ 上传小程序代码

1. 微信开发者工具 → 点击 **"上传"**
2. 填写版本号和备注
3. 上传成功

---

### 8️⃣ 发布体验版

1. 登录小程序管理后台
2. **管理** → **版本管理**
3. 找到刚上传的版本
4. 点击 **"设为体验版"**
5. 添加体验成员

---

## 🎯 测试

体验成员用微信扫描**体验版二维码**即可测试！

---

## 📝 注意事项

### Render 免费套餐限制

- ✅ 自动SSL (HTTPS)
- ✅ 512MB RAM
- ⚠️ 15分钟无请求会休眠（首次请求慢）
- ✅ 每月750小时免费

### 避免休眠

可以配置定时ping（可选）：
```bash
# 每10分钟ping一次
*/10 * * * * curl https://gongwen-appointment-api.onrender.com/health
```

---

## 🔧 故障排查

### 查看日志

Render Dashboard → 你的服务 → **Logs**

### 常见问题

1. **502 Bad Gateway**
   - 检查 Start Command 是否正确
   - 检查端口是否使用 `process.env.PORT`

2. **Health Check Failed**
   - 确认 `/health` 接口返回 200 状态码

3. **代码未更新**
   - 推送新代码到 GitHub 后，Render 会自动重新部署
   - 或手动触发：Dashboard → **Manual Deploy**

---

## ✅ 部署完成清单

- [ ] 代码推送到 GitHub
- [ ] Render 服务创建成功
- [ ] 获取部署URL
- [ ] 小程序配置更新
- [ ] 合法域名配置
- [ ] 上传小程序代码
- [ ] 发布体验版
- [ ] 添加体验成员
- [ ] 测试完整流程

---

**祝部署顺利！** 🚀
