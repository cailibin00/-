// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: "cloud1-3g1un93xc9a64da2"
})

const db = cloud.database();
const _ = db.command;

// 云函数入口函数
exports.main = async (event, context) => {
  let openid = cloud.getWXContext().OPENID; //获取用户的openid
  let integral = Math.ceil(Math.random() * 100) + 1; //向下取整
  let nickName = event.nickName;
  let avatarUrl = event.avatarUrl;
  let count = await db.collection("user").where({
    openid
  }).count();
  if (count.total) {
    return "用户信息已经在库中，无需再次录入"
  } else {
    await db.collection("user").add({
      data: {
        openid,
        integral,
        nickName,
        avatarUrl
      }
    })
    return "用户信息已经成功录入库中"
  }
}