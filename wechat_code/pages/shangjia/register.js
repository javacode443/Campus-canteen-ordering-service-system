
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     shangjiazhanghao:'',
     shangjiamima:'',
     shangjiamingcheng:'',
     lianxidianhua:'',
     shangjiadizhi:'',
     lianxiren:'',

    registerContainerClass: "",

},

async onLoad() {









},
onUnload() {
},
async onShow() {







},







async  register(){
if (this.data.shangjiazhanghao == "") {
wx.showToast({
title: '请输入商家账号',
icon: "none"
})
return;
}
if (this.data.shangjiamima == "") {
wx.showToast({
title: '请输入商家密码',
icon: "none"
})
return;
}
if (this.data.shangjiamima2=="") {
wx.showToast({
title: '请输入确认商家密码',
icon: "none"
})
return;
}
if (this.data.shangjiamima !== this.data.shangjiamima2) {
wx.showToast({
title: '商家密码与确认商家密码不一致!!',
icon: "none"
})
return;
}








    const regex = new RegExp(wx.getStorageSync("baseURL"), "g");
  const resultObj={
        shangjiazhanghao:this.data.shangjiazhanghao,
        shangjiamima:this.data.shangjiamima,
        shangjiamingcheng:this.data.shangjiamingcheng,
        lianxidianhua:this.data.lianxidianhua,
        shangjiadizhi:this.data.shangjiadizhi,
        lianxiren:this.data.lianxiren,
  }
    const name="shangjiazhanghao"
    const password="shangjiamima"
    const res = await register("shangjia", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});