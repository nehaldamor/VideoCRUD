const mongoose=require("mongoose");

const videoSchema=new mongoose.Schema({
    title: { type: String, required: true },
  description: { type: String },
  cloudUrl: { type: String, required: true }, 
  public_id: { type: String, required: true }, 
  createdAt: { type: Date, default: Date.now }
})

const videoModel=mongoose.model("Videos",videoSchema);

module.exports=videoModel;