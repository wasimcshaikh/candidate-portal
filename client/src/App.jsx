import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import InfoForm from "./pages/InfoForm";
import RecordVideo from "./pages/RecordVideo";
import ReviewPage from "./pages/ReviewPage";
import NavbarComp from "./components/NavbarComp";
import "./App.css"
function App() {
  return (
    <BrowserRouter>
      <NavbarComp />
      <Routes>
        <Route path="/" element={<InfoForm />} />
        <Route path="/video" element={<RecordVideo />} />
        <Route path="/review" element={<ReviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
