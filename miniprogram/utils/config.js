/**
 * 配置文件
 */

// 【开发模式】设置为 true 使用 Mock 数据，false 使用真实后端
const USE_MOCK = false;

// 后端 API 基础地址（生产环境请修改为实际域名）
// 真机预览使用电脑的局域网IP
const API_BASE_URL = 'http://192.168.1.3:3000/api';

// API 接口路径
const API = {
  // 认证相关
  LOGIN: '/auth/login',               // 登录
  SEND_CODE: '/auth/send-code',      // 发送验证码
  LOGOUT: '/auth/logout',             // 退出登录

  // 用户相关
  USER_INFO: '/user/info',            // 获取用户信息
  LEADERS: '/user/leaders',           // 获取领导列表
  USER_LIST: '/user/list',            // 获取用户列表（管理员）
  USER_DETAIL: '/user/:id',           // 用户详情/删除
  
  // 预约相关
  APPOINTMENTS: '/appointments',      // 预约列表（GET）/ 创建预约（POST）
  APPOINTMENT_DETAIL: '/appointments/:id',  // 预约详情（GET）/ 取消预约（DELETE）
  CANCEL_APPOINTMENT: '/appointments/:id/cancel', // 取消预约
  
  // 队列相关
  MY_APPOINTMENT: '/queue/my',         // 获取我的排队预约
  QUEUE_CALL: '/queue/:id/call',       // 叫号
  QUEUE_ARRIVED: '/queue/:id/arrived', // 标记到场
  QUEUE_COMPLETE: '/queue/:id/complete', // 标记完成
  
  // 领导相关
  LEADER_QUEUE: '/leader/queue',       // 获取领导的队列
  LEADER_STATUS: '/leader/status',     // 更新接待状态
  LEADER_HISTORY: '/leader/history'    // 接待记录
};

// 紧急程度配置
const URGENCY_OPTIONS = [
  { value: 'special', label: '特提', color: '#FF4D4F' },
  { value: 'urgent', label: '特急', color: '#FF7A45' },
  { value: 'expedited', label: '加急', color: '#FFA940' },
  { value: 'normal', label: '平件', color: '#D9D9D9' }
];

// 事项类型配置
const TYPE_OPTIONS = [
  { value: '请示', label: '请示' },
  { value: '报告', label: '报告' },
  { value: '汇报', label: '汇报' },
  { value: '其他', label: '其他' }
];

// 预计时长配置（分钟）
const DURATION_OPTIONS = [
  { value: 10, label: '10分钟' },
  { value: 15, label: '15分钟' },
  { value: 20, label: '20分钟' },
  { value: 30, label: '30分钟' },
  { value: 45, label: '45分钟' },
  { value: 60, label: '60分钟' }
];

// 预约状态配置
const STATUS_OPTIONS = [
  { value: 'waiting', label: '待叫号', color: '#1890FF' },
  { value: 'calling', label: '叫号中', color: '#FF4D4F' },
  { value: 'arrived', label: '已到场', color: '#FAAD14' },
  { value: 'completed', label: '已完成', color: '#52C41A' },
  { value: 'cancelled', label: '已取消', color: '#D9D9D9' }
];

// 获取紧急程度文本
function getUrgencyLabel(value) {
  const item = URGENCY_OPTIONS.find(opt => opt.value === value);
  return item ? item.label : value;
}

// 获取紧急程度颜色
function getUrgencyColor(value) {
  const item = URGENCY_OPTIONS.find(opt => opt.value === value);
  return item ? item.color : '#D9D9D9';
}

// 获取状态文本
function getStatusLabel(value) {
  const item = STATUS_OPTIONS.find(opt => opt.value === value);
  return item ? item.label : value;
}

// 获取状态颜色
function getStatusColor(value) {
  const item = STATUS_OPTIONS.find(opt => opt.value === value);
  return item ? item.color : '#D9D9D9';
}

module.exports = {
  USE_MOCK,
  API_BASE_URL,
  API,
  URGENCY_OPTIONS,
  TYPE_OPTIONS,
  DURATION_OPTIONS,
  STATUS_OPTIONS,
  getUrgencyLabel,
  getUrgencyColor,
  getStatusLabel,
  getStatusColor
};
