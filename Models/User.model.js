const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    role:{
        enum:["Admin","User"],
        default:"User",
        type:String
    },
    refreshToken:{
        type:String
    }
},
{
    timestamps:{
        createdAt:true,
        updatedAt:false
    }
}
);

module.exports = mongoose.model("Users",userSchema);