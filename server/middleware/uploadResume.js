// import multer from "multer";
// import path from "path";

// // storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/resumes");
//   },
//   filename: (req, file, cb) => {
//     const fileName = Date.now() + "-" + file.originalname;
//     cb(null, fileName);
//   }
// });

// // filter
// const fileFilter = (req, file, cb) => {
//   if (file.mimetype === "application/pdf") cb(null, true);
//   else cb(new Error("Only PDF allowed"), false);
// };

// // config
// const uploadResume = multer({
//   storage,
//   limits: { fileSize: 5 * 1024 * 1024 },
//   fileFilter
// });

// export default uploadResume;



import multer from "multer";
import path from "path";

// storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/resumes");
  },
  filename: (req, file, cb) => {
    const fileName = Date.now() + "-" + file.originalname;
    cb(null, fileName);
  }
});

// filter
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF allowed"), false);
  }
};

// multer config
const uploadResume = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter
});

export default uploadResume;
