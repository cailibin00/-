// pages/pcollection/pcollection.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    active: 0,
    listArrL:[],
    listArrR:[],
    loading:true,
    isEmpty:true,
    height:'',
    width:''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      height: wx.getSystemInfoSync().windowHeight,
      width: wx.getSystemInfoSync().windowWidth
    });
    this.getCollectList('collectBrowse');
  },

  getCollectList(type){
    wx.cloud.callFunction({
      name:"getCollectList",
      data:{
        type:type
      }
    }).then(res=>{
      if(res.result.data.length!=0){
        this.setData({
          isEmpty:false
        })
        this.setData({
          listArrL:this.arrayChunk(res.result.data)[0],
          listArrR:this.arrayChunk(res.result.data)[1],
        })
      }else{
        this.setData({
          isEmpty:true
        })
      }
    })
  },

  
  arrayChunk(arr){
    let data = []
    if(arr.length%2==1){
      data.push(arr.slice(0, arr.length/2+1));
      data.push(arr.slice(arr.length/2+1,arr.length))
    }else{
      data.push(arr.slice(0, arr.length/2));
      data.push(arr.slice(arr.length/2,arr.length))
    }
    return data
  },

  onChangeTab(event) {
    console.log(event);
    let type=event.detail.index;
    wx.showToast({
      title: `切换到标签 ${event.detail.title}`,
      icon: 'none',
    });
    this.setData({
      listArrL:[],
      listArrR:[]
    })
    if(type==0){
      this.getCollectList('collectBrowse');
    }else if(type==1){
      this.getCollectList('collectGeneralEducation');
    }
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