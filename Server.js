require("dotenv").config();
const express = require("express");
const connectdb = require("./Config/db");
const authRoutes = require("./Routes/authRoutes");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 2000;

connectdb();
app.use(express.json());
app.use(cookieParser());

app.use('/',authRoutes);


app.listen(PORT,()=>{
    console.log(`App is running on port ${PORT}`);
});