import express from "express";
import multer from "multer";
import path from "path";
import User from "../models/userModel.js";

const router = express.Router();

// --- Multer setup --- //
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // save to 'uploads' folder
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

// file filter (PDF only)
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed!"), false);
  }
};

// upload config
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: fileFilter,
});

// --- Route to handle candidate info + resume upload --- //
router.post("/save-info", upload.single("resume"), async (req, res) => {
  try {
    const { firstName, lastName, positionApplied, currentPosition, experience } = req.body;

    // validation
    if (!firstName || !lastName || !positionApplied || !currentPosition || !experience) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume file is missing" });
    }

    // save to database
    const newUser = new User({
      firstName,
      lastName,
      positionApplied,
      currentPosition,
      experience,
      resumeFileName: req.file.filename,
    });

    await newUser.save();

    res.status(201).json({
      message: "Candidate info & resume uploaded ✅",
      user: newUser,
    });
  } catch (err) {
    console.log("Error saving data:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
