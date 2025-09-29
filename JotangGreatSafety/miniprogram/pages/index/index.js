// const db = wx.cloud.database() //连接数据库使用了云函数则不用连接数据库
Page({

  /**
   * 页面的初始数据
   */
  data: {
    dataList: [],
    current: 0,
    animationData: {},
    animationData2: {},
    height:"",
    width:""
  },

  callPolice(){
    wx.navigateTo({
      url: '../SOS/sos',
    })
  },

  // browseDetail(evens){
  //   console.log(evens.currentTarget.dataset.id);
  //   var infoId=evens.currentTarget.dataset.id;
  //   wx.navigateTo({
  //     url: '../info-detail-brow/info-detail?id='+infoId,
  //   })
  // },

  getData(num=15){
    wx.showLoading({
      title: '数据加载中...',
      mask: true,
    })
    //指定云函数的名字
    wx.cloud.callFunction({
      name:"getBrowseList",
      data:{
        num:num,
      }//使用data进行值的传递{}
    }).then (
      res=>{
        //利用正则表达式但是利用富文本之后这个就没用了
        // var resVal=res.data
        // resVal.content=resVal.content.replace(/\\n/g,'\n')

        // res.result.data[0].preview=res.result.data[0].preview.replace(/\\n/g,'\n')

        this.setData({
          dataList:res.result.data
        })
        wx.hideLoading()   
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
    this.getData(15);

    //下面是轮播效果
    this.stretch(this.data.height/1.25)
  },
  change(e){
    this.setData({
      current: e.detail.current
    })
    this.stretch(this.data.height/1.25)
    this.shrink(this.data.height/1.4)
  },


  // 收缩
  stretch(h){
    var animation = wx.createAnimation({
      duration: 1000,
      timingFunction: 'ease',
    })
    this.animation = animation
    animation.height(h).step()
    this.setData({
      animationData: animation.export(),
    })
  },
  
  // 展开
  shrink(h){
    var animation2 = wx.createAnimation({
      duration: 1000,
      timingFunction: 'ease',
    })
    this.animation2 = animation2
    animation2.height(h).step()
    this.setData({
      animationData2: animation2.export()
    })
  },
  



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
    //除去已经有了的数据再请求两条数据
    // this.getData(1,this.data.dataList[0].index)
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})