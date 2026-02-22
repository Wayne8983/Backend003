const express = require("express");
const {register,login} = require("../Controllers/authControllers");
const verifyToken = require("../Middlewares/authMiddleware");
const router = express.Router();


router.post('/api/register',register);
router.post('/api/login',login);
router.get('/profile',verifyToken,(req,res)=>{
    res.json({
        message:"Welcome",
        user:req.user
    });
})






module.exports = router;