const videoModel=require("../models/videos.model");
const cloudinary=require("../config/cloudinary")
async function uploadVideo(req,res) {
    try{
        if(!req.file) return res.status(400).json({message:"video not uploaded"});
        const {title,description}=req.body;
        const video=await videoModel.create({
            title:title,
            description:description,
            cloudUrl:req.file.path,
            public_id:req.file.filename
        })

        res.status(201).json({message:"file uploaded successfully",video})
    }catch(err){
        console.log(err);
        res.status(500).json({message:"server error"})
    }
}

async function getAllVideos(req, res) {
  try {
    const videos = await videoModel.find().sort({ createdAt: -1 });
    res.status(200).json(videos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

async function deleteVideo(req,res) {
  try{
    const {id}=req.params;
    const video=await videoModel.findById(id);
    if(!video){
      return res.status(400).json({message:"video Not found"})
    }

    await cloudinary.uploader.destroy(video.public_id,{resource_type:"video"});
    await videoModel.findByIdAndDelete(id);

    res.status(200).json({message:"video deleted syccessfully"})


  }catch(err){
    console.log(err);
    res.status(500).json({message:"server error"})
  }
}

async function updateVideo(req, res) {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

   
    const video = await videoModel.findById(id);
    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    let cloudUrl = video.cloudUrl;
    let public_id = video.public_id;
    if (req.file) {
      await cloudinary.uploader.destroy(video.public_id, { resource_type: "video" });
      cloudUrl = req.file.path;
      public_id = req.file.filename;
    }
    video.title = title || video.title;
    video.description = description || video.description;
    video.cloudUrl = cloudUrl;
    video.public_id = public_id;

    await video.save();

    res.status(200).json({
      message: "Video updated successfully",
      video
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports={
    uploadVideo,
    getAllVideos,
    deleteVideo,
    updateVideo
}