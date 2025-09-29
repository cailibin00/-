// pages/find/find.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    show: false,
    loading:true,
    listArr:[],
    listArrL:[],
    listArrR:[],
    Classification:"",
    actions: [
      {
        name: '消防',
      },
      {
        name: '急救',
      },
      {
        name: '防灾抢险',
      },
      {
        name: '垃圾分类',
      },
      {
        name: '网络安全',
      },
      {
        name: '食品安全',
      },
      {
        name: '节能减排',
      },
      {
        name:'国家安全',
      },
      {
        name:'其他通识',
      }
    ],
  },

  onSheetClose() {
    this.setData({ show: false });
  },

  showClassification(){
    this.setData({ show: true });
  },

  
  onSheetSelect(event) {
    console.log(event.detail.name);
    this.getDataOrigin(0,event.detail.name);
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.getDataOrigin();
  },

  search(){
    wx.navigateTo({
      url: '../search/search',
    })
  },

  getData(size=0,Classification=""){
    wx.cloud.callFunction({
      name:"getGEList",
      data:{
        size:size,
        Classification:Classification
      }
    }).then(res=>{ 
      //获取列表项数据
      if(res.result.data<=0){
        this.setData({
          loading:false
        })
      }
      let listArrR=this.data.listArrR.concat(this.arrayChunk(res.result.data)[0])
      let listArrL=this.data.listArrL.concat(this.arrayChunk(res.result.data)[1])
      this.setData({
        listArrR:listArrR,
        listArrL:listArrL
      })
    })
  },

  getDataOrigin(size=0,Classification="消防"){
    this.setData({
      Classification:Classification
    })
    wx.cloud.callFunction({
      name:"getGEList",
      data:{
        size:size,
        Classification:Classification
      }
    }).then(res=>{ 
      //获取列表项数据
      this.setData({
        listArr:res.result.data,
        listArrR:this.arrayChunk(res.result.data)[0],
        listArrL:this.arrayChunk(res.result.data)[1]
      })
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
    this.getData(this.data.listArrL.length+this.data.listArrR.length,this.data.Classification);
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})