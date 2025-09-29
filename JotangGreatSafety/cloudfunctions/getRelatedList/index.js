// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
    env:"cloud1-3g1un93xc9a64da2"
})
const db=cloud.database();

// 云函数入口函数
exports.main = async (event, context) => {
    let size=event.size;
    let country=event.country;
    let res1= await db.collection("related_list")
    .where({
        country:country
    })
    .orderBy("_createTime","desc")    
    .limit(7)
    .skip(size)    
    .get();

    //用for循环对各个数据项的点赞数
    for(let i=0; i<res1.data.length; i++){
       let count= await db.collection("article_like").where({
           artid:res1.data[i]._id
       }).count();
       res1.data[i].zanSize=count.total
    }

    return res1;
}
