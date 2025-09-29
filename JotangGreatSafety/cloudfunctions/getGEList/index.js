const cloud = require('wx-server-sdk')

cloud.init({
    env:"cloud1-3g1un93xc9a64da2"
})
const db=cloud.database();

// 云函数入口函数
exports.main = async (event, context) => {
    let size=event.size;
    let Classification=event.Classification;
        let res= await db.collection("general_education_database")
        .where({
            tags:Classification
        })
        .field({
            picurl:true,
            title:true
        })
        .orderBy("_createTime","asc")    
        .limit(15)
        .skip(size)    
        .get();
        return res;
}