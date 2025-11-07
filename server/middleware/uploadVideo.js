import multer from "multer";

// store file in memory temporarily
const storage = multer.memoryStorage();

const uploadVideo = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB max
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "video/webm" || file.mimetype === "video/mp4") {
      cb(null, true);
    } else {
      cb(new Error("Invalid video format"), false);
    }
  },
});

export default uploadVideo;
