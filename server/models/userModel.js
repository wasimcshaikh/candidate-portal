import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  positionApplied: String,
  currentPosition: String,
  experience: Number,
  resumeFileName: String, // just to store the file name for now
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("User", userSchema);

export default User;
