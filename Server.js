require("dotenv").config();
const express = require("express");
const connectdb = require("./Config/db");
const authRoutes = require("./Routes/authRoutes")
const app = express();
const PORT = 2000;

connectdb();
app.use(express.json());

app.use('/',authRoutes);


app.listen(PORT,()=>{
    console.log(`App is running on port ${PORT}`);
});