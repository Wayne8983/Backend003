const jwt = require("jsonwebtoken");

const accessToken = async(User)=>{
    return jwt.sign(
        {id:User._id,email:User.email,role:User.role},
        process.env.access_Token,
        {expiresIn:"15m"}
    );
};


module.exports=accessToken;