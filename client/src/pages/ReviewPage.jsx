// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// function ReviewPage({ candidateData }) {
//   // Mock data for now until we connect backend
//   const mockData = {
//     name: "Prasad Kadam",
//     email: "prasad@example.com",
//     phone: "9876543210",
//     resumeUrl: "/sample_resume.pdf",
//     videoUrl: "/sample_video.webm",
//   };

//   const data = candidateData || mockData;

//   const handleFinalSubmit = () => {
//     alert("✅ Application Submitted Successfully!\nWe will contact you soon.");
//   };

//   return (
// <div className="container py-4" style={{ maxWidth: "700px" }}>
//   <h3 className="text-center mb-4">🧾 Review Your Application</h3>

//   <div className="card shadow-sm mb-3 p-3">
//     <h5>👤 Personal Info</h5>
//     <hr />
//     <p><b>Name:</b> Prasad Kadam</p>
//     <p><b>Position:</b> Frontend Developer</p>
//   </div>

//   <div className="card shadow-sm mb-3 p-3">
//     <h5>📄 Resume Preview</h5>
//     <iframe src="/sample_resume.pdf" title="Resume" style={{ width: "100%", height: "300px" }}></iframe>
//   </div>

//   <div className="card shadow-sm mb-3 p-3">
//     <h5>🎥 Video Preview</h5>
//     <video src="/sample_video.webm" controls style={{ width: "100%" }}></video>
//   </div>

//   <div className="text-center">
//     <button className="btn btn-success px-5">✅ Submit</button>
//   </div>
// </div>

//   );
// }

// export default ReviewPage;




import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function ReviewPage() {
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);

  const candidateId = localStorage.getItem("candidateId");

  useEffect(() => {
    const fetchCandidateData = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/candidate/${candidateId}`
        );

        setCandidate(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchCandidateData();
  }, [candidateId]);

  const handleFinalSubmit = () => {
    alert("✅ Application Submitted Successfully!\nWe will contact you soon.");
  };

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  if (!candidate) {
    return (
      <div className="text-center mt-5 text-danger">
        ❌ Error loading candidate details.
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: "700px" }}>
      <h3 className="text-center mb-4">🧾 Review Your Application</h3>

      {/* Personal Info */}
      <div className="card shadow-sm mb-3 p-3">
        <h5>👤 Personal Information</h5>
        <hr/>
        <p>
          <b>First Name:</b> {candidate.firstName}
        </p>
        <p>
          <b>Last Name:</b> {candidate.lastName}
        </p>
        <p>
          <b>Position Applied For:</b> {candidate.position}
        </p>
        <p>
          <b>Current Position:</b> {candidate.currentPosition}
        </p>
        <p>
          <b>Experience:</b> {candidate.experience} years
        </p>
      </div>

      {/* Resume Preview */}
      <div className="card shadow-sm mb-3 p-3">
        <h5>📄 Resume Preview</h5>
        <iframe
          src={`http://localhost:8080/uploads/resumes/${candidate.resumeFile}`}
          title="Resume"
          style={{ width: "100%", height: "300px", borderRadius: "8px" }}
        ></iframe>

        <a
          className="btn btn-link mt-2"
          href={`http://localhost:8080/uploads/resumes/${candidate.resumeFile}`}
          download
        >
          ⬇️ Download Resume
        </a>
      </div>

      {/* Video Preview */}
      <div className="card shadow-sm mb-3 p-3">
        <h5>🎥 Video Preview</h5>
        {candidate.videoFile ? (
          <video
            src={`http://localhost:8080/api/video/stream/${candidate.videoFile}`}
            controls
            style={{ width: "100%", borderRadius: "10px" }}
          ></video>
        ) : (
          <p className="text-muted">No video uploaded yet.</p>
        )}
      </div>

      <div className="text-center">
        <button className="btn btn-success px-5" onClick={handleFinalSubmit}>
          ✅ Submit Application
        </button>
      </div>
    </div>
  );
}

export default ReviewPage;
