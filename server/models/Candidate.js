import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  position: String,
  currentPosition: String,
  experience: Number,
  resumeFile: String,    // file path
  videoFile: String,     // file path (we will update later)
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Candidate", candidateSchema);
