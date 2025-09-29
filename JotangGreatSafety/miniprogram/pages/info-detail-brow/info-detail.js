// pages/info-detail-brow/info-detail.js
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    dataInfo: {},
    id: '',
    isCollection: false,
    timer: null
  },



  clickCollection() {
    if (app.hasUserInfo()) {
      this.pushData(this.data.isCollection);
    } else {
      wx.getUserProfile({
        desc: '授权需要',
        success: res => {
          wx.setStorageSync('userInfo', res.userInfo);
          app.globalData.userInfo = res.userInfo;
          //储存用户的openid到后台
          wx.cloud.callFunction({
            name: "userInfo",
            data: {
              nickName: res.userInfo.nickName,
              avatarUrl: res.userInfo.avatarUrl
            }
          }).then(res => {
            console.log(res.result);
          })
        }
      })
    }
  },

  pushData(isCollection) {
    wx.cloud.callFunction({
      name: "generalEducation",
      data: {
        isCollection: isCollection,
        type: 'collectBrowse',
        id: this.data.id
      }
    }).then(res => {
      this.setData({
        isCollection: res.result
      })
    })
  },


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
            })
          }, 4000);
        }
      });

    wx.cloud.callFunction({
      name: "isCollected",
      data: {
        id: options.id,
        type: 'collectBrowse',
      }
    }).then(
      res => {
        if (res.result == 1) {
          this.setData({
            isCollection: true
          })
        }
      }
    );
    this.setData({
      id: options.id
    });
    wx.showLoading({
      title: '数据加载中...',
      mask: true
    })
    //指定数据库的名字
    wx.cloud.callFunction({
      name: "getBrowseDetail",
      data: {
        id: options.id
      }
    }).then(
      res => {
        // res.data 包含该记录的数据
        console.log("传递到详情页的信息", res)
        let resVal = res.result.data;
        //margin: auto;display:block;让图片居中的方法
        resVal.content = resVal.content.replace(/<img /g, "<img style='max-width:100%;border-radius:3px '")
        resVal.content = resVal.content.replace(/\\n/g, '<br/>')
        this.setData({
          dataInfo: resVal
        })
        wx.hideLoading()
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