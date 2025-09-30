const mongoose=require("mongoose");

function connectToDB(){
    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("mongo connected");
    })
    .catch((err)=>{
        console.log("error while connecting to mongo",err);
    })
}

module.exports=connectToDB;