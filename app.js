const dotenv=require("dotenv");
dotenv.config();
const express=require("express");
const connectToDB=require("./db/db")
connectToDB();
const videoRoutes=require("./routes/video.route");
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/video",videoRoutes);
module.exports=app;
