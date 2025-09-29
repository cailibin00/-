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

  let res1 = await db.collection("user")
  .where({
    openid:openid
  })
  .field({
    integral:true
  })
  .get();

  let int=res1.data[0].integral;

  let res2 =await db.collection("user")
  .where({
    integral:_.gt(int)
  }).count();
  
  res1.data[0].rank=res2.total;

  return res1;
}