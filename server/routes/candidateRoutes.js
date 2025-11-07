// import express from "express";
// import Candidate from "../models/Candidate.js";
// import uploadResume from "../middleware/uploadResume.js";

// const router = express.Router();

// // save candidate info + resume
// router.post("/save", uploadResume.single("resume"), async (req, res) => {
//   try {
//     const data = req.body;

//     if (!req.file) {
//       return res.status(400).json({ message: "Resume missing" });
//     }

//     const candidate = new Candidate({
//       ...data,
//       resumeFile: req.file.filename,
//     });

//     await candidate.save();

//     res.status(201).json({
//       message: "Candidate saved",
//       id: candidate._id,
//     });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// export default router;



import express from "express";
import Candidate from "../models/Candidate.js";
import uploadResume from "../middleware/uploadResume.js";

const router = express.Router();

// ✅ Save candidate info + resume
router.post("/save", uploadResume.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume missing" });
    }

    const { firstName, lastName, position, currentPosition, experience } = req.body;

    // ✅ Validate fields
    if (!firstName || !lastName || !position || !currentPosition || !experience) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const candidate = new Candidate({
      firstName,
      lastName,
      position,
      currentPosition,
      experience: Number(experience),
      resumeFile: req.file.filename,
    });

    await candidate.save();

    res.status(201).json({
      message: "Candidate saved",
      id: candidate._id,
    });
  } catch (err) {
    console.log("Save error:", err);
    res.status(500).json({ error: err.message });
  }
});


// ✅ GET candidate info (used in ReviewPage)
router.get("/:id", async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    res.status(200).json(candidate);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
