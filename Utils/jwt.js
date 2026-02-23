const jwt = require("jsonwebtoken");

const accessToken = async(User)=>{
    return jwt.sign(
        {id:User._id,email:User.email,role:User.role},
        process.env.access_Token,
        {expiresIn:"20s"}
    );
};
const refreshToken = async(User)=>{
    return jwt.sign(
        {id:User._id,role:User.role,email:User.email},
        process.env.refresh_Token,
        {expiresIn:"7d"}
    )
};

const newAccessToken = async(User)=>{
    return jwt.sign(
        {id:User._id,email:User.email,role:User.role},
        process.env.access_Token,
        {expiresIn:"20s"}
    )
}




module.exports={accessToken,refreshToken,newAccessToken};