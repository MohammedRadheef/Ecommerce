

const mongoose = require("mongoose")
require('dotenv').config()



const connectDb = async ()=>{
    try{
    await mongoose.connect(process.env.MONGODB)
     console.log("database connected") 
    }
    catch(err){
        console.error("not connected to data base")
    }
   
}  

module.exports = connectDb