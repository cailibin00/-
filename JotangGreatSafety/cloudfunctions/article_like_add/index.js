// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
    env:"cloud1-3g1un93xc9a64da2"
})

const db=cloud.database();

// 云函数入口函数
exports.main = async (event, context) => {    
    const openid = cloud.getWXContext().OPENID
    let {nickName,avatarUrl,posttime,artid}=event;//解构出我们需要的信息

    //判断数据库中是否有当前用户点过赞
    let count=await db.collection("article_like").where({
        artid,
        openid
    }).count();
    
    //如果已经点过赞了则将数据移除
    if(count.total){
        return await db.collection("article_like").where({
            artid,
            openid
        }).remove();//根据文章id和用户id进行删除操作
    }

    return await  db.collection("article_like").add({
        data:{
            nickName,avatarUrl,posttime,artid,openid
        }
    })
   
}