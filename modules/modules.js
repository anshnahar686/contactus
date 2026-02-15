const mongoose=require('mongoose')
const pageinate=require('mongoose-paginate-v2')
const schema = new mongoose.Schema({
    first_name:{
        type:String,
        required:true
    },
    last_name:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    }
})
schema.plugin(pageinate)
const data=mongoose.model('contactus',schema)
module.exports=data