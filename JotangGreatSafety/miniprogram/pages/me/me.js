// pages/me.js
var app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    loginOk: true,
    nickName: "",
    avatarUrl: "",
    integral:''
  },


  pcollection(){
    if(!this.data.loginOk)
    {
      wx.showToast({
        title: '请先登录', 
        icon:'error',
        duration:1000
      })
    }else{
      wx.navigateTo({
        url: '../pcollection/pcollection',
      })
    }
  },

  prank(){
    if(!this.data.loginOk)
    {
      wx.showToast({
        title: '请先登录', 
        icon:'error',
        duration:1000
      })
    }else{
      wx.navigateTo({
        url: '../prank/prank',
      })
    }
  },

  pversion(){
    if(!this.data.loginOk)
    {
      wx.showToast({
        title: '请先登录', 
        icon:'error',
        duration:1000
      })
    }else{
      wx.navigateTo({
        url: '../pversion/pversion',
      })
    }
  },

  padvice(){
    if(!this.data.loginOk)
    {
      wx.showToast({
        title: '请先登录', 
        icon:'error',
        duration:1000
      })
    }else{
    wx.navigateTo({
      url: '../advice/advice',
    })
  }
  },

  pdonate(){
    if(!this.data.loginOk)
    {
      wx.showToast({
        title: '请先登录', 
        icon:'error',
        duration:1000
      })
    }else{
    wx.navigateTo({
      url: '../donate/donate',
    })
  }
  },

  //点击授权信息
  // getUserInfo:function(e){
  //   this.setData({
  //     isShowInfo:false,
  //     nickName:e.detail.userInfo.nickName,
  //     avatarUrl:e.detail.userInfo.avatarUrl,
  //   })

  // wx.getUserInfo({
  //   success:function(data){
  //     var userInfo=data.userInfo
  //     console.log(userInfo.nickName)}
  //   })
  // },
  onLoad: function (options) {
    this.setData({
      nickName: options.nickName,
      avatarUrl: options.avatarUrl
    });
    this.getUserIntegral();
  },

  getUserIntegral(){
    wx.cloud.callFunction({
      name:"getUserIntegral"
    }).then(res=>{
      this.setData({
        integral:res.result.data[0].integral,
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
    this.getUserIntegral();
    let userInfo = wx.getStorageSync('userInfo')
    if (userInfo.nickName) {
      console.log("我的缓存信息", userInfo);
      this.setData({
        loginOk: true,
        nickName: userInfo.nickName, //从缓存中拿数据
        avatarUrl: userInfo.avatarUrl
      })
    } else {
      this.setData({
        loginOk: false
      })
    }
  },
  //点击登录
  load(){
    wx.navigateTo({
      url: '../load/load',
    })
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