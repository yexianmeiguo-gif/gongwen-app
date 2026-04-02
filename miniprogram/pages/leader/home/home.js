// pages/leader/home/home.js
const { API } = require('../../../utils/config.js');
const { get, post, patch } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    // Mock 领导信息
    userInfo: {
      id: 1,
      name: '李主任',
      phone: '13800138000',
      dept_name: '办公室',
      position: '办公室主任',
      role: 'leader',
      available_status: 'available'
    },
    
    leaderStatus: 'available',
    
    // Mock 统计数据
    statistics: {
      waiting_count: 3,
      calling_count: 1,
      arrived_count: 0,
      completed_today: 5
    },
    
    // Mock 队列数据
    queue: [
      {
        id: 1,
        user_name: '张建国',
        user_dept_name: '办公室',
        type: '请示',
        file_no: '办字〔2026〕第12号',
        urgency: 'special',
        urgency_label: '特提',
        status: 'calling',
        status_label: '叫号中',
        estimated_duration: 20,
        companions: ['王科员', '赵秘书'],
        queue_position: 1,
        created_at: '2026-03-27 14:30'
      },
      {
        id: 2,
        user_name: '刘秘书',
        user_dept_name: '人事处',
        type: '汇报',
        file_no: null,
        urgency: 'urgent',
        urgency_label: '特急',
        status: 'waiting',
        status_label: '待叫号',
        estimated_duration: 15,
        companions: [],
        queue_position: 2,
        created_at: '2026-03-27 14:45'
      },
      {
        id: 3,
        user_name: '陈科员',
        user_dept_name: '财务处',
        type: '请示',
        file_no: '财字〔2026〕第8号',
        urgency: 'expedited',
        urgency_label: '加急',
        status: 'waiting',
        status_label: '待叫号',
        estimated_duration: 25,
        companions: ['孙处长'],
        queue_position: 3,
        created_at: '2026-03-27 15:00'
      },
      {
        id: 4,
        user_name: '周主任',
        user_dept_name: '综合处',
        type: '汇报',
        file_no: null,
        urgency: 'normal',
        urgency_label: '平件',
        status: 'waiting',
        status_label: '待叫号',
        estimated_duration: 10,
        companions: [],
        queue_position: 4,
        created_at: '2026-03-27 15:15'
      }
    ],
    
    refreshTimer: null
  },

  onLoad() {
    // 加载队列数据
    this.loadQueue();
    
    // 开始自动刷新（每15秒）
    this.startAutoRefresh();
  },

  onUnload() {
    if (this.data.refreshTimer) {
      clearInterval(this.data.refreshTimer);
    }
  },

  /**
   * 切换接待状态
   */
  toggleStatus(e) {
    const status = e.detail.value ? 'available' : 'busy';
    
    // 调用后端接口
    post(API.LEADER_STATUS, { status })
      .then(() => {
        this.setData({
          leaderStatus: status
        });
        
        wx.showToast({
          title: status === 'available' ? '已切换为可接待' : '已切换为暂不接待',
          icon: 'success'
        });
      })
      .catch((err) => {
        console.error('切换状态失败:', err);
        // 恢复原状态
        this.setData({
          leaderStatus: this.data.leaderStatus
        });
      });
  },

  autoCallNext() {
    const firstWaiting = this.data.queue.find(item => item.status === 'waiting');
    
    if (!firstWaiting) {
      wx.showToast({
        title: '当前无待叫号预约',
        icon: 'none'
      });
      return;
    }

    this.callAppointment({ currentTarget: { dataset: { id: firstWaiting.id } } });
  },

  /**
   * 叫号
   */
  callAppointment(e) {
    const id = e.currentTarget.dataset.id;
    
    // 调用叫号接口
    post(API.QUEUE_CALL.replace(':id', id))
      .then(() => {
        // 刷新队列
        this.loadQueue();
        
        wx.showToast({
          title: '叫号成功',
          icon: 'success'
        });
      })
      .catch((err) => {
        console.error('叫号失败:', err);
      });
  },

  /**
   * 标记到场
   */
  markArrived(e) {
    const id = e.currentTarget.dataset.id;
    
    // 调用标记到场接口
    post(API.QUEUE_ARRIVED.replace(':id', id))
      .then(() => {
        // 刷新队列
        this.loadQueue();
        
        wx.showToast({
          title: '已标记到场',
          icon: 'success'
        });
      })
      .catch((err) => {
        console.error('标记到场失败:', err);
      });
  },

  /**
   * 标记完成
   */
  markCompleted(e) {
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '确认完成',
      content: '确认已完成签批？',
      success: (res) => {
        if (res.confirm) {
          // 调用完成接口
          post(API.QUEUE_COMPLETE.replace(':id', id))
            .then(() => {
              // 刷新队列
              this.loadQueue();
              
              wx.showToast({
                title: '已完成',
                icon: 'success'
              });
            })
            .catch((err) => {
              console.error('标记完成失败:', err);
            });
        }
      }
    });
  },

  goHistory() {
    wx.navigateTo({
      url: '/pages/leader/history/history'
    });
  },

  /**
   * 加载队列数据
   */
  loadQueue() {
    get(API.LEADER_QUEUE)
      .then((res) => {
        this.setData({
          queue: res.queue,
          statistics: res.statistics,
          leaderStatus: res.leader_status
        });
      })
      .catch((err) => {
        console.error('加载队列失败:', err);
      });
  },

  /**
   * 开始自动刷新（每15秒）
   */
  startAutoRefresh() {
    const timer = setInterval(() => {
      this.loadQueue();
    }, 15000);

    this.setData({
      refreshTimer: timer
    });
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadQueue();
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
});
