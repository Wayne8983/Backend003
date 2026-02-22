const joi = require("joi");

const userSchema = joi.object({
    fullName:joi.string().min(4).max(100).required(),
    email:joi.string().email().required(),
    password:joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
});





module.exports=userSchema;