// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { useNavigate } from "react-router-dom";

// function InfoForm() {
//   let navigate= useNavigate()
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     positionApplied: "",
//     currentPosition: "",
//     experience: "",
//   });

//   const [resume, setResume] = useState(null);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file && file.type !== "application/pdf") {
//       setError("Only PDF files are allowed!");
//       setResume(null);
//     } else if (file && file.size > 5 * 1024 * 1024) {
//       setError("File must be ≤ 5MB!");
//       setResume(null);
//     } else {
//       setError("");
//       setResume(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.firstName || !formData.lastName || !formData.positionApplied || !formData.currentPosition || !formData.experience) {
//       setError("All fields are required!");
//       return;
//     }

//     if (!resume) {
//       setError("Please upload a valid PDF resume!");
//       return;
//     }

//     try {
//       const formDataToSend = new FormData();
//       for (const key in formData) {
//         formDataToSend.append(key, formData[key]);
//       }
//       formDataToSend.append("resume", resume);

//       const res = await fetch("http://localhost:8080/api/save-info", {
//         method: "POST",
//         body: formDataToSend,
//       });

//       const result = await res.json();

//       if (res.ok) {
//         setMessage("Data uploaded successfully ✅");
//         setError("");
//         console.log("Server Response:", result);
//         navigate("/video");
//       } else {
//         setError(result.message || "Something went wrong!");
//       }
//     } catch (err) {
//       setError("Error uploading data!");
//     }
//   };

//   return (
//     <div className="container mt-4" style={{ maxWidth: "600px" }}>
//       <h3 className="mb-3 text-center">Candidate Information</h3>

//       {error && <div className="alert alert-danger">{error}</div>}
//       {message && <div className="alert alert-success">{message}</div>}

//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label>First Name</label>
//           <input
//             type="text"
//             className="form-control"
//             name="firstName"
//             value={formData.firstName}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label>Last Name</label>
//           <input
//             type="text"
//             className="form-control"
//             name="lastName"
//             value={formData.lastName}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label>Position Applied For</label>
//           <input
//             type="text"
//             className="form-control"
//             name="positionApplied"
//             value={formData.positionApplied}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label>Current Position</label>
//           <input
//             type="text"
//             className="form-control"
//             name="currentPosition"
//             value={formData.currentPosition}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label>Experience (in years)</label>
//           <input
//             type="number"
//             className="form-control"
//             name="experience"
//             value={formData.experience}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label>Upload Resume (PDF, ≤ 5MB)</label>
//           <input
//             type="file"
//             className="form-control"
//             onChange={handleFileChange}
//             accept="application/pdf"
//           />
//         </div>

//         <button className="btn btn-primary w-100">Next ➡️</button>
//       </form>
//     </div>
//   );
// }

// export default InfoForm;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

function InfoForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    position: "",
    currentPosition: "",
    experience: "",
    resume: null,
  });
  const [message, setMessage] = useState("");
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   if (
  //     !formData.firstName ||
  //     !formData.lastName ||
  //     !formData.position ||
  //     !formData.currentPosition ||
  //     !formData.experience ||
  //     !formData.resume
  //   ) {
  //     setError("⚠️ Please fill out all fields before moving ahead.");
  //     return;
  //   }

  //   if (formData.resume.type !== "application/pdf") {
  //     setError("📎 Only PDF resumes are allowed!");
  //     return;
  //   }

  //   if (formData.resume.size > 5 * 1024 * 1024) {
  //     setError("❌ File size should not exceed 5MB.");
  //     return;
  //   }

  //   setError("");
  //   navigate("/video");
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const formDataToSend = new FormData();

      for (const key in formData) {
        formDataToSend.append(key, formData[key]);
      }
      formDataToSend.append("resume", resume);

      const response = await axios.post(
        "http://localhost:8080/api/candidate/save",
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.data.id) {
        // ✅ Store candidate ID for next page
        localStorage.setItem("candidateId", response.data.id);
      }

      // ✅ Move to the video page
      navigate("/video");
    } catch (err) {
      setError("Something went wrong! Check all fields again.");
      console.log(err);
    }
  };

  return (
    <div
  style={{
    minHeight: "90vh",
    width: "100%",
    background: "#f2f6ff",
    padding: "40px 60px",
  }}
>
  <h2
    className="text-center mb-5"
    style={{ fontWeight: "700", color: "#1a3d8f" }}
  >
    🧾 Candidate Information
  </h2>

  {/* ✅ FULL WIDTH WRAPPER (NO MAX WIDTH) */}
  <div
    className="p-4 shadow-lg"
    style={{
      width: "100%",
      borderRadius: "14px",
      background: "#ffffff",
    }}
  >
    <form onSubmit={handleSubmit}>
      
      {/* ✅ TWO FULL-WIDTH COLUMNS */}
      <div className="row g-4">

        {/* LEFT COLUMN - stretches 50% of screen */}
        <div className="col-md-6">

          <div className="mb-4">
            <label className="form-label fw-semibold">First Name</label>
            <input
              type="text"
              name="firstName"
              className="form-control form-control-lg"
              placeholder="Enter first name"
              onChange={handleChange}
              style={{ borderRadius: "10px" }}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Last Name</label>
            <input
              type="text"
              name="lastName"
              className="form-control form-control-lg"
              placeholder="Enter last name"
              onChange={handleChange}
              style={{ borderRadius: "10px" }}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Experience (Years)</label>
            <input
              type="number"
              name="experience"
              className="form-control form-control-lg"
              placeholder="0, 1, 2…"
              onChange={handleChange}
              style={{ borderRadius: "10px" }}
            />
          </div>

        </div>

        {/* RIGHT COLUMN - stretches 50% of screen */}
        <div className="col-md-6">

          <div className="mb-4">
            <label className="form-label fw-semibold">Position Applied For</label>
            <input
              type="text"
              name="position"
              className="form-control form-control-lg"
              placeholder="e.g. Frontend Developer"
              onChange={handleChange}
              style={{ borderRadius: "10px" }}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Current Position</label>
            <input
              type="text"
              name="currentPosition"
              className="form-control form-control-lg"
              placeholder="e.g. Intern at ABC"
              onChange={handleChange}
              style={{ borderRadius: "10px" }}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Upload Resume (PDF ≤ 5MB)</label>
            <input
              type="file"
              name="resume"
              accept="application/pdf"
              className="form-control form-control-lg"
              onChange={handleChange}
              style={{ borderRadius: "10px" }}
            />
          </div>

        </div>
      </div>

      {error && (
        <div className="alert alert-warning text-center mt-3">{error}</div>
      )}

      <div className="text-center mt-4">
        <button
          type="submit"
          className="btn btn-primary px-5 py-2"
          style={{
            fontWeight: "600",
            fontSize: "18px",
            borderRadius: "12px",
            background: "#1a3d8f",
          }}
        >
          Next ➡️
        </button>
      </div>
    </form>
  </div>
</div>

  );
}

export default InfoForm;
