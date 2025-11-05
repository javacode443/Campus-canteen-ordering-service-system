// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
levelOption,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

caipinmingcheng:"",
caipintupian:"",
caipinfenleiList:"${column.customize}".split(','),
caipinfenleiIndex:null,
kouwei:"",
shangjiazhanghao:"",
shangjiamingcheng:"",
shangjiadizhi:"",
storeupnum: '0',
price: '0',
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options?.id) {
this.setData({
editStatus: true
})


}
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
if(res.data.code==0){
getApp().globalData.userInfo=res?.data
userid = res?.data.id
this.setData({
userid
})

}

let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
refid:id,
baseURL
})
//人脸识别
const caipinfenleires = await option('caipinfenlei/caipinfenlei')
caipinfenleires.data.unshift('请选择菜品分类')
this.setData({
caipinfenleiList: caipinfenleires.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){

if(o=='caipinmingcheng'){
refobjempty["caipinmingcheng"]=obj[o]
ro.caipinmingcheng = true;
continue;
}else{
}


if(o=='caipintupian'){
refobjempty['caipintupianPath']=baseURL+ obj[o].split(",")[0]
ro.caipintupian = true;
continue;
}else{
}


if(o=='caipinfenlei'){
refobjempty["caipinfenlei"]=obj[o]
ro.caipinfenlei = true;
continue;
}else{
}


if(o=='kouwei'){
refobjempty["kouwei"]=obj[o]
ro.kouwei = true;
continue;
}else{
}


if(o=='caipinxiangqing'){
refobjempty["caipinxiangqing"]=obj[o]
ro.caipinxiangqing = true;
continue;
}else{
}


if(o=='shangjiazhanghao'){
refobjempty["shangjiazhanghao"]=obj[o]
ro.shangjiazhanghao = true;
continue;
}else{
}


if(o=='shangjiamingcheng'){
refobjempty["shangjiamingcheng"]=obj[o]
ro.shangjiamingcheng = true;
continue;
}else{
}


if(o=='shangjiadizhi'){
refobjempty["shangjiadizhi"]=obj[o]
ro.shangjiadizhi = true;
continue;
}else{
}


if(o=='storeupnum'){
refobjempty["storeupnum"]=obj[o]
ro.storeupnum = true;
continue;
}else{
}


if(o=='clicktime'){
refobjempty["clicktime"]=obj[o]
ro.clicktime = true;
continue;
}else{
}


if(o=='price'){
refobjempty["price"]=obj[o]
ro.price = true;
continue;
}else{
}

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
this.setData(refobjempty)
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
caipinfenleires.data.map((item, index) => {
if (item == data.caipinfenlei) {
this.setData({
caipinfenleiIndex: index,
caipinfenlei: item
})
}else if (this.data.caipinfenleiList.length == 1) {
this.setData({
caipinfenleiIndex: 0,
caipinfenlei: v
})
}
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
caipinmingcheng: data.caipinmingcheng,
caipintupian:data?.caipintupian?.split(',')[0],
caipintupianPath:baseURL+data?.caipintupian?.split(',')[0],
kouwei: data.kouwei,
caipinxiangqing: data.caipinxiangqing,
shangjiazhanghao: data.shangjiazhanghao,
shangjiamingcheng: data.shangjiamingcheng,
shangjiadizhi: data.shangjiadizhi,
storeupnum: '0',

clicktime:utils.getCurrentDate("yMDhms"),
price: '0',

}
this.data.editStatus? getApp().globalData.editorContent=data.caipinxiangqing:""
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let shangjiazhanghao= getApp().globalData.userInfo.shangjiazhanghao
ro.shangjiazhanghao=true
this.setData({
shangjiazhanghao,
})
sessionReadArr.push('shangjiazhanghao')
let shangjiamingcheng= getApp().globalData.userInfo.shangjiamingcheng
ro.shangjiamingcheng=true
this.setData({
shangjiamingcheng,
})
sessionReadArr.push('shangjiamingcheng')
let shangjiadizhi= getApp().globalData.userInfo.shangjiadizhi
ro.shangjiadizhi=true
this.setData({
shangjiadizhi,
})
sessionReadArr.push('shangjiadizhi')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {











},







//caipinfenlei, 0
// 下拉变化
caipinfenleiChange(e) {
this.setData({
caipinfenleiIndex:  e.detail.value,
caipinfenlei :this.data.caipinfenleiList[e.detail.value]
})
},























uploadcaipintupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
caipintupianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
url: `${baseURL}/file/upload`,
filePath: res.tempFilePaths[0],
name: 'file',
header: {
'Token': wx.getStorageSync('token')
},
success: (uploadFileRes) => {
let result = JSON.parse(uploadFileRes.data);
// result.file是上传成功为网络图片的名称
if (result.code == 0) {
    this.setData({
            caipintupian: 'file/' + result.file
    })
} else {
    wx.showToast({
        title: result.msg,
        icon: 'none',
        duration: 2000
    });
}
}
})

this.setData({
face: tempFilePaths[0]
});

}
})
},






























































































async submit() {
let that = this
var query = wx.createSelectorQuery();










if(this.data.clicktime?.includes("请选择") || this.data.clicktime==""){
wx.showToast({
icon: "none",
title: `最近点击时间不能为空`,
})
return
}








const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
caipinmingcheng: this.data. caipinmingcheng,
caipintupian:this.data.caipintupian?.replace(regex, ""),
caipinfenlei: this.data. caipinfenlei,
kouwei: this.data. kouwei,
caipinxiangqing: getApp().globalData.editorContent,
shangjiazhanghao: this.data. shangjiazhanghao,
shangjiamingcheng: this.data. shangjiamingcheng,
shangjiadizhi: this.data. shangjiadizhi,
storeupnum: this.data. storeupnum,
price: this.data. price,
}
const detailId= getApp().globalData.detailId
const tableName= `caipinxinxi`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

if(!this.data.caipinmingcheng ){
wx.showToast({
icon: "none",
title: `菜品名称不能为空`,
})
return
}



















if(!this.data.caipinfenlei ){
wx.showToast({
icon: "none",
title: `菜品分类不能为空`,
})
return
}






if(this.data.caipinfenleiList[this.data.caipinfenleiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `菜品分类不能为空`,
})
return
}






















let caipinxiangqing=  getApp().globalData.editorContent
ruleForm['caipinxiangqing']=getApp().globalData.editorContent
if(caipinxiangqing==='' ){
wx.showToast({
icon: "none",
title: `菜品详情不能为空`,
})
return
}


























































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = obj2.id, crossuserid =getApp().globalData.userInfo.id) : ""
ruleForm?.crossrefid==undefined? ( ruleForm["crossrefid"] = obj2.id, ruleForm["crossuserid"] =getApp().globalData.userInfo.id ): "";
    ruleForm?.shhf?ruleForm.shhf=this.data.shhf:''
if(crossrefid && crossuserid) {
ruleForm['crossuserid'] =obj2.id
ruleForm['crossrefid'] =getApp().globalData.userInfo.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`caipinxinxi`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算












if (ruleForm.id ) {
await update(`caipinxinxi`, ruleForm)
}
else {
await add(`caipinxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`caipinxinxi`, ruleForm)
}
else {
await add(`caipinxinxi`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})