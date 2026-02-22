const Users = require("../Models/User.model");
const userSchema = require("../Utils/joi");
const accessToken = require("../Utils/jwt");
const {hashPassword,confirmHash} = require("../Utils/passwordHash");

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

        //-----respond if success---
        return res.status(200).json({Token,message:"Login successfull"});

    }catch(err){
        return res.json({
            error:err.message
        })
    }
}








module.exports = {register,login};