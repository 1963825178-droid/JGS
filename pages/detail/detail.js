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
    hp: 0,
    maxHp: 0,
    healthStorageKey: '',
    healthLimit: 50,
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
    chargePoints: 0,
    // 角色6：黄奕龙 - 锻标记
    forgeCount: 0,
    role6DamageCountdown: 3,
    // 角色7：西西弗胶 - 胶石
    mergeItems: [],
    mergeConfirmEnabled: false,
    refreshConfirming: false,
    // 角色8：闫方正&文晓帅 - 皇战
    kingCard: '',
    smallKingCard: '',
    selectingFor: '',  // 'king' | 'smallKing' | ''
    r8BasicCards: [],
    r8TreasureCards: [],
    r8EquipCards: [],
    r8CustomBasicCards: [],
    r8CustomTreasureCards: [],
    r8CustomEquipCards: [],
    showAddR8CardDialog: false,
    newR8CardName: '',
    addR8CardType: '',
    // 角色9：邹印 - 九宫格&蓄力点
    gridHighlights: [false, false, false, false, false, false, false, false, false],
    r9ChargePoints: 1,
    // 角色10：贾士杰 - 胶始&乱胶
    mainCard1: '铁索连环',  // 可被替换的牌名1
    mainCard2: '杀',        // 可被替换的牌名2
    mainCard3: '闪电',      // 可被替换的牌名3
    selectingCard: '',     // 当前正在选择的牌位: 'card1' | 'card2' | 'card3' | ''
    normalTreasureCards: [],    // 普通锦囊牌
    basicCards: [],             // 基本牌
    delayedTreasureCards: [],  // 延时锦囊牌
    customNormalTreasureCards: [],  // 自定义普通锦囊牌
    customBasicCardsR10: [],         // 自定义基本牌
    customDelayedTreasureCards: [],  // 自定义延时锦囊牌
    // 角色2：王浩 - 骰子
    diceActive: false,
    diceRolling: false,
    diceResult: 0,
    diceSkill: null,
    showDiceResult: false,
    // 角色11：诡变诗杰-王浩 - 胶诗
    r11Points: [],
    r11ActiveSkills: [],
    // 角色12：勤政誓杰-阿卜来提 - 寡言
    role12SeatSelections: [false, false, false, false, false, false, false, false, false],
    role12CardTypeSelections: [false, false, false],
    role12CardTypeLabels: ['基本牌', '锦囊牌', '装备牌']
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
    } else if (type === 'role6') {
      this.initRole6Data();
    } else if (type === 'role7') {
      this.initRole7Data();
    } else if (type === 'role8') {
      this.initRole8Data();
    } else if (type === 'role9') {
      this.initRole9Data();
    } else if (type === 'role10') {
      this.initRole10Data();
    } else if (type === 'role11') {
      this.initRole11Data();
    } else if (type === 'role12') {
      this.initRole12Data();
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
      icon: '🎮',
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
    const defaultSlots = this.getDefaultRole1EquipSlots();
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
      icon: '👑',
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
      } else if (this.data.type === 'role1' && attr.value === 3) {
        wx.showToast({
          title: '你须减少1点体力上限',
          icon: 'none',
          duration: 2000
        });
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
    const diceActive = max3Count >= 2;
    this.setData({ max3Count, diceActive });
    // 骰子熄灭时重置状态
    if (!diceActive) {
      this.setData({
        diceResult: 0,
        diceSkill: null,
        showDiceResult: false
      });
    }
  },

  // 角色2：掷骰子
  rollDice() {
    if (!this.data.diceActive || this.data.diceRolling) return;
    this.setData({ diceRolling: true, showDiceResult: false });

    // 快速切换数字动画
    let count = 0;
    const total = 12;
    const timer = setInterval(() => {
      this.setData({ diceResult: Math.floor(Math.random() * 6) + 1 });
      count++;
      if (count >= total) {
        clearInterval(timer);
        // 最终结果
        const finalResult = Math.floor(Math.random() * 6) + 1;
        const skill = this.getDiceSkill(finalResult);
        this.setData({
          diceRolling: false,
          diceResult: finalResult,
          diceSkill: skill,
          showDiceResult: true
        });
      }
    }, 100);
  },

  // 角色2：根据骰面获取技能
  getDiceSkill(point) {
    const skillMap = {
      1: {
        name: '诈降',
        desc: '当你因"胶打"弃牌后，你摸三张牌，然后若此时为你的出牌阶段内，则本回合你使用【杀】的次数上限+1、使用红色【杀】无距离限制且不能被抵消。'
      },
      2: {
        name: '知略',
        desc: '当你因"胶打"弃牌后，你本回合的手牌上限+1，且你选择一项：1.移动场上的一张牌；2.摸一张牌，并视为使用一张无距离限制且不计入次数的【杀】。'
      },
      3: {
        name: '伪溃',
        desc: '当你因"胶打"弃牌后，你选择一名有手牌的其他角色观看其手牌：若其手牌中有【闪】，则视为你对其使用【杀】，且本回合你计算与其的距离视为1；若其手牌中没有【闪】，你弃置其中一张牌。'
      },
      4: {
        name: '战意',
        desc: '当你因"胶打"弃牌后，你弃置一张牌，根据牌的类别获得以下效果直到出牌阶段结束：基本牌，你可以将一张基本牌当成任意基本牌使用，你使用的第一张基本牌造成的伤害量或回复量+1；锦囊牌，你摸三张牌且使用锦囊不能被【无懈可击】响应；装备牌，你使用【杀】指定唯一一名角色为目标后，该角色须弃置两张牌，然后你选择其中一张获得之。'
      },
      5: {
        name: '椎锋',
        desc: '当你因"胶打"弃牌后，你视为使用一张【决斗】，此【决斗】对你造成伤害时，防止之，然后此技能本阶段失效。'
      },
      6: {
        name: '强袭',
        desc: '当你因"胶打"弃牌后，你对你本回合未以此法选择过的一名其他角色造成1点伤害。'
      }
    };
    return skillMap[point] || null;
  },

  // 返回主页
  onBack() {
    wx.navigateBack();
  },

  getDefaultRole1EquipSlots() {
    return [
      { id: 0, name: '武器', icon: '⚔️', disabled: false },
      { id: 1, name: '防具', icon: '🛡️', disabled: false },
      { id: 2, name: '进攻马', icon: '🐎', disabled: false },
      { id: 3, name: '防御马', icon: '🐴', disabled: false },
      { id: 4, name: '宝物', icon: '💎', disabled: false }
    ];
  },

  // ========== 体力信息：角色3/角色6共用 ==========
  normalizeHealthValue(value, fallback) {
    if (typeof value !== 'number' || !isFinite(value)) {
      return fallback;
    }
    return Math.floor(value);
  },

  initHealthData(storageKey, defaultHp, defaultMaxHp) {
    const savedHealth = wx.getStorageSync(storageKey);
    const limit = this.data.healthLimit;
    let maxHp = defaultMaxHp;
    let hp = defaultHp;

    if (savedHealth) {
      hp = this.normalizeHealthValue(savedHealth.hp, defaultHp);
      maxHp = this.normalizeHealthValue(savedHealth.maxHp, defaultMaxHp);
    }

    maxHp = Math.max(0, Math.min(maxHp, limit));
    if (hp > maxHp) {
      hp = maxHp;
    }

    this.setData({ hp, maxHp, healthStorageKey: storageKey });
    wx.setStorageSync(storageKey, { hp, maxHp });
  },

  saveHealthData(hp = this.data.hp, maxHp = this.data.maxHp) {
    if (!this.data.healthStorageKey) return;
    wx.setStorageSync(this.data.healthStorageKey, { hp, maxHp });
  },

  increaseHp() {
    if (this.data.hp >= this.data.maxHp) {
      wx.showToast({ title: '已达体力上限', icon: 'none' });
      return;
    }
    const hp = Math.min(this.data.hp + 1, this.data.maxHp);
    this.setData({ hp });
    this.saveHealthData(hp, this.data.maxHp);
  },

  decreaseHp() {
    const hp = this.data.hp - 1;
    this.setData({ hp });
    this.saveHealthData(hp, this.data.maxHp);
  },

  increaseMaxHp() {
    if (this.data.maxHp >= this.data.healthLimit) {
      wx.showToast({ title: '已达设置上限', icon: 'none' });
      return;
    }
    const maxHp = this.data.maxHp + 1;
    this.setData({ maxHp });
    this.saveHealthData(this.data.hp, maxHp);
  },

  decreaseMaxHp() {
    if (this.data.maxHp <= 0) {
      wx.showToast({ title: '体力上限不能小于0', icon: 'none' });
      return;
    }
    const maxHp = this.data.maxHp - 1;
    const hp = this.data.hp > maxHp ? maxHp : this.data.hp;
    this.setData({ hp, maxHp });
    this.saveHealthData(hp, maxHp);
  },

  addRole3MaxHpByEdibleCard() {
    if (this.data.type !== 'role3' || this.data.maxHp >= this.data.healthLimit) {
      return;
    }
    const maxHp = this.data.maxHp + 1;
    this.setData({ maxHp });
    this.saveHealthData(this.data.hp, maxHp);
  },

  onRoleRefreshTap() {
    const roleNameMap = {
      role1: '黄典奎',
      role2: '王浩',
      role3: '程一帆',
      role4: '文晓帅',
      role5: '王知翰',
      role6: '黄奕龙',
      role8: '胶尅',
      role12: '阿卜来提'
    };
    const roleName = roleNameMap[this.data.type];
    if (!roleName) return;

    wx.showModal({
      title: `确认刷新${roleName}？`,
      content: '刷新后会重置本页局内记录。',
      confirmText: '确认刷新',
      cancelText: '取消',
      success: (res) => {
        if (!res.confirm) return;
        const resetMap = {
          role1: this.resetRole1Page,
          role2: this.resetRole2Page,
          role3: this.resetRole3Page,
          role4: this.resetRole4Page,
          role5: this.resetRole5Page,
          role6: this.resetRole6Page,
          role8: this.resetRole8Page,
          role12: this.resetRole12Page
        };
        const resetHandler = resetMap[this.data.type];
        if (resetHandler) {
          resetHandler.call(this);
        }
      }
    });
  },

  resetRole1Page() {
    const data = {
      actionCount: 1,
      otherRoles: 1,
      givenCards: 1,
      drawCards: 1,
      targetCount: 1
    };
    const attributes = this.data.attributes.map(attr => ({
      ...attr,
      value: data[attr.key]
    }));
    const equipSlots = this.getDefaultRole1EquipSlots();

    this.setData({ attributes, equipSlots, max3Count: 0, diceActive: false });
    wx.setStorageSync('role1Data', data);
    wx.setStorageSync('role1EquipSlots', equipSlots);
    wx.showToast({ title: '已刷新', icon: 'success' });
  },

  resetRole2Page() {
    const data = {
      drawCount: 1,
      discardCount: 1
    };
    const attributes = this.data.attributes.map(attr => ({
      ...attr,
      value: data[attr.key]
    }));

    this.setData({
      attributes,
      max3Count: 0,
      diceActive: false,
      diceRolling: false,
      diceResult: 0,
      diceSkill: null,
      showDiceResult: false
    });
    wx.setStorageSync('role2Data', data);
    wx.showToast({ title: '已刷新', icon: 'success' });
  },

  resetRole3Page() {
    const edibleCards = this.data.edibleCards.map(card => ({ ...card, active: false }));
    const customEdibleCards = this.data.customEdibleCards.map(card => ({ ...card, active: false }));
    const hp = 5;
    const maxHp = 5;

    this.setData({ edibleCards, customEdibleCards, hp, maxHp });
    wx.setStorageSync('role3EdibleCards', edibleCards);
    wx.setStorageSync('role3CustomEdibleCards', customEdibleCards);
    wx.setStorageSync('role3Health', { hp, maxHp });
    wx.showToast({ title: '已刷新', icon: 'success' });
  },

  resetRole4Page() {
    const basicCards = this.data.basicCards.map(card => ({ ...card, recorded: false }));
    const treasureCards = this.data.treasureCards.map(card => ({ ...card, recorded: false }));
    const equipCards = this.data.equipCards.map(card => ({ ...card, recorded: false }));
    const customBasicCards = this.data.customBasicCards.map(card => ({ ...card, recorded: false }));
    const customTreasureCards = this.data.customTreasureCards.map(card => ({ ...card, recorded: false }));
    const customEquipCards = this.data.customEquipCards.map(card => ({ ...card, recorded: false }));
    const recordedCards = [];

    this.setData({
      basicCards,
      treasureCards,
      equipCards,
      customBasicCards,
      customTreasureCards,
      customEquipCards,
      recordedCards,
      showAddCardDialog: false,
      newCardName: '',
      addCardType: ''
    });
    wx.setStorageSync('role4BasicCards', basicCards);
    wx.setStorageSync('role4TreasureCards', treasureCards);
    wx.setStorageSync('role4EquipCards', equipCards);
    wx.setStorageSync('role4CustomBasicCards', customBasicCards);
    wx.setStorageSync('role4CustomTreasureCards', customTreasureCards);
    wx.setStorageSync('role4CustomEquipCards', customEquipCards);
    wx.setStorageSync('role4RecordedCards', recordedCards);
    wx.showToast({ title: '已刷新', icon: 'success' });
  },

  resetRole5Page() {
    const chargePoints = 0;

    this.setData({ chargePoints });
    wx.setStorageSync('role5ChargePoints', chargePoints);
    wx.showToast({ title: '已刷新', icon: 'success' });
  },

  resetRole6Page() {
    const forgeCount = 0;
    const hp = 3;
    const maxHp = 4;
    const role6DamageCountdown = 3;

    this.setData({ forgeCount, hp, maxHp, role6DamageCountdown });
    wx.setStorageSync('role6ForgeCount', forgeCount);
    wx.setStorageSync('role6Health', { hp, maxHp });
    wx.setStorageSync('role6DamageCountdown', role6DamageCountdown);
    wx.showToast({ title: '已刷新', icon: 'success' });
  },

  resetRole8Page() {
    const kingCard = '';
    const smallKingCard = '';
    const selectingFor = '';

    this.setData({
      kingCard,
      smallKingCard,
      selectingFor,
      showAddR8CardDialog: false,
      newR8CardName: '',
      addR8CardType: ''
    });
    wx.removeStorageSync('role8KingCard');
    wx.removeStorageSync('role8SmallKingCard');
    wx.showToast({ title: '已刷新', icon: 'success' });
  },

  resetRole12Page() {
    const role12SeatSelections = this.getDefaultRole12SeatSelections();
    const role12CardTypeSelections = this.getDefaultRole12CardTypeSelections();

    this.setData({
      role12SeatSelections,
      role12CardTypeSelections
    });
    this.saveRole12Selections(role12SeatSelections, role12CardTypeSelections);
    wx.showToast({ title: '已刷新', icon: 'success' });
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
      icon: '🍩',
      storageKey: 'role3Data',
      edibleCards: savedEdible,
      customEdibleCards: customCards
    });
    this.initHealthData('role3Health', 5, 5);
  },

  // 切换计划内可食用牌状态
  toggleEdibleCard(e) {
    const { index } = e.currentTarget.dataset;
    const edibleCards = this.data.edibleCards;
    const wasActive = edibleCards[index].active;
    edibleCards[index].active = !edibleCards[index].active;
    this.setData({ edibleCards });
    wx.setStorageSync('role3EdibleCards', edibleCards);

    if (!wasActive && edibleCards[index].active) {
      this.addRole3MaxHpByEdibleCard();
    }
  },

  // 切换自定义可食用牌状态
  toggleCustomEdibleCard(e) {
    const { index } = e.currentTarget.dataset;
    const customEdibleCards = this.data.customEdibleCards;
    const wasActive = customEdibleCards[index].active;
    customEdibleCards[index].active = !customEdibleCards[index].active;
    this.setData({ customEdibleCards });
    wx.setStorageSync('role3CustomEdibleCards', customEdibleCards);

    if (!wasActive && customEdibleCards[index].active) {
      this.addRole3MaxHpByEdibleCard();
    }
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
    this.addRole3MaxHpByEdibleCard();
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
      icon: '🥟',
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
      color: '#0a2463',
      bgGradient: 'linear-gradient(135deg, #0d1b3e 0%, #060f20 100%)',
      icon: '🎹',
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
  },

  // ========== 角色6：黄奕龙 - 摔打（锻标记） ==========
  initRole6Data() {
    let forgeCount = wx.getStorageSync('role6ForgeCount');
    if (forgeCount === null || forgeCount === undefined || typeof forgeCount !== 'number' || forgeCount < 0) {
      forgeCount = 0;
      wx.setStorageSync('role6ForgeCount', forgeCount);
    }
    let role6DamageCountdown = wx.getStorageSync('role6DamageCountdown');
    if (role6DamageCountdown === null || role6DamageCountdown === undefined || typeof role6DamageCountdown !== 'number' || role6DamageCountdown < 1) {
      role6DamageCountdown = 3;
      wx.setStorageSync('role6DamageCountdown', role6DamageCountdown);
    }
    this.setData({
      title: '耐摔疤龙',
      skillName: '摔打',
      color: '#e74c3c',
      bgGradient: 'linear-gradient(135deg, #3a1a1a 0%, #1a2e1a 100%)',
      icon: '💪',
      storageKey: 'role6Data',
      forgeCount: forgeCount,
      role6DamageCountdown: role6DamageCountdown
    });
    this.initHealthData('role6Health', 3, 4);
  },

  // 增加锻标记
  increaseForge() {
    const forgeCount = this.data.forgeCount + 1;
    this.setData({ forgeCount });
    wx.setStorageSync('role6ForgeCount', forgeCount);
  },

  // 减少锻标记
  decreaseForge() {
    if (this.data.forgeCount > 0) {
      const forgeCount = this.data.forgeCount - 1;
      this.setData({ forgeCount });
      wx.setStorageSync('role6ForgeCount', forgeCount);
    } else {
      wx.showToast({ title: '已达最小值', icon: 'none' });
    }
  },

  // 增加黄奕龙受伤倒数计数
  increaseRole6DamageCountdown() {
    if (this.data.role6DamageCountdown >= 3) {
      wx.showToast({ title: '已达最大值', icon: 'none' });
      return;
    }
    const role6DamageCountdown = this.data.role6DamageCountdown + 1;
    this.setData({ role6DamageCountdown });
    wx.setStorageSync('role6DamageCountdown', role6DamageCountdown);
  },

  // 减少黄奕龙受伤倒数计数
  decreaseRole6DamageCountdown() {
    if (this.data.role6DamageCountdown > 1) {
      const role6DamageCountdown = this.data.role6DamageCountdown - 1;
      this.setData({ role6DamageCountdown });
      wx.setStorageSync('role6DamageCountdown', role6DamageCountdown);
      return;
    }

    this.triggerRole6MaxHpGain();
  },

  triggerRole6MaxHpGain() {
    const role6DamageCountdown = 3;
    let maxHp = this.data.maxHp;

    if (maxHp < this.data.healthLimit) {
      maxHp += 1;
      this.setData({ maxHp, role6DamageCountdown });
      this.saveHealthData(this.data.hp, maxHp);
      wx.showToast({
        title: '体力上限+1',
        icon: 'none',
        duration: 1600
      });
    } else {
      this.setData({ role6DamageCountdown });
      wx.showToast({
        title: '已达设置上限',
        icon: 'none'
      });
    }

    wx.setStorageSync('role6DamageCountdown', role6DamageCountdown);
  },

  // ========== 角色7：西西弗胶 - 胶石 ==========
  initRole7Data() {
    const defaultItems = [
      { id: 1, content: '失去1点体力', isRed: true },
      { id: 2, content: '摸一张牌', isRed: false },
      { id: 3, content: '使用一张拼点牌', isRed: false },
      { id: 4, content: '本回合调换两个主要阶段', isRed: false }
    ];

    let savedItems = wx.getStorageSync('role7MergeItems');
    if (!savedItems) {
      savedItems = defaultItems;
      wx.setStorageSync('role7MergeItems', savedItems);
    }
    // 恢复isRed状态
    savedItems.forEach(item => {
      if (item.isFirst) item.isRed = true;
    });

    this.setData({
      title: '胶始胶终',
      skillName: '胶石',
      color: '#f39c12',
      bgGradient: 'linear-gradient(135deg, #3a2e1a 0%, #1f1a0d 100%)',
      icon: '🪨',
      storageKey: 'role7Data',
      mergeItems: savedItems,
      mergeConfirmEnabled: false,
      refreshConfirming: false
    });
  },

  // 选中胶石项
  selectMergeItem(e) {
    const { index } = e.currentTarget.dataset;
    const mergeItems = this.data.mergeItems;
    if (mergeItems.length <= 1) return;

    const selectedItem = mergeItems[index];
    const isFirstItem = mergeItems[0].isRed || mergeItems[0].isFirst;

    if (isFirstItem && mergeItems[0] === selectedItem) {
      // 点击首项 -> 切换选中状态
      selectedItem.selected = !selectedItem.selected;
      if (!selectedItem.selected) {
        // 取消首项时，同时取消其他选中
        mergeItems.forEach(item => {
          if (item !== selectedItem) item.selected = false;
        });
      }
    } else {
      // 非首项 -> 必须首项已选中才能选
      const firstSelected = mergeItems[0].selected;
      if (firstSelected) {
        // 切换此项选中
        selectedItem.selected = !selectedItem.selected;
        // 只允许选一个非首项
        if (selectedItem.selected) {
          mergeItems.forEach(item => {
            if (item !== selectedItem && item !== mergeItems[0]) item.selected = false;
          });
        }
      } else {
        wx.showToast({ title: '请先选择首项', icon: 'none' });
        return;
      }
    }

    // 检查确认按钮是否可用：首项+1个其他项被选中
    const selectedCount = mergeItems.filter(item => item.selected).length;
    const hasFirst = mergeItems[0].selected;
    const hasOther = selectedCount >= 2;
    const mergeConfirmEnabled = hasFirst && hasOther;

    this.setData({ mergeItems: [...mergeItems], mergeConfirmEnabled });
  },

  // 确认合并
  confirmMerge() {
    const mergeItems = this.data.mergeItems;
    if (!this.data.mergeConfirmEnabled) return;

    const firstItem = mergeItems[0];
    const otherItem = mergeItems.find(item => item.selected && item !== firstItem);
    if (!otherItem) return;

    // 合并：首项吸收被选项，移除被选项
    const newContent = firstItem.content + ' + ' + otherItem.content;
    firstItem.content = newContent;
    // 递增红色深度
    if (!firstItem.mergeDepth) firstItem.mergeDepth = 1;
    else firstItem.mergeDepth++;

    const newItems = mergeItems.filter(item => item !== otherItem);
    // 清除所有选中状态
    newItems.forEach(item => item.selected = false);
    // 重新标记首项为红色
    newItems[0].isRed = true;
    newItems[0].isFirst = true;

    this.setData({
      mergeItems: newItems,
      mergeConfirmEnabled: false,
      refreshConfirming: false
    });
    wx.setStorageSync('role7MergeItems', newItems);
  },

  // 请求刷新（第一次点击）
  requestRefresh() {
    if (this.data.mergeItems.length >= 4) return;
    this.setData({ refreshConfirming: true });
  },

  // 取消刷新
  cancelRefresh() {
    this.setData({ refreshConfirming: false });
  },

  // 确认刷新
  confirmRefresh() {
    const defaultItems = [
      { id: 1, content: '失去1点体力', isRed: true, isFirst: true },
      { id: 2, content: '摸一张牌', isRed: false },
      { id: 3, content: '使用一张拼点牌', isRed: false },
      { id: 4, content: '本回合调换两个主要阶段', isRed: false }
    ];
    this.setData({
      mergeItems: defaultItems,
      mergeConfirmEnabled: false,
      refreshConfirming: false
    });
    wx.setStorageSync('role7MergeItems', defaultItems);
  },

  // ========== 角色8：闫方正&文晓帅 - 皇战 ==========
  initRole8Data() {
    const basicCards = ['杀', '闪', '桃', '酒'];
    const treasureCards = ['无中生有', '顺手牵羊', '过河拆桥', '铁索连环', '火攻', '南蛮入侵', '决斗', '借刀杀人', '五谷丰登', '桃园结义', '万箭齐发', '无懈可击', '乐不思蜀', '兵粮寸断', '闪电'];
    const equipCards = ['诸葛连弩', '雌雄双股剑', '青釭剑', '青龙偃月刀', '丈八蛇矛', '方天画戟', '麒麟弓', '贯石斧', '古锭刀', '朱雀羽扇', '寒冰剑', '八卦阵', '藤甲', '白银狮子', '仁王盾', '的卢', '绝影', '爪黄飞电', '骅骝', '赤兔', '大宛', '紫骍', '木牛流马'];

    let savedBasic = wx.getStorageSync('role8BasicCards');
    if (!savedBasic) {
      savedBasic = basicCards.map(card => ({ name: card }));
      wx.setStorageSync('role8BasicCards', savedBasic);
    }
    let savedTreasure = wx.getStorageSync('role8TreasureCards');
    if (!savedTreasure) {
      savedTreasure = treasureCards.map(card => ({ name: card }));
      wx.setStorageSync('role8TreasureCards', savedTreasure);
    }
    let savedEquip = wx.getStorageSync('role8EquipCards');
    if (!savedEquip) {
      savedEquip = equipCards.map(card => ({ name: card }));
      wx.setStorageSync('role8EquipCards', savedEquip);
    }

    let savedKingCard = wx.getStorageSync('role8KingCard') || '';
    let savedSmallKingCard = wx.getStorageSync('role8SmallKingCard') || '';

    let customBasic = wx.getStorageSync('role8CustomBasicCards') || [];
    let customTreasure = wx.getStorageSync('role8CustomTreasureCards') || [];
    let customEquip = wx.getStorageSync('role8CustomEquipCards') || [];

    this.setData({
      title: '胶尅',
      skillName: '皇战',
      color: '#95a5a6',
      bgGradient: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
      icon: '🃏',
      storageKey: 'role8Data',
      kingCard: savedKingCard,
      smallKingCard: savedSmallKingCard,
      selectingFor: '',
      r8BasicCards: savedBasic,
      r8TreasureCards: savedTreasure,
      r8EquipCards: savedEquip,
      r8CustomBasicCards: customBasic,
      r8CustomTreasureCards: customTreasure,
      r8CustomEquipCards: customEquip
    });
  },

  // 开始选择大王牌名
  startSelectKing() {
    this.setData({ selectingFor: 'king' });
  },

  // 开始选择小王牌名
  startSelectSmallKing() {
    this.setData({ selectingFor: 'smallKing' });
  },

  // 取消选择
  cancelSelectR8() {
    this.setData({ selectingFor: '' });
  },

  // 选择牌名（从牌库中选）
  selectR8Card(e) {
    const { name } = e.currentTarget.dataset;
    const selectingFor = this.data.selectingFor;
    if (!selectingFor) return;

    if (selectingFor === 'king') {
      this.setData({ kingCard: name, selectingFor: '' });
      wx.setStorageSync('role8KingCard', name);
    } else if (selectingFor === 'smallKing') {
      this.setData({ smallKingCard: name, selectingFor: '' });
      wx.setStorageSync('role8SmallKingCard', name);
    }
  },

  // 移除大王牌名
  removeKingCard() {
    this.setData({ kingCard: '' });
    wx.removeStorageSync('role8KingCard');
  },

  // 移除小王牌名
  removeSmallKingCard() {
    this.setData({ smallKingCard: '' });
    wx.removeStorageSync('role8SmallKingCard');
  },

  // 显示添加自定义牌对话框
  showAddR8CardDialog(e) {
    const { type } = e.currentTarget.dataset;
    this.setData({
      showAddR8CardDialog: true,
      newR8CardName: '',
      addR8CardType: type
    });
  },

  hideAddR8CardDialog() {
    this.setData({
      showAddR8CardDialog: false,
      newR8CardName: '',
      addR8CardType: ''
    });
  },

  inputR8CardName(e) {
    this.setData({ newR8CardName: e.detail.value });
  },

  confirmAddR8Card() {
    const name = this.data.newR8CardName.trim();
    if (!name) {
      wx.showToast({ title: '请输入牌名', icon: 'none' });
      return;
    }
    const type = this.data.addR8CardType;
    const selectingFor = this.data.selectingFor;

    if (type === 'basic') {
      let cards = this.data.r8CustomBasicCards;
      if (cards.some(c => c.name === name)) {
        wx.showToast({ title: '牌名已存在', icon: 'none' });
        return;
      }
      cards.push({ name });
      this.setData({ r8CustomBasicCards: cards });
      wx.setStorageSync('role8CustomBasicCards', cards);
    } else if (type === 'treasure') {
      let cards = this.data.r8CustomTreasureCards;
      if (cards.some(c => c.name === name)) {
        wx.showToast({ title: '牌名已存在', icon: 'none' });
        return;
      }
      cards.push({ name });
      this.setData({ r8CustomTreasureCards: cards });
      wx.setStorageSync('role8CustomTreasureCards', cards);
    } else if (type === 'equip') {
      let cards = this.data.r8CustomEquipCards;
      if (cards.some(c => c.name === name)) {
        wx.showToast({ title: '牌名已存在', icon: 'none' });
        return;
      }
      cards.push({ name });
      this.setData({ r8CustomEquipCards: cards });
      wx.setStorageSync('role8CustomEquipCards', cards);
    }

    // 如果正在选择中，自动选中新牌名
    if (selectingFor === 'king') {
      this.setData({ kingCard: name, selectingFor: '' });
      wx.setStorageSync('role8KingCard', name);
    } else if (selectingFor === 'smallKing') {
      this.setData({ smallKingCard: name, selectingFor: '' });
      wx.setStorageSync('role8SmallKingCard', name);
    }

    this.setData({
      showAddR8CardDialog: false,
      newR8CardName: ''
    });
  },

  // 删除自定义牌
  deleteR8CustomCard(e) {
    const { index, type } = e.currentTarget.dataset;
    if (type === 'basic') {
      let cards = this.data.r8CustomBasicCards;
      cards.splice(index, 1);
      this.setData({ r8CustomBasicCards: cards });
      wx.setStorageSync('role8CustomBasicCards', cards);
    } else if (type === 'treasure') {
      let cards = this.data.r8CustomTreasureCards;
      cards.splice(index, 1);
      this.setData({ r8CustomTreasureCards: cards });
      wx.setStorageSync('role8CustomTreasureCards', cards);
    } else if (type === 'equip') {
      let cards = this.data.r8CustomEquipCards;
      cards.splice(index, 1);
      this.setData({ r8CustomEquipCards: cards });
      wx.setStorageSync('role8CustomEquipCards', cards);
    }
  },

  // ========== 角色9：邹印 - 和来&矫势 ==========
  initRole9Data() {
    let savedGrid = wx.getStorageSync('role9GridHighlights');
    if (!savedGrid) {
      savedGrid = [false, false, false, false, false, false, false, false, false];
      wx.setStorageSync('role9GridHighlights', savedGrid);
    }

    let savedCharge = wx.getStorageSync('role9ChargePoints');
    if (savedCharge === null || savedCharge === undefined || typeof savedCharge !== 'number' || savedCharge < 1 || savedCharge > 3) {
      savedCharge = 1;
      wx.setStorageSync('role9ChargePoints', savedCharge);
    }

    this.setData({
      title: '巾帼胶杰',
      skillName: '和来&矫势',
      color: '#dc143c',
      bgGradient: 'linear-gradient(135deg, #3a1a22 0%, #1f0d12 100%)',
      icon: '🌸',
      storageKey: 'role9Data',
      gridHighlights: savedGrid,
      r9ChargePoints: savedCharge
    });
  },

  // 切换九宫格高亮
  toggleGridCell(e) {
    const { index } = e.currentTarget.dataset;
    const gridHighlights = this.data.gridHighlights;
    gridHighlights[index] = !gridHighlights[index];
    this.setData({ gridHighlights });
    wx.setStorageSync('role9GridHighlights', gridHighlights);
  },

  // 重置九宫格
  resetGrid() {
    const gridHighlights = [false, false, false, false, false, false, false, false, false];
    this.setData({ gridHighlights });
    wx.setStorageSync('role9GridHighlights', gridHighlights);
  },

  // 增加角色9蓄力点
  increaseR9Charge() {
    if (this.data.r9ChargePoints < 3) {
      const val = this.data.r9ChargePoints + 1;
      this.setData({ r9ChargePoints: val });
      wx.setStorageSync('role9ChargePoints', val);
    } else {
      wx.showToast({ title: '已达最大值', icon: 'none' });
    }
  },

  // 减少角色9蓄力点
  decreaseR9Charge() {
    if (this.data.r9ChargePoints > 1) {
      const val = this.data.r9ChargePoints - 1;
      this.setData({ r9ChargePoints: val });
      wx.setStorageSync('role9ChargePoints', val);
    } else {
      wx.showToast({ title: '已达最小值', icon: 'none' });
    }
  },

  // ========== 角色10：贾士杰 - 胶始&乱胶 ==========
  initRole10Data() {
    // 普通锦囊牌
    const normalTreasureCardsList = ['无中生有', '顺手牵羊', '过河拆桥', '铁索连环', '火攻', '南蛮入侵', '决斗', '借刀杀人', '五谷丰登', '桃园结义', '万箭齐发', '无懈可击'];
    // 基本牌
    const basicCardsList = ['杀', '闪', '桃', '酒'];
    // 延时锦囊牌
    const delayedTreasureCardsList = ['乐不思蜀', '兵粮寸断', '闪电'];

    // 加载保存的状态
    let savedCard1 = wx.getStorageSync('role10MainCard1');
    let savedCard2 = wx.getStorageSync('role10MainCard2');
    let savedCard3 = wx.getStorageSync('role10MainCard3');

    let savedNormalTreasure = wx.getStorageSync('role10NormalTreasureCards');
    if (!savedNormalTreasure) {
      savedNormalTreasure = normalTreasureCardsList.map(card => ({ name: card, selected: false }));
      wx.setStorageSync('role10NormalTreasureCards', savedNormalTreasure);
    }

    let savedBasic = wx.getStorageSync('role10BasicCards');
    if (!savedBasic) {
      savedBasic = basicCardsList.map(card => ({ name: card, selected: false }));
      wx.setStorageSync('role10BasicCards', savedBasic);
    }

    let savedDelayedTreasure = wx.getStorageSync('role10DelayedTreasureCards');
    if (!savedDelayedTreasure) {
      savedDelayedTreasure = delayedTreasureCardsList.map(card => ({ name: card, selected: false }));
      wx.setStorageSync('role10DelayedTreasureCards', savedDelayedTreasure);
    }

    let customNormal = wx.getStorageSync('role10CustomNormalTreasureCards') || [];
    let customBasic = wx.getStorageSync('role10CustomBasicCards') || [];
    let customDelayed = wx.getStorageSync('role10CustomDelayedTreasureCards') || [];

    this.setData({
      title: '胶吴太祖',
      skillName: '胶始&乱胶',
      color: '#008000',
      bgGradient: 'linear-gradient(135deg, #0a2a0a 0%, #001a00 100%)',
      icon: '🌩️',
      storageKey: 'role10Data',
      mainCard1: savedCard1 || '铁索连环',
      mainCard2: savedCard2 || '杀',
      mainCard3: savedCard3 || '闪电',
      selectingCard: '',
      normalTreasureCards: savedNormalTreasure,
      basicCards: savedBasic,
      delayedTreasureCards: savedDelayedTreasure,
      customNormalTreasureCards: customNormal,
      customBasicCardsR10: customBasic,
      customDelayedTreasureCards: customDelayed
    });
  },

  // 点击主要交互句中的可替换牌名
  onMainCardClick(e) {
    const { cardtype } = e.currentTarget.dataset;
    const selectingCard = this.data.selectingCard;

    // 如果点击的是当前已选中的，则取消选择
    if (selectingCard === cardtype) {
      this.setData({ selectingCard: '' });
      this.resetCardSelection();
    } else {
      // 先清除之前的选中状态
      this.resetCardSelection();
      // 设置新的选中类型
      this.setData({ selectingCard: cardtype });

      // 根据点击的牌类型，高亮对应的牌列表
      if (cardtype === 'card1') {
        // 铁索连环 -> 普通锦囊牌
        this.highlightCards('normalTreasure');
      } else if (cardtype === 'card2') {
        // 杀 -> 基本牌
        this.highlightCards('basic');
      } else if (cardtype === 'card3') {
        // 闪电 -> 延时锦囊牌
        this.highlightCards('delayedTreasure');
      }
    }
  },

  // 重置所有牌的选中状态
  resetCardSelection() {
    const normalTreasureCards = this.data.normalTreasureCards.map(card => ({ ...card, selected: false }));
    const basicCards = this.data.basicCards.map(card => ({ ...card, selected: false }));
    const delayedTreasureCards = this.data.delayedTreasureCards.map(card => ({ ...card, selected: false }));
    const customNormalTreasureCards = this.data.customNormalTreasureCards.map(card => ({ ...card, selected: false }));
    const customBasicCardsR10 = this.data.customBasicCardsR10.map(card => ({ ...card, selected: false }));
    const customDelayedTreasureCards = this.data.customDelayedTreasureCards.map(card => ({ ...card, selected: false }));

    this.setData({
      normalTreasureCards,
      basicCards,
      delayedTreasureCards,
      customNormalTreasureCards,
      customBasicCardsR10,
      customDelayedTreasureCards
    });
  },

  // 高亮指定类型的牌
  highlightCards(type) {
    if (type === 'normalTreasure') {
      const normalTreasureCards = this.data.normalTreasureCards.map(card => ({ ...card, highlight: true }));
      this.setData({ normalTreasureCards });
    } else if (type === 'basic') {
      const basicCards = this.data.basicCards.map(card => ({ ...card, highlight: true }));
      this.setData({ basicCards });
    } else if (type === 'delayedTreasure') {
      const delayedTreasureCards = this.data.delayedTreasureCards.map(card => ({ ...card, highlight: true }));
      this.setData({ delayedTreasureCards });
    }
  },

  // 选择普通锦囊牌
  selectNormalTreasureCard(e) {
    const { index } = e.currentTarget.dataset;
    const selectingCard = this.data.selectingCard;

    if (selectingCard !== 'card1') return; // 只有点击铁索连环时才允许

    const normalTreasureCards = this.data.normalTreasureCards;
    const selectedName = normalTreasureCards[index].name;

    // 更新主牌名
    this.setData({
      mainCard1: selectedName,
      selectingCard: '',
      normalTreasureCards: normalTreasureCards.map(card => ({ ...card, highlight: false }))
    });

    wx.setStorageSync('role10MainCard1', selectedName);
  },

  // 选择基本牌
  selectBasicCard(e) {
    const { index } = e.currentTarget.dataset;
    const selectingCard = this.data.selectingCard;

    if (selectingCard !== 'card2') return; // 只有点击杀时才允许

    const basicCards = this.data.basicCards;
    const selectedName = basicCards[index].name;

    this.setData({
      mainCard2: selectedName,
      selectingCard: '',
      basicCards: basicCards.map(card => ({ ...card, highlight: false }))
    });

    wx.setStorageSync('role10MainCard2', selectedName);
  },

  // 选择延时锦囊牌
  selectDelayedTreasureCard(e) {
    const { index } = e.currentTarget.dataset;
    const selectingCard = this.data.selectingCard;

    if (selectingCard !== 'card3') return; // 只有点击闪电时才允许

    const delayedTreasureCards = this.data.delayedTreasureCards;
    const selectedName = delayedTreasureCards[index].name;

    this.setData({
      mainCard3: selectedName,
      selectingCard: '',
      delayedTreasureCards: delayedTreasureCards.map(card => ({ ...card, highlight: false }))
    });

    wx.setStorageSync('role10MainCard3', selectedName);
  },

  // 选择自定义普通锦囊牌
  selectCustomNormalTreasureCard(e) {
    const { index } = e.currentTarget.dataset;
    const selectingCard = this.data.selectingCard;

    if (selectingCard !== 'card1') return;

    const customNormalTreasureCards = this.data.customNormalTreasureCards;
    const selectedName = customNormalTreasureCards[index].name;

    this.setData({
      mainCard1: selectedName,
      selectingCard: '',
      customNormalTreasureCards: customNormalTreasureCards.map(card => ({ ...card, highlight: false }))
    });

    wx.setStorageSync('role10MainCard1', selectedName);
  },

  // 选择自定义基本牌
  selectCustomBasicCardR10(e) {
    const { index } = e.currentTarget.dataset;
    const selectingCard = this.data.selectingCard;

    if (selectingCard !== 'card2') return;

    const customBasicCardsR10 = this.data.customBasicCardsR10;
    const selectedName = customBasicCardsR10[index].name;

    this.setData({
      mainCard2: selectedName,
      selectingCard: '',
      customBasicCardsR10: customBasicCardsR10.map(card => ({ ...card, highlight: false }))
    });

    wx.setStorageSync('role10MainCard2', selectedName);
  },

  // 选择自定义延时锦囊牌
  selectCustomDelayedTreasureCard(e) {
    const { index } = e.currentTarget.dataset;
    const selectingCard = this.data.selectingCard;

    if (selectingCard !== 'card3') return;

    const customDelayedTreasureCards = this.data.customDelayedTreasureCards;
    const selectedName = customDelayedTreasureCards[index].name;

    this.setData({
      mainCard3: selectedName,
      selectingCard: '',
      customDelayedTreasureCards: customDelayedTreasureCards.map(card => ({ ...card, highlight: false }))
    });

    wx.setStorageSync('role10MainCard3', selectedName);
  },

  // 删除自定义牌
  deleteCustomR10Card(e) {
    const { index, type } = e.currentTarget.dataset;

    if (type === 'normalTreasure') {
      let customNormalTreasureCards = this.data.customNormalTreasureCards;
      customNormalTreasureCards.splice(index, 1);
      this.setData({ customNormalTreasureCards });
      wx.setStorageSync('role10CustomNormalTreasureCards', customNormalTreasureCards);
    } else if (type === 'basic') {
      let customBasicCardsR10 = this.data.customBasicCardsR10;
      customBasicCardsR10.splice(index, 1);
      this.setData({ customBasicCardsR10 });
      wx.setStorageSync('role10CustomBasicCards', customBasicCardsR10);
    } else if (type === 'delayedTreasure') {
      let customDelayedTreasureCards = this.data.customDelayedTreasureCards;
      customDelayedTreasureCards.splice(index, 1);
      this.setData({ customDelayedTreasureCards });
      wx.setStorageSync('role10CustomDelayedTreasureCards', customDelayedTreasureCards);
    }
  },

  // 显示添加自定义牌对话框
  showAddR10CardDialog(e) {
    const { type } = e.currentTarget.dataset;
    this.setData({
      showAddR10CardDialog: true,
      newR10CardName: '',
      addR10CardType: type
    });
  },

  // 隐藏添加自定义牌对话框
  hideAddR10CardDialog() {
    this.setData({
      showAddR10CardDialog: false,
      newR10CardName: '',
      addR10CardType: ''
    });
  },

  // 输入自定义牌名
  inputR10CardName(e) {
    this.setData({ newR10CardName: e.detail.value });
  },

  // 确认添加自定义牌
  confirmAddR10Card() {
    const { newR10CardName, addR10CardType } = this.data;
    if (!newR10CardName || newR10CardName.trim() === '') {
      wx.showToast({ title: '请输入牌名', icon: 'none' });
      return;
    }

    const newCard = { name: newR10CardName.trim(), selected: false, highlight: false };

    if (addR10CardType === 'normalTreasure') {
      const customNormalTreasureCards = [...this.data.customNormalTreasureCards, newCard];
      this.setData({ customNormalTreasureCards });
      wx.setStorageSync('role10CustomNormalTreasureCards', customNormalTreasureCards);
    } else if (addR10CardType === 'basic') {
      const customBasicCardsR10 = [...this.data.customBasicCardsR10, newCard];
      this.setData({ customBasicCardsR10 });
      wx.setStorageSync('role10CustomBasicCards', customBasicCardsR10);
    } else if (addR10CardType === 'delayedTreasure') {
      const customDelayedTreasureCards = [...this.data.customDelayedTreasureCards, newCard];
      this.setData({ customDelayedTreasureCards });
      wx.setStorageSync('role10CustomDelayedTreasureCards', customDelayedTreasureCards);
    }

    this.hideAddR10CardDialog();
    wx.showToast({ title: '添加成功', icon: 'success' });
  },

  // 重置为主要交互句的默认状态
  resetMainCards() {
    this.setData({
      mainCard1: '铁索连环',
      mainCard2: '杀',
      mainCard3: '闪电',
      selectingCard: ''
    });
    this.resetCardSelection();

    wx.setStorageSync('role10MainCard1', '铁索连环');
    wx.setStorageSync('role10MainCard2', '杀');
    wx.setStorageSync('role10MainCard3', '闪电');

    wx.showToast({ title: '已重置', icon: 'success' });
  },

  // ========== 角色11：诡变诗杰-王浩 - 胶诗 ==========
  initRole11Data() {
    const pointValues = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const r11Points = pointValues.map(v => ({ value: v, active: false }));

    this.setData({
      title: '诡变诗杰',
      skillName: '胶诗',
      color: '#8b5cf6',
      bgGradient: 'linear-gradient(135deg, #2a1a3a 0%, #1a0d2e 100%)',
      icon: '🎭',
      storageKey: 'role11Data',
      r11Points,
      r11ActiveSkills: []
    });
  },

  // 技能库
  getR11SkillMap() {
    return {
      'A': {
        name: '涯角',
        desc: '当你于回合外使用或打出手牌时，你可以展示牌堆顶的一张牌并交给一名角色。若此牌与你使用或打出的牌类别不同，你弃置一张牌。'
      },
      '2': {
        name: '缓颊',
        desc: '出牌阶段结束时，你可以与一名角色拼点，赢的角色可以使用其中一张拼点牌。若其未以此法造成伤害，则你获得另一张拼点牌，否则你失去一个技能。'
      },
      '3': {
        name: '骄豪',
        desc: '出牌阶段限一次，你可以与一名装备区里的牌数不大于你的角色拼点，然后你可以令拼点赢的角色获得拼点的牌或令其使用一张【杀】。'
      },
      '4': {
        name: '严教',
        desc: '出牌阶段限一次，你可以选择一名其他角色。从牌堆顶亮出四张牌，该角色将这些牌分成点数之和相等的两组，你与其各获得其中一组，然后将剩余未分组的牌置入弃牌堆。若未分组的牌数大于1，你本回合手牌上限-1。'
      },
      '5': {
        name: '矫诏',
        desc: '出牌阶段限一次，你可以展示一张手牌，然后令一名距离最近的其他角色声明一种基本牌的牌名，本回合你可以将此牌当声明的牌使用（不能指定自己为目标）。'
      },
      '6': {
        name: '椒遇',
        desc: '锁定技，回合结束时，你进行X次判定（X为你装备区内牌数），然后声明一种颜色并获得此颜色的判定牌，执行一个仅能使用此颜色牌的出牌阶段。'
      },
      '7': {
        name: '狡威',
        desc: '锁定技，你的黑色牌不计入手牌上限；若你的手牌数大于体力值，你对体力值不大于你的角色使用黑色牌无距离限制且其不能响应。'
      },
      '8': {
        name: '骄恣',
        desc: '锁定技，当你造成或受到伤害时，若你的手牌数是全场唯一最多，此伤害+1。'
      },
      '9': {
        name: '骄妄',
        desc: '锁定技，每轮结束时，若本轮没有角色死亡，你失去1点体力，对所有其他角色各造成1点火焰伤害，然后这些角色可以交给你一张牌并回复1点体力。'
      },
      '10': {
        name: '骄矜',
        desc: '当你受到男性角色造成的伤害时，你可以弃置一张装备牌，令此伤害-1。'
      },
      'J': {
        name: '护驾',
        desc: '主公技，当你需要使用或打出【闪】时，你可以令其他魏势力角色选择是否替你使用或打出【闪】（视为由你使用或打出）。'
      },
      'Q': {
        name: '迎驾',
        desc: '限定技，一名角色的回合结束时，若你于本回合内使用过至少两张同名锦囊牌，你可以弃置一张手牌，然后令一名角色获得一个额外的回合。此额外回合开始时，其摸两张牌。'
      },
      'K': {
        name: '缮甲',
        desc: '出牌阶段开始时，你可以摸三张牌，然后弃置三张牌（本局游戏你每失去过一张装备牌，便少弃置一张），若你未以此法弃置基本牌或锦囊牌，可视为使用一张无距离限制且不计入次数限制的【杀】。'
      }
    };
  },

  // 切换点数
  toggleR11Point(e) {
    const { index } = e.currentTarget.dataset;
    const r11Points = this.data.r11Points;
    r11Points[index].active = !r11Points[index].active;
    this.updateR11Skills(r11Points);
  },

  // 更新已激活的技能列表
  updateR11Skills(r11Points) {
    const skillMap = this.getR11SkillMap();
    const activeSkills = r11Points
      .filter(p => p.active)
      .map(p => {
        const skill = skillMap[p.value];
        return skill ? { point: p.value, name: skill.name, desc: skill.desc } : null;
      })
      .filter(Boolean);
    this.setData({ r11Points, r11ActiveSkills: activeSkills });
  },

  // 刷新重置
  resetR11() {
    const pointValues = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const r11Points = pointValues.map(v => ({ value: v, active: false }));
    this.setData({ r11Points, r11ActiveSkills: [] });
    wx.showToast({ title: '已重置', icon: 'success' });
  },

  getDefaultRole12SeatSelections() {
    return [false, false, false, false, false, false, false, false, false];
  },

  getDefaultRole12CardTypeSelections() {
    return [false, false, false];
  },

  saveRole12Selections(role12SeatSelections, role12CardTypeSelections) {
    wx.setStorageSync('role12Selections', {
      role12SeatSelections,
      role12CardTypeSelections
    });
  },

  initRole12Data() {
    const savedSelections = wx.getStorageSync('role12Selections') || {};
    const role12SeatSelections = Array.isArray(savedSelections.role12SeatSelections) &&
      savedSelections.role12SeatSelections.length === 9
      ? savedSelections.role12SeatSelections.map(item => !!item)
      : this.getDefaultRole12SeatSelections();
    const role12CardTypeSelections = Array.isArray(savedSelections.role12CardTypeSelections) &&
      savedSelections.role12CardTypeSelections.length === 3
      ? savedSelections.role12CardTypeSelections.map(item => !!item)
      : this.getDefaultRole12CardTypeSelections();

    this.setData({
      title: '勤政誓杰',
      skillName: '寡言',
      color: '#8AB377',
      bgGradient: 'linear-gradient(135deg, #233126 0%, #221f19 56%, #393224 100%)',
      icon: '🕌',
      storageKey: 'role12Selections',
      role12SeatSelections,
      role12CardTypeSelections
    });
  },

  toggleRole12Seat(e) {
    const { index } = e.currentTarget.dataset;
    const role12SeatSelections = [...this.data.role12SeatSelections];
    role12SeatSelections[index] = !role12SeatSelections[index];
    this.setData({ role12SeatSelections });
    this.saveRole12Selections(role12SeatSelections, this.data.role12CardTypeSelections);
  },

  toggleRole12CardType(e) {
    const { index } = e.currentTarget.dataset;
    const role12CardTypeSelections = [...this.data.role12CardTypeSelections];
    role12CardTypeSelections[index] = !role12CardTypeSelections[index];
    this.setData({ role12CardTypeSelections });
    this.saveRole12Selections(this.data.role12SeatSelections, role12CardTypeSelections);
  }
});
