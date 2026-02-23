const Users = require("../Models/User.model");
const userSchema = require("../Utils/joi");
const {accessToken,refreshToken, newAccessToken} = require("../Utils/jwt");
const {hashPassword,confirmHash} = require("../Utils/passwordHash");
const jwt = require("jsonwebtoken")

const register = async(req,res)=>{
    try{
        const {fullName,email,password}=req.body;

        //Validate entries Using joi validation imported from /Utils/joi.js
        const {error} = userSchema.validate(req.body);
        if(error){
            res.status(400).json({
                error:error.details[0].message
            });
        }
        //-----Check if email already exists-----
        const User = await Users.findOne({email});
        if(User){
            return res.status(409).json({message:"User already exists"});
        }
        //---Hash Password using bcrypt imported from /Utils/passwordHash---
        const hash = await hashPassword(password);


        //-------Create the User-------
        await Users.create({
            fullName,
            email,
            password:hash,
            role:"Admin"
        });


        //---return response when the user gets registered---
        return res.status(201).json({
            message:"User Registered Successfully"
        });

    }catch(err){
        return res.json({
            error:err.message
        });
    }
};

const login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email||!password){
            return res.status(400).json({
                message:"All fields are required!"
            });
        }
        const User = await Users.findOne({email});
        if(!User){
            return res.status(404).json({message:"Invalid credentials"});
        }
        const isMatch = await confirmHash(password,User.password);
        if(!isMatch){
            return res.status(401).json({
                message:"Invalid credentials"
            });
        }

        //-----lets create a session using jwt tokens---------
        const Token = await accessToken(User);
        const refresh = await refreshToken(User);

        //-----Save the refresh token to the field refreshToken in the users details
        User.refreshToken = refresh;
        await User.save();

        //-------Create a cookie to store refresh Token-----
        res.cookie("refreshToken",refresh,{
            httpOnly:true,
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        });

        //-----respond if success---
        return res.status(200).json({Token,message:"Login successfull"});

    }catch(err){
        return res.json({
            error:err.message
        })
    }
};

const handleRefresh = async(req,res)=>{
    try{
        const token = req.cookies?.refreshToken;
        if(!token){
            return res.status(403).json({
                message:"Invalid token"
            });

        }
        const decoded =  jwt.verify(token,process.env.refresh_Token);
        const User = await Users.findById(decoded.id);

        if(!User ||User.refreshToken !==token){
            return res.sendStatus(403);
        }
        
        const newToken = await newAccessToken(User);

        return res.status(200).json({newToken});
    }catch(err){
        return res.json({
            error:err.message
        })
    }

};



const logout =async(req,res)=>{
    try{
        const token =req.cookies?.refreshToken;
        if(token){
            const User = await Users.findOne({refreshToken:token});
            if(User){
                User.refreshToken=null;
                await User.save();
            }
        }
        res.clearCookie("refreshToken",{
            httpOnly:true,
            sameSite:"strict",
            secure:false
        });
        return res.status(200).json({
            message:"Logout successful"
        });        
    }catch(err){
        return res.json({
            error:err.message
        });
    }

};












module.exports = {register,login,handleRefresh,logout};