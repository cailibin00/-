// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: "cloud1-3g1un93xc9a64da2"
})
const db = cloud.database();

// 云函数入口函数
exports.main = async (event, context) => {
  let res = await db.collection("swiper_list")
    .field({
      picurl: true //只获取轮播图的图片
    })
    .orderBy("_createTime", "desc")
    .limit(3)
    .get();
  return res;
}