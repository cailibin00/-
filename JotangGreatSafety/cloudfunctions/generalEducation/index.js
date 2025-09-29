// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
    env:"cloud1-3g1un93xc9a64da2"
})

const db=cloud.database();
const _=db.command;

// 云函数入口函数
exports.main = async (event, context) => {
    let id= event.id;
    let openid=cloud.getWXContext().OPENID;//获取用户的openid
    let type=event.type;
    let isCollection=JSON.parse(event.isCollection);

    let userInfo =await db.collection("user")
    .where({
      openid:openid
    })
    .field({
      _id:true
    })
    .get();

    if(isCollection==false){
      if(type=='collectGeneralEducation'){
        await db.collection("user")
        .doc(userInfo.data[0]._id)
        .update({
          data:{
            collectGeneralEducation:_.push([id])
          }
        });
        return true;
      }else{
        await db.collection("user")
        .doc(userInfo.data[0]._id)
        .update({
          data:{
            collectBrowse:_.push([id])
          }
        });
        return true;
      }
    }else{
      if(type=='collectGeneralEducation'){
        await db.collection("user")
        .doc(userInfo.data[0]._id)
        .update({
          data:{
            collectGeneralEducation:_.pull(id)
          }
        });
        return false;
      }else{
        await db.collection("user")
        .doc(userInfo.data[0]._id)
        .update({
          data:{
            collectBrowse:_.pull(id)
          }
        });
        return false;
      }
    }
}