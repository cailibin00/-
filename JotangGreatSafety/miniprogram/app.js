// app.js
App({
  onLaunch: function () {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        // env 参数说明：
        //   env 参数决定接下来小程序发起的云开发调用（wx.cloud.xxx）会默认请求到哪个云环境的资源
        //   此处请填入环境 ID, 环境 ID 可打开云控制台查看
        //   如不填则使用默认环境（第一个创建的环境）
        env: 'cloud1-3g1un93xc9a64da2',
        traceUser: true,
      });
    }
    this.globalData = {}
  },
  //全局里面定义一个方法，判断我们到底有没有登录或者进行过授权，this代表app对象
  hasUserInfo() {
    if (this.globalData.userInfo && this.globalData.userInfo.nickName) {
      return true;
    }
    //取缓存中的记录
    let userInfo = wx.getStorageSync('userInfo');
    if (userInfo && userInfo.nickName) {
      this.globalData.userInfo = userInfo;
      return true;
    } else {
      return false;
    }
  }
})