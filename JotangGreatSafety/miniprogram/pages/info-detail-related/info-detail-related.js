// pages/detail/detail.js
const app=getApp();
let id,index,isSwiper;

Page({

  /**
   * 页面的初始数据
   */
  data: {
    detail:{},
    loading:true,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

    wx.cloud.callFunction({
      name: "integralinc",
      data: {
        id: options.id
      }
    }).then(
      res => {
        if (res.result) {
          clearTimeout(this.data.timer)
          this.data.timer = setTimeout(() => {
            wx.showToast({
              title: '积分 + 1',
              duration: 400
              }
            )
          }, 7000);
        }
      });

    id=options.id;
    index=options.index;
    isSwiper=JSON.parse(options.isSwiper);//boolean类型的传参要这样接收才可以
    this.getDetail();
  },

  //点击点赞按钮
  clickLike(){    
    
    if(app.hasUserInfo()){      
      this.pushData();
    }else{
      wx.getUserProfile({
        desc: '授权需要',
        success:res=>{       
          wx.setStorageSync('userInfo', res.userInfo);
          app.globalData.userInfo=res.userInfo;
          //保存用户登录信息到缓存
        //储存用户的openid到后台
        wx.cloud.callFunction({
          name:"userInfo",
          data:{
            nickName:res.userInfo.nickName,
            avatarUrl:res.userInfo.avatarUrl
          }
        }).then(res=>{
          console.log(res.result);
        })

        }
      })
    }
  },

  //把点赞发送到数据库
  pushData(){

    let onlike=this.data.detail.onlike;
    let zanSize=this.data.detail.zanSize;
    let userArr=this.data.detail.userArr;   
    if(onlike){
      zanSize--    
      userArr.forEach((item,index)=>{
        if(item.avatarUrl==app.globalData.userInfo.avatarUrl){
          userArr.splice(index,1)//根据索引值进行删除
        }
      })
    }else{
      zanSize++
      userArr.push({avatarUrl:app.globalData.userInfo.avatarUrl})
      if(userArr.length>=5){        
        userArr=userArr.slice(1,6)//过滤一个
      }
    }
    this.setData({
      "detail.onlike":!onlike,
      "detail.zanSize":zanSize,
      "detail.userArr":userArr
    })



    let posttime=Date.now();
    wx.cloud.callFunction({
      name:"article_like_add",
      data:{
        nickName:app.globalData.userInfo.nickName,
        avatarUrl:app.globalData.userInfo.avatarUrl,
        posttime,
        artid:id
      }
    }).then(res=>{
      console.log(res);
    })
  },






  //获取详情页数据
  getDetail(){
    if(isSwiper){
      wx.cloud.callFunction({
        name:"getSwiperRelatedDetail",
        data:{
          id
        }
      }).then(res=>{      
        console.log(res);
        res.result.data.content=
        res.result.data.content.replace(/<img/ig,"<img style='max-width:100%'")         
        this.setData({
          detail:res.result.data,
          loading:false
        })
      })
    }else{
    wx.cloud.callFunction({
      name:"getRelatedDetail",
      data:{
        id
      }
    }).then(res=>{ 
     console.log(res);
      res.result.data.content=
      res.result.data.content.replace(/<img/ig,"<img style='max-width:100%'")         
      this.setData({
        detail:res.result.data,
        loading:false
      })
    })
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
    let pages=getCurrentPages()[getCurrentPages().length-2];//获取上上个页面的信息 页面栈
    let listArr=pages.data.listArr;
    listArr[index].zanSize=this.data.detail.zanSize;//页面栈的赞同步
    pages.setData({
      listArr
    })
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