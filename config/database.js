const mongoose=require('mongoose')

const Database=()=>{
    mongoose.connect(process.env.CONNECTION_STR).then(()=>{
        console.log("database is connected")
    }).catch((err)=>{
        console.log(err)
    })
}
module.exports=Database