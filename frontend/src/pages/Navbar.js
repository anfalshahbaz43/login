import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav style={{ padding: "10px 20px", backgroundColor: "#333", color: "#fff" }}>
      <h3 style={{ display: "inline", marginRight: "20px" }}>My App</h3>
      {token ? (
        <>
          <Link to="/home" style={{ marginRight: "10px", color: "#fff" }}>Home</Link>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginRight: "10px", color: "#fff" }}>Login</Link>
          <Link to="/register" style={{ color: "#fff" }}>Register</Link>
        </>
      )}
    </nav>
  );
}
