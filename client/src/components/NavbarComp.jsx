import React from "react";
import { Link, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function NavbarComp() {
  const location = useLocation();

  const currentPath = location.pathname;

  const getActiveClass = (path) =>
    currentPath === path ? "text-primary fw-bold" : "text-dark";

  return (
    <nav
      className="navbar navbar-light bg-light shadow-sm"
      style={{ padding: "0.6rem 1rem", height : "10vh" }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <span className="navbar-brand mb-0 h5">
          🎓 Candidate Portal
        </span>

        <div className="d-flex gap-3">
          <Link className={getActiveClass("/")} to="/">
            🧾 Info
          </Link>
          <Link className={getActiveClass("/video")} to="/video">
            🎥 Record
          </Link>
          <Link className={getActiveClass("/review")} to="/review">
            ✅ Review
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavbarComp;
