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
  let res1="";
  if(type=='collectGeneralEducation'){
    res1=await db.collection('user').where({
      openid:openid,
    }).field({
      collectGeneralEducation:true
    }).get();
  }else{
    res1=await db.collection('user').where({
      openid:openid,
    }).field({
      collectBrowse:true
    }).get();
  }
  // res1.data[0].collectGeneralEducation;
  if(type=='collectGeneralEducation'){
    return await db.collection('general_education_database').where({
      _id:_.in( res1.data[0].collectGeneralEducation)
    }).get();
  }else{
    return await db.collection('browse_list').where({
      _id:_.in( res1.data[0].collectBrowse)
    }).get();
  }
}