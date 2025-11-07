// import React, { useRef, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// function RecordVideo() {
//   const [recording, setRecording] = useState(false);
//   const [videoURL, setVideoURL] = useState("");
//   const [timer, setTimer] = useState(0);
//   const [error, setError] = useState("");
//   const mediaRecorderRef = useRef(null);
//   const videoRef = useRef(null);
//   const timerRef = useRef(null);
//   const navigate = useNavigate();
//   let chunks = [];

//   const startRecording = async () => {
//     setError("");
//     setVideoURL("");
//     setTimer(0);

//     const stream = await navigator.mediaDevices.getUserMedia({
//       video: true,
//       audio: true,
//     });

//     videoRef.current.srcObject = stream;

//     const recorder = new MediaRecorder(stream);
//     mediaRecorderRef.current = recorder;

//     chunks = [];

//     recorder.ondataavailable = (e) => chunks.push(e.data);

//     recorder.onstop = () => {
//       const blob = new Blob(chunks, { type: "video/webm" });
//       setVideoURL(URL.createObjectURL(blob));

//       // stop camera
//       stream.getTracks().forEach((t) => t.stop());
//     };

//     recorder.start();
//     setRecording(true);

//     // TIMER STARTS
//     timerRef.current = setInterval(() => {
//       setTimer((prev) => {
//         if (prev + 1 >= 90) {
//           // Auto-stop at 90 seconds
//           stopRecording();
//           setError("⚠️ Recording stopped automatically (90 sec limit reached)");
//           return 90;
//         }
//         return prev + 1;
//       });
//     }, 1000);
//   };

//   const stopRecording = () => {
//     if (mediaRecorderRef.current && recording) {
//       mediaRecorderRef.current.stop();
//       setRecording(false);
//       clearInterval(timerRef.current);
//     }
//   };

//   const handleSubmit = () => {
//     if (!videoURL) {
//       setError("⚠️ Please record a video before proceeding.");
//       return;
//     }

//     if (timer > 90) {
//       setError("❌ Video duration exceeded 90 seconds.");
//       return;
//     }

//     navigate("/review");
//   };

//   return (
//     <div
//       className="container d-flex flex-column justify-content-center align-items-center py-4"
//       style={{ minHeight: "85vh", maxWidth: "750px" }}
//     >
//       <h3 className="mb-2 text-center">🎥 Record Your Introduction</h3>
//       <p className="text-muted small">
//         Talk briefly about yourself, your interest in the position, your experience,
//         and your long-term goals (max 90 seconds).
//       </p>

//       {error && (
//         <div className="alert alert-warning py-2 w-100 text-center">{error}</div>
//       )}

//       <div
//         className="border p-3 mb-4 shadow-sm bg-light w-100"
//         style={{ borderRadius: "12px" }}
//       >
//         <video
//           ref={videoRef}
//           autoPlay
//           muted
//           style={{ width: "100%", borderRadius: "10px", background: "#000" }}
//         ></video>
//       </div>

//       <h5 className="mb-3">⏱️ Time: {timer}s</h5>

//       <div className="d-flex justify-content-center gap-4 mb-4">
//         {!recording && (
//           <button className="btn btn-success px-4" onClick={startRecording}>
//             ▶️ Start
//           </button>
//         )}

//         {recording && (
//           <button className="btn btn-danger px-4" onClick={stopRecording}>
//             ⏹️ Stop
//           </button>
//         )}
//       </div>

//       {videoURL && (
//         <div
//           className="shadow-sm mb-4 w-100 p-2 bg-white"
//           style={{ borderRadius: "10px" }}
//         >
//           <h6 className="text-center mb-2">🎬 Preview</h6>
//           <video
//             src={videoURL}
//             controls
//             style={{ width: "100%", borderRadius: "10px", background: "#000" }}
//           ></video>
//         </div>
//       )}

//       <button className="btn btn-primary px-5" onClick={handleSubmit}>
//         Next ➡️
//       </button>
//     </div>
//   );
// }

// export default RecordVideo;


import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RecordVideo() {
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState("");
  const [videoBlob, setVideoBlob] = useState(null);
  const [timer, setTimer] = useState(0);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const mediaRecorderRef = useRef(null);
  const videoRef = useRef(null);
  const timerRef = useRef(null);

  const navigate = useNavigate();
  let chunks = [];

  const startRecording = async () => {
    setError("");
    setTimer(0);
    setVideoURL("");

    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    videoRef.current.srcObject = stream;

    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;
    chunks = [];

    recorder.ondataavailable = (e) => chunks.push(e.data);

    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      setVideoBlob(blob); // save blob for backend upload

      setVideoURL(URL.createObjectURL(blob));

      // stop camera
      stream.getTracks().forEach((t) => t.stop());
    };

    recorder.start();
    setRecording(true);

    // TIMER
    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev + 1 >= 90) {
          stopRecording();
          setError("⚠️ Auto-stopped: maximum 90 seconds reached");
          return 90;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
    clearInterval(timerRef.current);
  };

  const uploadVideoToServer = async () => {
    if (!videoBlob) {
      setError("❗ Please record a video first.");
      return;
    }

    const candidateId = localStorage.getItem("candidateId");
    if (!candidateId) {
      setError("❗ Candidate ID not found. Please fill form again.");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("video", videoBlob, "recording.webm");

      const res = await axios.post(
        `http://localhost:8080/api/video/upload/${candidateId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setUploading(false);

      if (res.status === 200) {
        navigate("/review");
      }
    } catch (err) {
      setUploading(false);
      setError("❗ Failed to upload video. Try again.");
      console.log(err);
    }
  };

  const handleSubmit = () => {
    uploadVideoToServer();
  };

  return (
    <div className="container py-4 text-center" style={{ maxWidth: "700px" }}>
      <h3 className="mb-2">🎥 Record Your Introduction</h3>
      <p className="text-muted small">
        Max duration: <b>90 seconds</b>
      </p>

      {error && <div className="alert alert-warning">{error}</div>}

      <div
        className="border p-3 shadow-sm bg-light w-100 mb-3"
        style={{ borderRadius: "12px" }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          style={{
            width: "100%",
            background: "#000",
            borderRadius: "10px",
            maxHeight: "350px",
          }}
        ></video>
      </div>

      <h5 className="mb-3">⏱ {timer}s</h5>

      <div className="d-flex justify-content-center gap-3 mb-4">
        {!recording && (
          <button className="btn btn-success px-4" onClick={startRecording}>
            ▶️ Start
          </button>
        )}
        {recording && (
          <button className="btn btn-danger px-4" onClick={stopRecording}>
            ⏹ Stop
          </button>
        )}
      </div>

      {videoURL && (
        <div className="shadow-sm p-2 bg-white rounded mb-3">
          <h6>🎬 Preview:</h6>
          <video
            src={videoURL}
            controls
            style={{ width: "100%", borderRadius: "10px", background: "#000" }}
          ></video>
        </div>
      )}

      <button
        className="btn btn-primary px-5 py-2"
        onClick={handleSubmit}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : "Next ➡️"}
      </button>
    </div>
  );
}

export default RecordVideo;
