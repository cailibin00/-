// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env:"cloud1-3g1un93xc9a64da2"
})
const db=cloud.database();

// 云函数入口函数
exports.main = async (event, context) => {
  //event用于接收前端的参数
  var id=event.id;
  return await db.collection("general_education_database").doc(id).get()
}