// import express from "express";
// import Candidate from "../models/Candidate.js";
// import uploadVideo from "../middleware/uploadVideo.js";
// import { getGridFSBucket } from "../utils/gridfs.js";

// const router = express.Router();

// // upload video
// router.post("/upload/:id", uploadVideo.single("video"), async (req, res) => {
//   try {
//     const candidateId = req.params.id;

//     if (!req.file) {
//       return res.status(400).json({ message: "Video file missing" });
//     }

//     const bucket = getGridFSBucket();

//     // create upload stream
//     const uploadStream = bucket.openUploadStream(req.file.originalname, {
//       contentType: req.file.mimetype,
//     });

//     uploadStream.end(req.file.buffer);

//     uploadStream.on("finish", async (file) => {
//       // save video ID into candidate record
//       await Candidate.findByIdAndUpdate(candidateId, {
//         videoFile: file._id,
//       });

//       return res.status(200).json({
//         message: "Video uploaded and linked",
//         videoId: file._id,
//         videoUrl: `/api/video/stream/${file._id}`,
//       });
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// export default router;



import express from "express";
import Candidate from "../models/Candidate.js";
import uploadVideo from "../middleware/uploadVideo.js";
import { getGridFSBucket } from "../utils/gridfs.js";

const router = express.Router();

router.post("/upload/:id", uploadVideo.single("video"), async (req, res) => {
  try {
    const candidateId = req.params.id;

    if (!req.file) {
      return res.status(400).json({ message: "Video file missing" });
    }

    const bucket = getGridFSBucket();

    // Create upload stream
    const uploadStream = bucket.openUploadStream(req.file.originalname, {
      contentType: req.file.mimetype,
    });

    uploadStream.end(req.file.buffer);

    uploadStream.on("finish", async () => {
      // ✅ Node 22+ → We must use uploadStream.id (NOT file._id)
      const fileId = uploadStream.id;

      await Candidate.findByIdAndUpdate(candidateId, {
        videoFile: fileId,
      });

      return res.status(200).json({
        message: "Video uploaded successfully",
        videoId: fileId,
        videoUrl: `/api/video/stream/${fileId}`,
      });
    });

    uploadStream.on("error", (err) => {
      console.error("GridFS upload error:", err);
      res.status(500).json({ error: "Failed to upload video" });
    });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
