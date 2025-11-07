import express from "express";
import { getGridFSBucket } from "../utils/gridfs.js";
import mongoose from "mongoose";

const router = express.Router();

router.get("/stream/:id", async (req, res) => {
  try {
    const fileId = new mongoose.Types.ObjectId(req.params.id);
    const bucket = getGridFSBucket();

    const downloadStream = bucket.openDownloadStream(fileId);
    downloadStream.pipe(res);

    downloadStream.on("error", () => {
      res.status(404).json({ message: "Video not found" });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
