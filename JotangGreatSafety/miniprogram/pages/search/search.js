// pages/search/search.js
Page({
  data: {
    value: '',
    listArr:[],
    height:'',
    width:'',
    timer:null
  },

  onChange(e) {
    this.setData({
      value: e.detail,
    });
    clearTimeout(this.timer)
    this.timer=setTimeout(() => {
      if(this.data.value!=''){
        this.onSearch(true);
      }else{
        this.setData({
          listArr:[],
        })
      }
    }, 700);
  },

  onSearch(isFocus=false) {
    wx.cloud.callFunction({
      name: "search",
      data:{
        value:this.data.value
      }
    }).then(
      res => {
        console.log(res);
        this.setData({
          listArr:res.result.data,
        })
        if(isFocus){
          if(res.result.data.length != 0){
            wx.showToast({
              title:'搜索 ' + this.data.value ,
            });
          }
        }else{
          if(res.result.data.length == 0){
            wx.showToast({
              title:'没有搜索到相应的内容',
              icon:'error'
            });
          }else{
            wx.showToast({
              title:'搜索 ' + this.data.value ,
            });
          }
        }
      }
    );
  },
  onClick() {
    wx.cloud.callFunction({
      name: "search",
      data:{
        value:this.data.value
      }
    }).then(
      res => {
        console.log(res);
        this.setData({
          listArr:res.result.data,
        })
        if(res.result.data.length == 0){
          wx.showToast({
            title:'没有搜索到相应的内容',
            icon:'error'
          });
        }else{
          wx.showToast({
            title:'搜索 ' + this.data.value ,
          });
        }
      }
    );
  },

  OnCancel(){
    this.setData({
      listArr:[],
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      height: wx.getSystemInfoSync().windowHeight,
      width: wx.getSystemInfoSync().windowWidth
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