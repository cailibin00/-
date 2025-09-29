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

    let res1= await db.collection("related_list").doc(id).get();

    //获取一共多少个赞
    let res2=await db.collection("article_like").where({
        artid:id
    }).count(); 

    //获取最新点赞用户的头像
    let res3=await db.collection("article_like").where({
        artid:id
    }).field({
       avatarUrl:true //只获取用户的头像
    })
    .orderBy("posttime","desc").limit(5).get();//按照点赞时间降序 最多获取五个

    //判断是否已经点过赞
    let res4=await db.collection("article_like").where({
        artid:id,//筛选文章
        openid:openid //筛选点过赞的用户
    }).count();


    let random=Math.ceil( Math.random()*9 )+1//向下取整

    //自增一次阅读量
    let res5=await db.collection("related_list").doc(id)
    .update({
        //这是更新数据的格式
        data:{
            hits:_.inc(random)
        }
    })



    // 判断 res4 是否有数据
    if(res4.total){
        res1.data.onlike=true//拿到数据证明已经点过赞了
    }else{
        res1.data.onlike=false
    }    
    res1.data.zanSize=res2.total;
    res1.data.userArr=res3.data.reverse()//将用户头像的展示顺序进行翻转



    return res1;
}