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
    warningTimer: null,
    // 角色3：程一帆 - 可食用牌
    edibleCards: [],
    customEdibleCards: [],
    showAddEdibleDialog: false,
    newEdibleCardName: '',
    // 角色4：文晓帅 - 记录牌名
    recordedCards: [],
    basicCards: [],
    treasureCards: [],
    equipCards: [],
    customBasicCards: [],
    customTreasureCards: [],
    customEquipCards: [],
    showAddCardDialog: false,
    newCardName: '',
    addCardType: '',
    // 角色5：王知翰 - 蓄力点
    chargePoints: 0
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
    } else if (type === 'role3') {
      this.initRole3Data();
    } else if (type === 'role4') {
      this.initRole4Data();
    } else if (type === 'role5') {
      this.initRole5Data();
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
  },

  // ========== 角色3：程一帆 - 可食用牌 ==========
  initRole3Data() {
    // 计划内可食用牌
    const plannedCards = ['桃', '酒', '决斗', '桃园结义', '五谷丰登', '顺手牵羊', '木牛流马', '赤兔', '大宛', '紫骍', '的卢', '绝影', '爪黄飞电', '骅骝'];
    
    // 加载已保存的状态
    let savedEdible = wx.getStorageSync('role3EdibleCards');
    if (!savedEdible) {
      savedEdible = plannedCards.map(card => ({ name: card, active: false }));
      wx.setStorageSync('role3EdibleCards', savedEdible);
    }
    
    // 加载自定义牌
    let customCards = wx.getStorageSync('role3CustomEdibleCards') || [];
    
    this.setData({
      title: '焦糖晚餐',
      skillName: '寻肴&巨贾',
      color: '#ff69b4',
      bgGradient: 'linear-gradient(135deg, #3a1a2e 0%, #2d1f17 100%)',
      icon: '🍽️',
      storageKey: 'role3Data',
      edibleCards: savedEdible,
      customEdibleCards: customCards
    });
  },

  // 切换计划内可食用牌状态
  toggleEdibleCard(e) {
    const { index } = e.currentTarget.dataset;
    const edibleCards = this.data.edibleCards;
    edibleCards[index].active = !edibleCards[index].active;
    this.setData({ edibleCards });
    wx.setStorageSync('role3EdibleCards', edibleCards);
  },

  // 切换自定义可食用牌状态
  toggleCustomEdibleCard(e) {
    const { index } = e.currentTarget.dataset;
    const customEdibleCards = this.data.customEdibleCards;
    customEdibleCards[index].active = !customEdibleCards[index].active;
    this.setData({ customEdibleCards });
    wx.setStorageSync('role3CustomEdibleCards', customEdibleCards);
  },

  // 删除自定义可食用牌
  deleteCustomEdibleCard(e) {
    const { index } = e.currentTarget.dataset;
    let customEdibleCards = this.data.customEdibleCards;
    customEdibleCards.splice(index, 1);
    this.setData({ customEdibleCards });
    wx.setStorageSync('role3CustomEdibleCards', customEdibleCards);
  },

  // 显示添加自定义牌对话框
  showAddEdibleDialog() {
    this.setData({ 
      showAddEdibleDialog: true,
      newEdibleCardName: '' 
    });
  },

  // 隐藏添加自定义牌对话框
  hideAddEdibleDialog() {
    this.setData({ 
      showAddEdibleDialog: false,
      newEdibleCardName: '' 
    });
  },

  // 输入新牌名
  inputEdibleCardName(e) {
    this.setData({ newEdibleCardName: e.detail.value });
  },

  // 确认添加自定义牌
  confirmAddEdibleCard() {
    const name = this.data.newEdibleCardName.trim();
    if (!name) {
      wx.showToast({ title: '请输入牌名', icon: 'none' });
      return;
    }
    
    let customEdibleCards = this.data.customEdibleCards;
    // 检查是否已存在
    const exists = customEdibleCards.some(card => card.name === name);
    if (exists) {
      wx.showToast({ title: '牌名已存在', icon: 'none' });
      return;
    }
    
    customEdibleCards.push({ name, active: true });
    this.setData({ 
      customEdibleCards,
      showAddEdibleDialog: false,
      newEdibleCardName: ''
    });
    wx.setStorageSync('role3CustomEdibleCards', customEdibleCards);
  },

  // ========== 角色4：文晓帅 - 记录牌名 ==========
  initRole4Data() {
    // 基本牌
    const basicCards = ['杀', '闪', '桃', '酒'];
    // 锦囊牌
    const treasureCards = ['无中生有', '顺手牵羊', '过河拆桥', '铁索连环', '火攻', '南蛮入侵', '决斗', '借刀杀人', '五谷丰登', '桃园结义', '万箭齐发', '无懈可击', '乐不思蜀', '兵粮寸断', '闪电'];
    // 装备牌
    const equipCards = ['诸葛连弩', '雌雄双股剑', '青釭剑', '青龙偃月刀', '丈八蛇矛', '方天画戟', '麒麟弓', '贯石斧', '古锭刀', '朱雀羽扇', '寒冰剑', '八卦阵', '藤甲', '白银狮子', '仁王盾', '的卢', '绝影', '爪黄飞电', '骅骝', '赤兔', '大宛', '紫骍', '木牛流马'];
    
    // 加载已保存的状态
    let savedBasic = wx.getStorageSync('role4BasicCards');
    if (!savedBasic) {
      savedBasic = basicCards.map(card => ({ name: card, recorded: false }));
      wx.setStorageSync('role4BasicCards', savedBasic);
    }
    
    let savedTreasure = wx.getStorageSync('role4TreasureCards');
    if (!savedTreasure) {
      savedTreasure = treasureCards.map(card => ({ name: card, recorded: false }));
      wx.setStorageSync('role4TreasureCards', savedTreasure);
    }
    
    let savedEquip = wx.getStorageSync('role4EquipCards');
    if (!savedEquip) {
      savedEquip = equipCards.map(card => ({ name: card, recorded: false }));
      wx.setStorageSync('role4EquipCards', savedEquip);
    }
    
    // 已记录的牌
    let recordedCards = wx.getStorageSync('role4RecordedCards') || [];
    
    // 自定义牌
    let customBasic = wx.getStorageSync('role4CustomBasicCards') || [];
    let customTreasure = wx.getStorageSync('role4CustomTreasureCards') || [];
    let customEquip = wx.getStorageSync('role4CustomEquipCards') || [];
    
    this.setData({
      title: '饺嗣率谛',
      skillName: '婴摄&赫责',
      color: '#00bfff',
      bgGradient: 'linear-gradient(135deg, #1a2a3a 0%, #0d1f2d 100%)',
      icon: '📝',
      storageKey: 'role4Data',
      basicCards: savedBasic,
      treasureCards: savedTreasure,
      equipCards: savedEquip,
      recordedCards: recordedCards,
      customBasicCards: customBasic,
      customTreasureCards: customTreasure,
      customEquipCards: customEquip
    });
  },

  // 点击基本牌框框
  toggleBasicCard(e) {
    const { index } = e.currentTarget.dataset;
    const basicCards = this.data.basicCards;
    const isRecorded = basicCards[index].recorded;
    
    if (isRecorded) {
      // 如果已记录，返回原位置
      basicCards[index].recorded = false;
      const recordedCards = this.data.recordedCards.filter(card => card.name !== basicCards[index].name);
      this.setData({ basicCards, recordedCards });
      wx.setStorageSync('role4BasicCards', basicCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else {
      // 如果未记录，移动到已记录
      basicCards[index].recorded = true;
      const recordedCards = [...this.data.recordedCards, { ...basicCards[index], type: 'basic' }];
      this.setData({ basicCards, recordedCards });
      wx.setStorageSync('role4BasicCards', basicCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  // 点击锦囊牌框框
  toggleTreasureCard(e) {
    const { index } = e.currentTarget.dataset;
    const treasureCards = this.data.treasureCards;
    const isRecorded = treasureCards[index].recorded;
    
    if (isRecorded) {
      treasureCards[index].recorded = false;
      const recordedCards = this.data.recordedCards.filter(card => card.name !== treasureCards[index].name);
      this.setData({ treasureCards, recordedCards });
      wx.setStorageSync('role4TreasureCards', treasureCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else {
      treasureCards[index].recorded = true;
      const recordedCards = [...this.data.recordedCards, { ...treasureCards[index], type: 'treasure' }];
      this.setData({ treasureCards, recordedCards });
      wx.setStorageSync('role4TreasureCards', treasureCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  // 点击装备牌框框
  toggleEquipCard(e) {
    const { index } = e.currentTarget.dataset;
    const equipCards = this.data.equipCards;
    const isRecorded = equipCards[index].recorded;
    
    if (isRecorded) {
      equipCards[index].recorded = false;
      const recordedCards = this.data.recordedCards.filter(card => card.name !== equipCards[index].name);
      this.setData({ equipCards, recordedCards });
      wx.setStorageSync('role4EquipCards', equipCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else {
      equipCards[index].recorded = true;
      const recordedCards = [...this.data.recordedCards, { ...equipCards[index], type: 'equip' }];
      this.setData({ equipCards, recordedCards });
      wx.setStorageSync('role4EquipCards', equipCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  // 点击已记录的牌 - 移除
  removeRecordedCard(e) {
    const { index, name, type } = e.currentTarget.dataset;
    const recordedCards = this.data.recordedCards.filter(card => card.name !== name);
    
    // 更新对应分类的状态
    if (type === 'basic') {
      const basicCards = this.data.basicCards.map(card => 
        card.name === name ? { ...card, recorded: false } : card
      );
      this.setData({ recordedCards, basicCards });
      wx.setStorageSync('role4RecordedCards', recordedCards);
      wx.setStorageSync('role4BasicCards', basicCards);
    } else if (type === 'treasure') {
      const treasureCards = this.data.treasureCards.map(card => 
        card.name === name ? { ...card, recorded: false } : card
      );
      this.setData({ recordedCards, treasureCards });
      wx.setStorageSync('role4RecordedCards', recordedCards);
      wx.setStorageSync('role4TreasureCards', treasureCards);
    } else if (type === 'equip') {
      const equipCards = this.data.equipCards.map(card => 
        card.name === name ? { ...card, recorded: false } : card
      );
      this.setData({ recordedCards, equipCards });
      wx.setStorageSync('role4RecordedCards', recordedCards);
      wx.setStorageSync('role4EquipCards', equipCards);
    } else if (type === 'custom_basic') {
      const customBasicCards = this.data.customBasicCards.filter(card => card.name !== name);
      this.setData({ recordedCards, customBasicCards });
      wx.setStorageSync('role4RecordedCards', recordedCards);
      wx.setStorageSync('role4CustomBasicCards', customBasicCards);
    } else if (type === 'custom_treasure') {
      const customTreasureCards = this.data.customTreasureCards.filter(card => card.name !== name);
      this.setData({ recordedCards, customTreasureCards });
      wx.setStorageSync('role4RecordedCards', recordedCards);
      wx.setStorageSync('role4CustomTreasureCards', customTreasureCards);
    } else if (type === 'custom_equip') {
      const customEquipCards = this.data.customEquipCards.filter(card => card.name !== name);
      this.setData({ recordedCards, customEquipCards });
      wx.setStorageSync('role4RecordedCards', recordedCards);
      wx.setStorageSync('role4CustomEquipCards', customEquipCards);
    }
  },

  // 切换自定义牌状态
  toggleCustomBasicCard(e) {
    const { index } = e.currentTarget.dataset;
    const customBasicCards = this.data.customBasicCards;
    const isRecorded = customBasicCards[index].recorded;
    
    if (isRecorded) {
      customBasicCards[index].recorded = false;
      const recordedCards = this.data.recordedCards.filter(card => card.name !== customBasicCards[index].name);
      this.setData({ customBasicCards, recordedCards });
      wx.setStorageSync('role4CustomBasicCards', customBasicCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else {
      customBasicCards[index].recorded = true;
      const recordedCards = [...this.data.recordedCards, { ...customBasicCards[index], type: 'custom_basic' }];
      this.setData({ customBasicCards, recordedCards });
      wx.setStorageSync('role4CustomBasicCards', customBasicCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  toggleCustomTreasureCard(e) {
    const { index } = e.currentTarget.dataset;
    const customTreasureCards = this.data.customTreasureCards;
    const isRecorded = customTreasureCards[index].recorded;
    
    if (isRecorded) {
      customTreasureCards[index].recorded = false;
      const recordedCards = this.data.recordedCards.filter(card => card.name !== customTreasureCards[index].name);
      this.setData({ customTreasureCards, recordedCards });
      wx.setStorageSync('role4CustomTreasureCards', customTreasureCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else {
      customTreasureCards[index].recorded = true;
      const recordedCards = [...this.data.recordedCards, { ...customTreasureCards[index], type: 'custom_treasure' }];
      this.setData({ customTreasureCards, recordedCards });
      wx.setStorageSync('role4CustomTreasureCards', customTreasureCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  toggleCustomEquipCard(e) {
    const { index } = e.currentTarget.dataset;
    const customEquipCards = this.data.customEquipCards;
    const isRecorded = customEquipCards[index].recorded;
    
    if (isRecorded) {
      customEquipCards[index].recorded = false;
      const recordedCards = this.data.recordedCards.filter(card => card.name !== customEquipCards[index].name);
      this.setData({ customEquipCards, recordedCards });
      wx.setStorageSync('role4CustomEquipCards', customEquipCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else {
      customEquipCards[index].recorded = true;
      const recordedCards = [...this.data.recordedCards, { ...customEquipCards[index], type: 'custom_equip' }];
      this.setData({ customEquipCards, recordedCards });
      wx.setStorageSync('role4CustomEquipCards', customEquipCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  // 删除自定义牌
  deleteCustomCard(e) {
    const { index, type } = e.currentTarget.dataset;
    
    if (type === 'basic') {
      let customBasicCards = this.data.customBasicCards;
      const name = customBasicCards[index].name;
      customBasicCards.splice(index, 1);
      const recordedCards = this.data.recordedCards.filter(card => card.name !== name);
      this.setData({ customBasicCards, recordedCards });
      wx.setStorageSync('role4CustomBasicCards', customBasicCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else if (type === 'treasure') {
      let customTreasureCards = this.data.customTreasureCards;
      const name = customTreasureCards[index].name;
      customTreasureCards.splice(index, 1);
      const recordedCards = this.data.recordedCards.filter(card => card.name !== name);
      this.setData({ customTreasureCards, recordedCards });
      wx.setStorageSync('role4CustomTreasureCards', customTreasureCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else if (type === 'equip') {
      let customEquipCards = this.data.customEquipCards;
      const name = customEquipCards[index].name;
      customEquipCards.splice(index, 1);
      const recordedCards = this.data.recordedCards.filter(card => card.name !== name);
      this.setData({ customEquipCards, recordedCards });
      wx.setStorageSync('role4CustomEquipCards', customEquipCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  // 显示添加自定义牌对话框
  showAddCardDialog(e) {
    const { type } = e.currentTarget.dataset;
    this.setData({ 
      showAddCardDialog: true,
      newCardName: '',
      addCardType: type
    });
  },

  // 隐藏添加自定义牌对话框
  hideAddCardDialog() {
    this.setData({ 
      showAddCardDialog: false,
      newCardName: '',
      addCardType: ''
    });
  },

  // 输入新牌名
  inputCardName(e) {
    this.setData({ newCardName: e.detail.value });
  },

  // 确认添加自定义牌
  confirmAddCard() {
    const name = this.data.newCardName.trim();
    if (!name) {
      wx.showToast({ title: '请输入牌名', icon: 'none' });
      return;
    }
    
    const type = this.data.addCardType;
    
    if (type === 'basic') {
      let customBasicCards = this.data.customBasicCards;
      const exists = customBasicCards.some(card => card.name === name);
      if (exists) {
        wx.showToast({ title: '牌名已存在', icon: 'none' });
        return;
      }
      customBasicCards.push({ name, recorded: true });
      const recordedCards = [...this.data.recordedCards, { name, type: 'custom_basic', recorded: true }];
      this.setData({ 
        customBasicCards,
        recordedCards,
        showAddCardDialog: false,
        newCardName: ''
      });
      wx.setStorageSync('role4CustomBasicCards', customBasicCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else if (type === 'treasure') {
      let customTreasureCards = this.data.customTreasureCards;
      const exists = customTreasureCards.some(card => card.name === name);
      if (exists) {
        wx.showToast({ title: '牌名已存在', icon: 'none' });
        return;
      }
      customTreasureCards.push({ name, recorded: true });
      const recordedCards = [...this.data.recordedCards, { name, type: 'custom_treasure', recorded: true }];
      this.setData({ 
        customTreasureCards,
        recordedCards,
        showAddCardDialog: false,
        newCardName: ''
      });
      wx.setStorageSync('role4CustomTreasureCards', customTreasureCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    } else if (type === 'equip') {
      let customEquipCards = this.data.customEquipCards;
      const exists = customEquipCards.some(card => card.name === name);
      if (exists) {
        wx.showToast({ title: '牌名已存在', icon: 'none' });
        return;
      }
      customEquipCards.push({ name, recorded: true });
      const recordedCards = [...this.data.recordedCards, { name, type: 'custom_equip', recorded: true }];
      this.setData({ 
        customEquipCards,
        recordedCards,
        showAddCardDialog: false,
        newCardName: ''
      });
      wx.setStorageSync('role4CustomEquipCards', customEquipCards);
      wx.setStorageSync('role4RecordedCards', recordedCards);
    }
  },

  // ========== 角色5：王知翰 - 蓄力点 ==========
  initRole5Data() {
    let chargePoints = wx.getStorageSync('role5ChargePoints');
    // 校验数值范围，确保在 0~3 之间
    if (chargePoints === null || chargePoints === undefined || typeof chargePoints !== 'number' || chargePoints < 0 || chargePoints > 3) {
      chargePoints = 0;
      wx.setStorageSync('role5ChargePoints', chargePoints);
    }
    
    this.setData({
      title: '原音修士',
      skillName: '恩衡',
      color: '#9932cc',
      bgGradient: 'linear-gradient(135deg, #2e1a3a 0%, #1f172d 100%)',
      icon: '⚡',
      storageKey: 'role5Data',
      chargePoints: chargePoints
    });
  },

  // 增加蓄力点
  increaseCharge() {
    if (this.data.chargePoints < 3) {
      const chargePoints = this.data.chargePoints + 1;
      this.setData({ chargePoints });
      wx.setStorageSync('role5ChargePoints', chargePoints);
    } else {
      wx.showToast({ title: '已达最大值', icon: 'none' });
    }
  },

  // 减少蓄力点
  decreaseCharge() {
    if (this.data.chargePoints > 0) {
      const chargePoints = this.data.chargePoints - 1;
      this.setData({ chargePoints });
      wx.setStorageSync('role5ChargePoints', chargePoints);
    } else {
      wx.showToast({ title: '已达最小值', icon: 'none' });
    }
  }
});
