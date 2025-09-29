// miniprogram/pages/index/index.js
import common from "../../util/common";
import {
  areaList
} from '../../miniprogram_npm/@vant/area-data/area-data';
const app = getApp();

Page({

  data: {
    listArr: [],
    swiperArr: [],
    loading: true,
    show: false,
    areaList,
    province: "四川省",
    country: "成都市",
    height: '',
    width: '',
    isEmpty: false
  },


  onLoad: function (options) {
    this.setData({
      height: wx.getSystemInfoSync().windowHeight,
      width: wx.getSystemInfoSync().windowWidth
    });
    let location = wx.getStorageSync('userInfo');
    let country = location.country;
    let province = location.province;
    if(country==''){
      let _userInfo = wx.getStorageSync('userInfo');
      _userInfo.province = '四川省';
      _userInfo.country = '成都市';
      console.log(_userInfo);
      wx.setStorageSync('userInfo', _userInfo);
    }else{
      this.getData(0, country);
    }
    this.setData({
      province: province,
      country: country
    })
  },


  showPopup() {
    this.setData({
      show: true
    });
  },


  ClosePopup() {
    this.setData({
      show: false
    });
  },


  confirm(position) {
    let p = position.detail.values[0].name;
    let c = position.detail.values[1].name;
    let _userInfo = wx.getStorageSync('userInfo');
    _userInfo.province = p;
    _userInfo.country = c;
    console.log(_userInfo);
    wx.setStorageSync('userInfo', _userInfo);
    this.setData({
      show: false
    });
    this.setData({
      listArr: [],
      province: p,
      country: c
    })
    wx.showLoading({
      title: '加载中...',
    })
    if (c != "") {
      this.getData(0, c);
      wx.hideLoading({})
    } else {
      this.getData();
      wx.hideLoading({})
    }
  },

  cancel() {
    this.setData({
      show: false
    });
  },


  //获取列表数据
  getData(size = 0, country = "成都市") {
    wx.cloud.callFunction({
      name: "getSwiperList",
    }).then(res => {
      //获取轮播图数据
      this.setData({
        swiperArr: res.result.data
      })
    });
    wx.cloud.callFunction({
      name: "getRelatedList",
      data: {
        size: size,
        country: country
      }
    }).then(res => {
      //获取列表项数据
      res.result.data.forEach(item => {
        let hits = item.hits ? item.hits : 0
        item.hits = common.getNumber(hits);
        item._createTime = common.getTime(item._createTime, 4)
      })
      if (res.result.data <= 0) {
        this.setData({
          loading: false
        })
      }
      let oldData = this.data.listArr;
      let newData = oldData.concat(res.result.data);
      if (newData.length == 0) {
        this.setData({
          isEmpty: true,
          listArr: newData
        })
      }else{
        this.setData({
          listArr: newData,
          isEmpty:false
        })
      }
    })
  },


  onReady: function () {

  },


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
    this.getData(this.data.listArr.length, this.data.country);
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})