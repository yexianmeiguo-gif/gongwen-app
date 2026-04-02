# 设计系统文档

## 🎨 Material Design 3 政务风格

基于你提供的 HTML 设计稿，已完整适配到微信小程序。

---

## 一、颜色系统

### 主色调（Primary）
- **主蓝**：`#00378a` - 顶栏、按钮、重要文字
- **深主蓝**：`#1c4ead` - 卡片背景、强调元素
- **淡蓝**：`#dae2ff` - 选中状态背景

### 次要色（Secondary）
- **次蓝**：`#415e90` - 次级文字、图标
- **淡次蓝**：`#aac7ff` - 次级背景

### 警示色（Tertiary）
- **警示红**：`#7f000c` - 紧急标签、警告
- **深警示红**：`#a90816` - 特提标签
- **淡红**：`#ffdad6` - 警告背景

### 表面色（Surface）
- **页面背景**：`#f7f9fc` - 全局背景
- **卡片背景**：`#ffffff` - 主卡片
- **二级背景**：`#eceef1` - 次级卡片
- **低级背景**：`#f2f4f7` - 输入框背景

### 文字色
- **主要文字**：`#191c1e` - 标题、正文
- **次要文字**：`#434652` - 说明文字
- **边框色**：`#737784` - 主边框
- **浅边框**：`#c3c6d4` - 分割线

---

## 二、字体系统

### 字号规范
| 级别 | 大小 | 用途 |
|------|------|------|
| `text-xl` | 40rpx | 页面标题 |
| `text-lg` | 36rpx | 卡片标题 |
| 正文（默认） | 32rpx | 正文、按钮 |
| `text-sm` | 28rpx | 说明文字 |
| `text-xs` | 24rpx | 辅助文字、水印 |

### 字重规范
| 类名 | 权重 | 用途 |
|------|------|------|
| `font-bold` | 700 | 标题、重要信息 |
| `font-medium` | 500 | 次级标题、标签 |
| 正常（默认） | 400 | 正文 |

---

## 三、间距系统

### 内边距（Padding）
- **卡片内边距**：`40rpx`（主卡片）、`30rpx`（次级卡片）
- **表单项间距**：`40rpx`（垂直间距）
- **小组件间距**：`16rpx`（Radio卡片）

### 外边距（Margin）
- **模块间距**：`60rpx`（表单区域）
- **元素间距**：`30rpx`（表单项）
- **小间距**：`20rpx`、`10rpx`（细微调整）

---

## 四、圆角系统

| 元素 | 圆角大小 | 说明 |
|------|----------|------|
| 主卡片 | `24rpx` | 主要卡片容器 |
| 次级卡片 | `16rpx` | 输入框、Textarea |
| 警告框 | `32rpx` | 大圆角警告框 |
| 徽标 | `40rpx` | 半圆角徽标 |

---

## 五、组件库

### 1. 按钮（Button）
```html
<!-- 主要按钮 -->
<button class="btn btn-primary">立即预约 →</button>

<!-- 次要按钮 -->
<button class="btn btn-secondary">取消</button>

<!-- 危险按钮 -->
<button class="btn btn-danger">删除</button>

<!-- 禁用按钮 -->
<button class="btn btn-disabled" disabled>不可用</button>
```

**规范**：
- 高度：`88rpx`
- 字号：`32rpx`、字重：`700`
- 圆角：`24rpx`
- 主按钮带阴影：`0 8rpx 24rpx rgba(0, 55, 138, 0.2)`

---

### 2. 表单输入框

#### 下划线输入框（Material Design）
```html
<input class="form-input-underline" type="text" placeholder="请输入" />
```

**特点**：
- 透明背景
- 下边框：`4rpx solid` + 聚焦时变主色
- 字号：`32rpx`

#### 卡片式选择器
```html
<view class="form-picker-card">
  <text>选择内容</text>
  <text>›</text>
</view>
```

**特点**：
- 背景色：`var(--color-surface-container-low)`
- 圆角：`24rpx`
- 内边距：`24rpx 30rpx`

---

### 3. Radio卡片网格

#### 4格网格（紧急程度）
```html
<view class="radio-grid radio-grid-4">
  <view class="radio-card radio-card-urgent">特提</view>
  <view class="radio-card radio-card-active">特急</view>
  <view class="radio-card">加急</view>
  <view class="radio-card">平件</view>
</view>
```

**样式类**：
- `.radio-card-active`：选中状态（蓝色边框+背景）
- `.radio-card-urgent`：紧急状态（红色边框+背景）

---

### 4. 徽标（Badge）
```html
<view class="badge badge-special">特提</view>
<view class="badge badge-urgent">特急</view>
<view class="badge badge-expedited">加急</view>
<view class="badge badge-normal">平件</view>
```

**颜色映射**：
- 特提 → 深红 `#a90816`
- 特急 → 橙红 `#ff7a45`
- 加急 → 橙黄 `#ffa940`
- 平件 → 灰色 `#e6e8eb`

---

### 5. 警告卡片
```html
<view class="warning-card">
  <view class="warning-icon">⚠️</view>
  <view>
    <view class="warning-title">安全提示</view>
    <view class="warning-text">严禁输入涉密内容...</view>
  </view>
</view>
```

**特点**：
- 毛玻璃效果：`backdrop-filter: blur(40rpx)`
- 半透明背景：`rgba(230, 232, 235, 0.5)`
- 大圆角：`32rpx`

---

### 6. 固定底部操作栏
```html
<view class="fixed-bottom-bar">
  <view class="btn-group">
    <button class="btn btn-secondary">取消</button>
    <button class="btn btn-primary">确定</button>
  </view>
</view>
```

**特点**：
- 毛玻璃背景：`rgba(255, 255, 255, 0.8)` + `blur(40rpx)`
- 顶部阴影：`0 -8rpx 48rpx rgba(0, 0, 0, 0.08)`
- 按钮比例：次要按钮 `flex: 1`，主按钮 `flex: 2`

---

## 六、安全水印

### 实现方式
```html
<view class="watermark">
  <view class="watermark-text">姓名 8832 内部公文严禁外传</view>
  <!-- 重复9次（3x3网格） -->
</view>
```

### 样式规范
- **位置**：`position: fixed`，全屏覆盖
- **层级**：`z-index: 9999`
- **透明度**：`opacity: 0.05`（5%）
- **旋转**：`rotate(-30deg) scale(1.5)`
- **字号**：`24rpx`
- **网格**：`3列 x 3行`

---

## 七、阴影系统

### 卡片阴影
```css
box-shadow: 0 64rpx 128rpx -24rpx rgba(0, 0, 0, 0.06);
```
- 柔和深度，符合政务风格

### 按钮阴影
```css
box-shadow: 0 8rpx 24rpx rgba(0, 55, 138, 0.2);
```
- 带品牌色的投影

### 底栏阴影
```css
box-shadow: 0 -8rpx 48rpx 0 rgba(0, 0, 0, 0.08);
```
- 向上投影，分离感

---

## 八、交互反馈

### 按钮按下
```css
.btn-primary:active {
  transform: scale(0.95);
  opacity: 0.9;
}
```

### 卡片悬停（H5端）
```css
.form-picker-card:active {
  background-color: var(--color-surface-container);
}
```

---

## 九、Bento布局

### 两列网格（小字段）
```html
<view style="display: grid; grid-template-columns: 1fr 1fr; gap: 32rpx;">
  <view class="form-item">...</view>
  <view class="form-item">...</view>
</view>
```

**适用场景**：
- 事项类型 + 文件文号
- 预计时长 + 陪同人员

---

## 十、响应式建议

### 小程序适配
- 默认单列布局（750rpx设计稿）
- iPad 横屏时，容器最大宽度 `max-width: 1200rpx`
- 使用 `container-sm` / `container-md` 类控制

---

## 结论

这套设计系统**完全基于你提供的 HTML 设计稿**，已适配微信小程序：
- ✅ 颜色系统（Material Design 3）
- ✅ 字体/间距/圆角规范
- ✅ 组件库（按钮、表单、卡片、警告）
- ✅ 安全水印层
- ✅ 固定底栏（毛玻璃效果）
- ✅ Bento布局（两列网格）

所有代码已写入 `app.wxss`，可直接复用！
