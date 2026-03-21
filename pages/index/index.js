// pages/index/index.js
Page({
  data: {
    currentIndex: 0,
    cards: [
      {
        id: 'role1',
        title: '智川内堀',
        subtitle: '黄典奎',
        image: '/images/智川内堀-黄典奎.jpg',
        color: '#00ff88',
        bgGradient: 'linear-gradient(135deg, #1a3a2e 0%, #0d1f17 100%)'
      },
      {
        id: 'role2',
        title: '胶杯圣主',
        subtitle: '王浩',
        image: '/images/胶杯圣主-王浩.jpg',
        color: '#ff9500',
        bgGradient: 'linear-gradient(135deg, #3a2a1a 0%, #1f170d 100%)'
      }
    ]
  },

  onLoad() {
    // 页面加载
  },

  // 切换到上一个
  onPrevTap() {
    const newIndex = this.data.currentIndex === 0 ? 1 : 0;
    this.setData({ currentIndex: newIndex });
  },

  // 切换到下一个
  onNextTap() {
    const newIndex = this.data.currentIndex === 1 ? 0 : 1;
    this.setData({ currentIndex: newIndex });
  },

  // 点击卡片进入详情页
  onCardTap(e) {
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({
      url: `/pages/detail/detail?type=${type}&title=${encodeURIComponent(this.data.cards[this.data.currentIndex].title)}`
    });
  }
});
