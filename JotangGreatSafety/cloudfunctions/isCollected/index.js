// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: "cloud1-3g1un93xc9a64da2"
})

const db = cloud.database();
const _ = db.command;

// 云函数入口函数
exports.main = async (event, context) => {
  let id= event.id;
  let openid=cloud.getWXContext().OPENID;//获取用户的openid
  let type=event.type;
  if(type=='collectGeneralEducation'){
    let res=await db.collection('user').where({
      openid:openid,
      collectGeneralEducation: _.all([id])
    }).count();
    return res.total;
  }else{
    let res=await db.collection('user').where({
      openid:openid,
      collectBrowse: _.all([id])
    }).count();
    return res.total;
  }
}