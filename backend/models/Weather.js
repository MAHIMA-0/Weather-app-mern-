const mongoose=require("mongoose");
const weatherSchema=new mongoose.Schema({
    city:String,
    description:String,
    temp:Number,
    humidity:Number,
    wind:Number,
    date:Date.now()

})
module.exports=mongoose.models("Weather",weatherSchema);