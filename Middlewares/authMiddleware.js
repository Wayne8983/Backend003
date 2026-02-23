const jwt = require("jsonwebtoken");

const verifyToken = async(req,res,next)=>{
    try{
        const bearer = req.headers?.authorization;
        if(!bearer){
            return res.status(401).json({
                message:"Invalid Token"
            });
        }
        const token = await bearer.split(" ")[1];

        const decoded = jwt.verify(token,process.env.access_Token);
        req.user = decoded;
        next();        
    }catch(err){
        return res.json({
            error:err.message
        });
    };


};

const authorizeRoles =(...roles)=>{
    return (req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({message:"You are not allowed here"});
        }
        next();
    }
};




module.exports = {verifyToken,authorizeRoles};