// pages/staff/mine/mine.js
const { API } = require('../../../utils/config.js');
const { get, del } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    userInfo: null,
    activeTab: 'waiting',
    appointments: []
  },

  onLoad() {
    // 加载用户信息
    const userInfo = app.globalData.userInfo;
    if (userInfo) {
      this.setData({ userInfo });
    }
    
    // 加载预约列表
    this.loadAppointments();
  },

  /**
   * 切换Tab
   */
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      activeTab: tab
    }, () => {
      this.loadAppointments();
    });
  },

  /**
   * 加载预约列表
   */
  loadAppointments() {
    const { activeTab } = this.data;
    
    // 根据Tab构造筛选参数
    let status = '';
    if (activeTab === 'waiting') {
      status = 'waiting,calling';  // 待叫号 + 叫号中
    } else if (activeTab === 'completed') {
      status = 'completed';
    } else if (activeTab === 'cancelled') {
      status = 'cancelled';
    } else {
      status = 'all';  // 全部
    }
    
    // 调用后端接口
    get(`${API.APPOINTMENTS}?status=${status}`)
      .then((res) => {
        this.setData({
          appointments: res.appointments || []
        });
      })
      .catch((err) => {
        console.error('加载预约列表失败:', err);
      });
  },

  /**
   * 取消预约
   */
  cancelAppointment(e) {
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '确认取消',
      content: '确定要取消这个预约吗？',
      success: (res) => {
        if (res.confirm) {
          // 调用取消接口
          del(API.APPOINTMENT_DETAIL.replace(':id', id))
            .then(() => {
              // 重新加载列表
              this.loadAppointments();
              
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
  }
});
