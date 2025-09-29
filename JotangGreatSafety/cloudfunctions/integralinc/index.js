// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
    env:"cloud1-3g1un93xc9a64da2"
})

const db=cloud.database();
const _=db.command;

// 云函数入口函数
exports.main = async (event, context) => {
    let openid=cloud.getWXContext().OPENID;//获取用户的openid
    let id = event.id;

    let userInfo =await db.collection("user")
    .where({
      openid:openid
    })
    .field({
      _id:true
    })
    .get();

    let res = await db.collection('user').where({
      openid: openid,
      inced: _.all([id])
    }).count();

    //自增一次阅读量
    if(res.total==0){
      await db.collection("user")
      .where({
        openid:openid
      })
      .update({
        //这是更新数据的格式
        data:{
          integral:_.inc(1)
        }
      });
      await db.collection("user")
      .doc(userInfo.data[0]._id)
      .update({
        data:{
          inced:_.push([id])
        }
      });
      return true;
    }else{
      return false;
    }
    
}