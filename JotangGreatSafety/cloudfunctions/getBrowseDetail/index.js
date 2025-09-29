// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db=cloud.database();

// 云函数入口函数
exports.main = async (event, context) => {
  //event用于接收前端的参数
  var id=event.id;
  return await db.collection("browse_list").doc(id).get()
}