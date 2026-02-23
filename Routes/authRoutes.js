const express = require("express");
const {register,login, handleRefresh, logout} = require("../Controllers/authControllers");
const {verifyToken,authorizeRoles} = require("../Middlewares/authMiddleware");
const router = express.Router();


router.post('/api/register',register);
router.post('/api/login',login);
router.post('/refresh',handleRefresh);
router.delete('/logout',logout);
router.get('/profile',verifyToken,(req,res)=>{
    res.json({
        message:"Welcome",
        user:req.user
    });
})
router.get('/admin',verifyToken,authorizeRoles("Admin"),(req,res)=>{
    res.json({message:"Welcome to the admin page"})
})






module.exports = router;