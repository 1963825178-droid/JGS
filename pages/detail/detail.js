// pages/detail/detail.js
Page({
  data: {
    type: '',
    roleTitle: '',
    title: '',
    skillName: '',
    color: '',
    bgGradient: '',
    icon: '',
    attributes: [],
    storageKey: '',
    max3Count: 0,
    // 角色1：装备栏数据
    equipSlots: [],
    // 角色2：体力失去提示
    showWarning: false,
    warningTimer: null
  },

  onLoad(options) {
    const { type, title } = options;
    this.setData({ 
      type,
      roleTitle: decodeURIComponent(title || '')
    });
    
    // 根据类型加载不同配置
    if (type === 'role1') {
      this.initRole1Data();
    } else if (type === 'role2') {
      this.initRole2Data();
    }
  },

  // 角色1 - 黄典奎（智川内堀）
  initRole1Data() {
    let data = wx.getStorageSync('role1Data');
    if (!data) {
      data = {
        actionCount: 1,
        otherRoles: 1,
        givenCards: 1,
        drawCards: 1,
        targetCount: 1
      };
      wx.setStorageSync('role1Data', data);
    }

    this.setData({
      title: '智川内堀',
      skillName: '音盟',
      color: '#00ff88',
      bgGradient: 'linear-gradient(135deg, #1a3a2e 0%, #0d1f17 100%)',
      icon: '⚔️',
      storageKey: 'role1Data',
      attributes: [
        { key: 'actionCount', name: '出牌阶段可发动次数', value: data.actionCount, min: 1, max: 3, step: 1, color: '#ff6b6b', icon: '🎯' },
        { key: 'otherRoles', name: '参与议事的其他角色数', value: data.otherRoles, min: 1, max: 3, step: 1, color: '#ff9500', icon: '👥' },
        { key: 'givenCards', name: '其他议事角色交给你的牌数', value: data.givenCards, min: 1, max: 3, step: 1, color: '#6bcbff', icon: '🃏' },
        { key: 'drawCards', name: '其他议事角色交牌后的摸牌数', value: data.drawCards, min: 1, max: 3, step: 1, color: '#a855f7', icon: '📤' },
        { key: 'targetCount', name: '所有意见牌当【杀】的目标数', value: data.targetCount, min: 1, max: 3, step: 1, color: '#ffd93d', icon: '🗡️' }
      ],
      // 初始化装备栏数据
      equipSlots: this.initEquipSlots()
    });
    this.calculateMax3Count();
  },

  // 初始化装备栏
  initEquipSlots() {
    const storageData = wx.getStorageSync('role1EquipSlots');
    if (storageData) {
      return storageData;
    }
    // 5个装备栏：武器、防具、进攻马、防御马、宝物
    const defaultSlots = [
      { id: 0, name: '武器', icon: '⚔️', disabled: false },
      { id: 1, name: '防具', icon: '🛡️', disabled: false },
      { id: 2, name: '进攻马', icon: '🐎', disabled: false },
      { id: 3, name: '防御马', icon: '🐴', disabled: false },
      { id: 4, name: '宝物', icon: '💎', disabled: false }
    ];
    wx.setStorageSync('role1EquipSlots', defaultSlots);
    return defaultSlots;
  },

  // 切换装备栏废除状态
  toggleEquip(e) {
    const { index } = e.currentTarget.dataset;
    const equipSlots = this.data.equipSlots;
    equipSlots[index].disabled = !equipSlots[index].disabled;
    this.setData({ equipSlots });
    wx.setStorageSync('role1EquipSlots', equipSlots);
  },

  // 角色2 - 王浩（胶杯圣主）
  initRole2Data() {
    let data = wx.getStorageSync('role2Data');
    if (!data) {
      data = {
        drawCount: 1,
        discardCount: 1
      };
      wx.setStorageSync('role2Data', data);
    }

    this.setData({
      title: '胶杯圣主',
      skillName: '胶打',
      color: '#ff9500',
      bgGradient: 'linear-gradient(135deg, #3a2a1a 0%, #1f170d 100%)',
      icon: '🛡️',
      storageKey: 'role2Data',
      attributes: [
        { key: 'drawCount', name: '令一名角色摸牌数', value: data.drawCount, min: 1, max: 3, step: 1, color: '#00ff88', icon: '📥' },
        { key: 'discardCount', name: '然后其弃牌数', value: data.discardCount, min: 1, max: 3, step: 1, color: '#a855f7', icon: '📤' }
      ]
    });
    this.calculateMax3Count();
  },

  // 增加属性值
  onIncrease(e) {
    const { index } = e.currentTarget.dataset;
    const attributes = this.data.attributes;
    const attr = attributes[index];

    if (attr.value < attr.max) {
      attr.value = Math.min(attr.value + attr.step, attr.max);
      attributes[index] = attr;
      this.setData({ attributes });
      this.saveData();
      this.calculateMax3Count();
      
      // 角色2：数值到达3时显示体力失去提示
      if (this.data.type === 'role2' && attr.value === 3) {
        this.showWarningTip();
      }
    } else {
      wx.showToast({
        title: '已达最大值',
        icon: 'none'
      });
    }
  },

  // 显示体力失去警告提示
  showWarningTip() {
    // 清除之前的定时器
    if (this.data.warningTimer) {
      clearTimeout(this.data.warningTimer);
    }
    
    this.setData({ showWarning: true });
    
    // 1.8秒后淡出
    const timer = setTimeout(() => {
      this.setData({ showWarning: false, warningTimer: null });
    }, 1800);
    
    this.setData({ warningTimer: timer });
  },

  // 减少属性值
  onDecrease(e) {
    const { index } = e.currentTarget.dataset;
    const attributes = this.data.attributes;
    const attr = attributes[index];

    if (attr.value > attr.min) {
      attr.value = Math.max(attr.value - attr.step, attr.min);
      attributes[index] = attr;
      this.setData({ attributes });
      this.saveData();
      this.calculateMax3Count();
    } else {
      wx.showToast({
        title: '已达最小值',
        icon: 'none'
      });
    }
  },

  // 保存数据到本地存储
  saveData() {
    const data = {};
    this.data.attributes.forEach(attr => {
      data[attr.key] = attr.value;
    });
    wx.setStorageSync(this.data.storageKey, data);
  },

  // 计算数值为3的属性数量（用于角色2条件点亮）
  calculateMax3Count() {
    const max3Count = this.data.attributes.filter(attr => attr.value === 3).length;
    this.setData({ max3Count });
  },

  // 返回主页
  onBack() {
    wx.navigateBack();
  }
});
