// pages/index/index.js
Page({
  data: {
    heroCollapsed: false,
    featuredCards: [],
    featuredScrollLeft: 0,
    cards: [
      {
        id: 'role1',
        title: '智川内堀',
        subtitle: '黄典奎',
        image: '',
        cloudAssetId: 'role1',
        color: '#00ff88',
        bgGradient: 'linear-gradient(135deg, #1a3a2e 0%, #0d1f17 100%)'
      },
      {
        id: 'role2',
        title: '胶杯圣主',
        subtitle: '王浩',
        image: '',
        cloudAssetId: 'role2',
        color: '#ff9500',
        bgGradient: 'linear-gradient(135deg, #3a2a1a 0%, #1f170d 100%)'
      },
      {
        id: 'role3',
        title: '焦糖晚餐',
        subtitle: '程一帆',
        image: '',
        cloudAssetId: 'role3',
        color: '#ff69b4',
        bgGradient: 'linear-gradient(135deg, #3a1a2e 0%, #2d1f17 100%)'
      },
      {
        id: 'role4',
        title: '饺嗣率谛',
        subtitle: '文晓帅',
        image: '',
        cloudAssetId: 'role4',
        color: '#00bfff',
        bgGradient: 'linear-gradient(135deg, #1a2a3a 0%, #0d1f2d 100%)'
      },
      {
        id: 'role5',
        title: '原音修士',
        subtitle: '王知翰',
        image: '',
        cloudAssetId: 'role5',
        color: '#0a2463',
        bgGradient: 'linear-gradient(135deg, #0d1b3e 0%, #060f20 100%)'
      },
      {
        id: 'role6',
        title: '耐摔疤龙',
        subtitle: '黄奕龙',
        image: '',
        cloudAssetId: 'role6',
        color: '#e74c3c',
        bgGradient: 'linear-gradient(135deg, #3a1a1a 0%, #1a2e1a 100%)'
      },
      {
        id: 'role7',
        title: '胶始胶终',
        subtitle: '西西弗胶',
        image: '',
        cloudAssetId: 'role7',
        color: '#f39c12',
        bgGradient: 'linear-gradient(135deg, #3a2e1a 0%, #1f1a0d 100%)'
      },
      {
        id: 'role8',
        title: '胶尅',
        subtitle: '闫方正&文晓帅',
        image: '',
        cloudAssetId: 'role8',
        color: '#95a5a6',
        bgGradient: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)'
      },
      {
        id: 'role9',
        title: '巾帼胶杰',
        subtitle: '邹印',
        image: '',
        cloudAssetId: 'role9',
        color: '#dc143c',
        bgGradient: 'linear-gradient(135deg, #3a1a22 0%, #1f0d12 100%)'
      },
      {
        id: 'role10',
        title: '胶吴太祖',
        subtitle: '贾士杰',
        image: '',
        cloudAssetId: 'role10',
        color: '#008000',
        bgGradient: 'linear-gradient(135deg, #0a2a0a 0%, #001a00 100%)'
      },
      {
        id: 'role11',
        title: '诡变诗杰',
        subtitle: '王浩',
        image: '',
        cloudAssetId: 'role11',
        color: '#8b5cf6',
        bgGradient: 'linear-gradient(135deg, #2a1a3a 0%, #1a0d2e 100%)'
      },
      {
        id: 'role12',
        title: '勤政誓杰',
        subtitle: '阿卜来提',
        image: '',
        cloudAssetId: 'role12',
        color: '#8ab377',
        bgGradient: 'linear-gradient(135deg, #233126 0%, #221f19 56%, #393224 100%)'
      }
    ]
  },

  onLoad() {
    let rpxRatio = 0.5;

    try {
      const systemInfo = wx.getSystemInfoSync();
      rpxRatio = systemInfo.windowWidth / 750;
      this._heroCollapseThreshold = Math.round(rpxRatio * 140);
      this._heroExpandThreshold = Math.round(rpxRatio * 80);
    } catch (error) {
      this._heroCollapseThreshold = 70;
      this._heroExpandThreshold = 40;
    }

    this._rpxRatio = rpxRatio;
    this.initFeaturedCarousel();
  },

  onPageScroll(e) {
    const collapseThreshold = this._heroCollapseThreshold || 70;
    const expandThreshold = this._heroExpandThreshold || 40;

    if (!this.data.heroCollapsed && e.scrollTop > collapseThreshold) {
      this.setData({ heroCollapsed: true });
      return;
    }

    if (this.data.heroCollapsed && e.scrollTop < expandThreshold) {
      this.setData({ heroCollapsed: false });
    }
  },

  initFeaturedCarousel() {
    const cards = this.data.cards;
    const featuredCards = [];

    for (let copyIndex = 0; copyIndex < 3; copyIndex += 1) {
      cards.forEach((card, index) => {
        featuredCards.push(Object.assign({}, card, {
          originalIndex: index,
          loopKey: `${copyIndex}-${card.id}`
        }));
      });
    }

    const randomIndex = Math.floor(Math.random() * cards.length);
    const featuredScrollLeft = this.getFeaturedScrollLeft(randomIndex, false);

    this._featuredScrollInitializing = true;
    this.setData({
      featuredCards,
      featuredScrollLeft
    }, () => {
      this.loadRoleCloudAssets();
      setTimeout(() => {
        this._featuredScrollInitializing = false;
      }, 120);
    });
  },

  loadRoleCloudAssets() {
    const ids = this.data.cards
      .filter(card => card.cloudAssetId)
      .map(card => card.cloudAssetId);

    if (!ids.length || !wx.cloud || !wx.cloud.callFunction) {
      return;
    }

    wx.cloud.callFunction({
      name: 'getRoleAssets',
      data: { ids }
    }).then((res) => {
      const assets = res.result && res.result.assets ? res.result.assets : {};
      const updates = {};

      this.data.cards.forEach((card, index) => {
        const image = assets[card.cloudAssetId];
        if (image) {
          updates[`cards[${index}].image`] = image;
          updates[`cards[${index}].imageLoadFailed`] = false;
        }
      });

      this.data.featuredCards.forEach((card, index) => {
        const image = assets[card.cloudAssetId];
        if (image) {
          updates[`featuredCards[${index}].image`] = image;
          updates[`featuredCards[${index}].imageLoadFailed`] = false;
        }
      });

      if (Object.keys(updates).length) {
        this.setData(updates);
      }
    }).catch((error) => {
      console.warn('加载云端角色图片失败', error);
    });
  },

  getFeaturedScrollLeft(index, collapsed) {
    const cardsLength = this.data.cards.length;
    const strideRpx = collapsed ? 256 : 412;
    const stride = strideRpx * (this._rpxRatio || 0.5);
    const segmentWidth = stride * cardsLength;

    return Math.round(segmentWidth + stride * index);
  },

  getFeaturedSegmentWidth() {
    const cardsLength = this.data.cards.length;
    const strideRpx = this.data.heroCollapsed ? 256 : 412;

    return strideRpx * (this._rpxRatio || 0.5) * cardsLength;
  },

  onFeaturedScroll(e) {
    if (this._featuredScrollInitializing || this._featuredScrollResetting) {
      return;
    }

    const segmentWidth = this.getFeaturedSegmentWidth();
    const scrollLeft = e.detail.scrollLeft;
    let nextScrollLeft = null;

    if (scrollLeft < segmentWidth * 0.5) {
      nextScrollLeft = scrollLeft + segmentWidth;
    } else if (scrollLeft > segmentWidth * 1.5) {
      nextScrollLeft = scrollLeft - segmentWidth;
    }

    if (nextScrollLeft === null) {
      return;
    }

    this.resetFeaturedScroll(Math.round(nextScrollLeft));
  },

  resetFeaturedScroll(scrollLeft) {
    const finishReset = () => {
      setTimeout(() => {
        this._featuredScrollResetting = false;
      }, 80);
    };

    this._featuredScrollResetting = true;

    if (scrollLeft === this.data.featuredScrollLeft) {
      this.setData({
        featuredScrollLeft: scrollLeft + 1
      }, () => {
        this.setData({
          featuredScrollLeft: scrollLeft
        }, finishReset);
      });
      return;
    }

    this.setData({
      featuredScrollLeft: scrollLeft
    }, finishReset);
  },

  onImageError(e) {
    const index = Number(e.currentTarget.dataset.index);

    if (!this.data.cards[index]) {
      return;
    }

    const updates = {
      [`cards[${index}].imageLoadFailed`]: true
    };

    this.data.featuredCards.forEach((card, featuredIndex) => {
      if (card.originalIndex === index) {
        updates[`featuredCards[${featuredIndex}].imageLoadFailed`] = true;
      }
    });

    this.setData(updates);
  },

  // 点击卡片进入详情页
  onCardTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const card = this.data.cards[index];

    if (!card) {
      return;
    }

    wx.navigateTo({
      url: `/pages/detail/detail?type=${card.id}&title=${encodeURIComponent(card.title)}`
    });
  }
});
