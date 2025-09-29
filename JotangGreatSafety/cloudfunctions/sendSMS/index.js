// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: "cloud1-3g1un93xc9a64da2"
})

const db = cloud.database();
const _ = db.command;

// 云函数入口函数
exports.main = async (event, context) => {
  var {mobile,code} = event
  try {
    const result = await cloud.openapi.cloudbase.sendSms({
        "env": 'cloud1-3g1un93xc9a64da2',
        "phoneNumberList": [
          "+86"+ mobile
        ],
        "smsType": 'Notification',
        "templateId": '923584',
        "templateParamList": [
          "验证",
          "/index.html"
        ]
      })
    return result
  } catch (err) {
    return err
  }
}