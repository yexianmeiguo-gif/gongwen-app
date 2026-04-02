// pages/staff/queue/queue.js
const { API } = require('../../../utils/config.js');
const { get, del } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    // Mock 用户信息
    userInfo: {
      name: '张建国',
      phone: '13800138832',
      dept_name: '办公室',
      position: '科员'
    },
    
    // Mock 我的排队预约
    myAppointment: {
      id: 1,
      leader_name: '李主任',
      type: '请示',
      urgency: 'urgent',
      urgency_label: '特急',
      status: 'waiting',
      status_label: '待叫号',
      queue_position: 2,
      estimated_duration: 20,
      estimated_wait_time: 15,
      created_at: '2026-03-27 14:30'
    },
    
    // Mock 领导在岗状态
    leaders: [
      {
        id: 1,
        name: '李主任',
        dept_name: '办公室',
        position: '办公室主任',
        available_status: 'available',
        waiting_count: 3
      },
      {
        id: 2,
        name: '王处长',
        dept_name: '人事处',
        position: '人事处处长',
        available_status: 'available',
        waiting_count: 1
      },
      {
        id: 3,
        name: '赵局长',
        dept_name: '财务局',
        position: '财务局局长',
        available_status: 'busy',
        waiting_count: 0
      }
    ],
    
    refreshTimer: null
  },

  onLoad() {
    // 加载我的预约和队列数据
    this.loadData();
    
    // 开始自动刷新（每30秒）
    this.startAutoRefresh();
  },

  onUnload() {
    if (this.data.refreshTimer) {
      clearInterval(this.data.refreshTimer);
    }
  },

  /**
   * 加载数据
   */
  loadData() {
    // 并发请求我的预约和领导列表
    Promise.all([
      get(API.MY_APPOINTMENT),
      get(API.LEADERS)
    ]).then(([appointmentRes, leadersRes]) => {
      this.setData({
        myAppointment: appointmentRes.appointment,
        leaders: leadersRes.leaders
      });
    }).catch((err) => {
      console.error('加载数据失败:', err);
    });
  },

  /**
   * 开始自动刷新（每30秒）
   */
  startAutoRefresh() {
    const timer = setInterval(() => {
      this.loadData();
    }, 30000);

    this.setData({
      refreshTimer: timer
    });
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadData();
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  },

  /**
   * 取消预约
   */
  cancelMyAppointment() {
    if (!this.data.myAppointment) {
      return;
    }

    wx.showModal({
      title: '确认取消',
      content: '确定要取消排队预约吗？',
      success: (res) => {
        if (res.confirm) {
          const appointmentId = this.data.myAppointment.id;
          
          // 调用取消接口
          del(API.APPOINTMENT_DETAIL.replace(':id', appointmentId))
            .then(() => {
              this.setData({
                myAppointment: null
              });
              wx.showToast({
                title: '已取消',
                icon: 'success'
              });
            })
            .catch((err) => {
              console.error('取消预约失败:', err);
            });
        }
      }
    });
  },

  goAppointment() {
    wx.navigateTo({
      url: '/pages/staff/appointment/appointment'
    });
  }
});
