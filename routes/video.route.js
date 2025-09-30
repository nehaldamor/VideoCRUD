const express=require("express");
const videoController=require("../controllers/video.controller");
const upload=require("../middlewares/upload");
const router=express.Router();

router.post("/add-video",upload.single('video'),videoController.uploadVideo);
router.get("/all-videos",videoController.getAllVideos);
router.delete("/delete-video/:id",videoController.deleteVideo);
router.put("/update-video/:id", upload.single('video'), videoController.updateVideo);
module.exports=router;