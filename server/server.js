// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";
// import candidateRoutes from "./routes/candidateRoutes.js";
// import videoRoutes from "./routes/videoRoutes.js";
// import videoStream from "./routes/videoStream.js";

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static("uploads"));
// app.use("/api/video", videoRoutes);
// app.use("/api/video", videoStream);
// // routes
// app.use("/api/candidate", candidateRoutes);

// mongoose
//   .connect("mongodb://127.0.0.1:27017/candidatePortal")
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log("DB error:", err));

// app.listen(8080, () => console.log("Server running on 8080"));



import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import candidateRoutes from "./routes/candidateRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import videoStream from "./routes/videoStream.js";

const app = express();

app.use(cors());
app.use(express.json());

// ✅ REQUIRED for Multer + FormData (Fixes req.body empty issue)
app.use(express.urlencoded({ extended: true }));

// ✅ Serve uploaded resume files
app.use("/uploads", express.static("uploads"));

// ✅ Video upload + stream routes
app.use("/api/video", videoRoutes);
app.use("/api/video", videoStream);

// ✅ Candidate routes (save + get by ID)
app.use("/api/candidate", candidateRoutes);

// ✅ Connect MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/candidatePortal")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB error:", err));

// ✅ Start server
app.listen(8080, () => console.log("Server running on 8080"));
