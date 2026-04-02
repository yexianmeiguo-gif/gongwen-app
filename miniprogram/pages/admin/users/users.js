// pages/admin/users/users.js
const { API } = require('../../../utils/config.js');
const { get, del } = require('../../../utils/request.js');
const app = getApp();

Page({
  data: {
    userInfo: null,
    currentTab: 'all',
    users: [],
    filteredUsers: [],
    staffCount: 0,
    leaderCount: 0
  },

  onLoad() {
    // 加载用户信息
    const userInfo = app.globalData.userInfo;
    if (userInfo) {
      this.setData({ userInfo });
    }
    
    // 加载用户列表
    this.loadUsers();
  },

  /**
   * 加载用户列表
   */
  loadUsers() {
    get(API.USER_LIST)
      .then((res) => {
        this.setData({
          users: res.users || []
        }, () => {
          this.filterUsers();
          this.calculateCounts();
        });
      })
      .catch((err) => {
        console.error('加载用户列表失败:', err);
      });
  },

  /**
   * 切换Tab
   */
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      currentTab: tab
    });
    this.filterUsers();
  },

  /**
   * 筛选用户
   */
  filterUsers() {
    const { currentTab, users } = this.data;
    let filtered = users;
    
    if (currentTab === 'staff') {
      filtered = users.filter(u => u.role === 'staff');
    } else if (currentTab === 'leader') {
      filtered = users.filter(u => u.role === 'leader');
    }
    
    this.setData({
      filteredUsers: filtered
    });
  },

  /**
   * 计算人数
   */
  calculateCounts() {
    const { users } = this.data;
    const staffCount = users.filter(u => u.role === 'staff').length;
    const leaderCount = users.filter(u => u.role === 'leader').length;
    
    this.setData({
      staffCount,
      leaderCount
    });
  },

  addUser() {
    wx.showToast({
      title: '添加用户（演示）',
      icon: 'none'
    });
  },

  editUser(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '编辑用户（演示）',
      icon: 'none'
    });
  },

  /**
   * 删除用户
   */
  deleteUser(e) {
    const id = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除该用户吗？',
      success: (res) => {
        if (res.confirm) {
          // 调用删除接口
          del(API.USER_DETAIL.replace(':id', id))
            .then(() => {
              // 重新加载列表
              this.loadUsers();
              
              wx.showToast({
                title: '删除成功',
                icon: 'success'
              });
            })
            .catch((err) => {
              console.error('删除用户失败:', err);
            });
        }
      }
    });
  }
});
