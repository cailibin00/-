// pages/rank/rank.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    show:false,
    rankList:[],
    rank:0,
    integral:0,
  },

  showPopup() {
    this.setData({ show: true });
  },

  onClosePopup() {
    this.setData({ show: false });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.getDetail();
  },

  getDetail(){
      wx.cloud.callFunction({
        name:"getUserIntegral"
      }).then(res=>{
        this.setData({
          integral:res.result.data[0].integral,
          rank:res.result.data[0].rank
        })
      })

      wx.cloud.callFunction({
        name:"getRankList"
      }).then(res=>{          
        this.setData({
          rankList:res.result.data,
        })
      })
  },


  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})