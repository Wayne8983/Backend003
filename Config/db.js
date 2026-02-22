const mongoose = require("mongoose");

// Try connecting to the atlas database using mongo uri imported from .env file
const connectdb = async()=>{
    try{
        const connection = await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected Successfully☑️ ☑️");
    }catch(err){
        console.log(err.message);
        
    }
    

}
module.exports=connectdb;