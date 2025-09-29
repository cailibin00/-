// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: "cloud1-3g1un93xc9a64da2"
})

const db = cloud.database();
const _ = db.command;

// 云函数入口函数
exports.main = async (event, context) => {
  let value=event.value;
  let res=await db.collection('general_education_database')
  .where(_.or([
    {
      title:db.RegExp({
        regexp:value,
        options:'i',
      }),
    },
    {
      content:db.RegExp({
        regexp:value,
        options:'i',
      }),
    }
  ]))
  .field({
    picurl:true,
    title:true,
    tags:true
  })
  .get();
  return res;
}