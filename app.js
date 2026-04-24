// app.js - 游戏角色技能信息记录管理小程序
App({
  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        env: 'cloud1-2gwec6xx7cc079ab',
        traceUser: true
      });
    }

    // 初始化默认数据
    this.initStorageData();
  },

  initStorageData() {
    const characterData = wx.getStorageSync('characterData');
    const equipmentData = wx.getStorageSync('equipmentData');

    if (!characterData) {
      wx.setStorageSync('characterData', {
        hp: 100,
        attack: 50,
        defense: 30,
        speed: 80,
        lucky: 25
      });
    }

    if (!equipmentData) {
      wx.setStorageSync('equipmentData', {
        level: 1,
        quality: 5,
        durability: 100,
        enhance: 0,
        star: 3
      });
    }
  },

  globalData: {
    userInfo: null
  }
});
