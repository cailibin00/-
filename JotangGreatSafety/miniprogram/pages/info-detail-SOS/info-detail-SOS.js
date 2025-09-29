const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    dataInfo: '',
    loading: true,
    id:'',
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

    this.setData({
      id:options.id
    })
    wx.cloud.callFunction({
      name: "getGEDetail",
      data: {
        id: options.id
      }
    }).then(
      res => {
        // res.data 包含该记录的数据
        let resVal = res.result.data;
        //margin: auto;display:block;让图片居中的方法
        resVal.content = resVal.content.replace(/<img /g, "<img style='max-width:100%;border-radius:3px '")
        resVal.content = resVal.content.replace(/\\n/g, '\n')
        this.setData({
          dataInfo: resVal,
          loading: false
        })
      });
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