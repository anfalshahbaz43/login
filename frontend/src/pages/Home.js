import React from "react";
import "./Home.css";

export default function Home() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="home-page">
      <h1>Welcome to the Home Page!</h1>

      {/* ✅ Image Slider */}
      <div className="slider">
        <div className="slides">
          <div className="slide fade">
            <img src="/images/slide1.jpg" alt="Slide 1" />
          </div>
          <div className="slide fade">
            <img src="/images/slide2.jpg" alt="Slide 2" />
          </div>
          <div className="slide fade">
            <img src="/images/slide3.jpg" alt="Slide 3" />
          </div>
        </div>
      </div>

      {/* ✅ Cards Section */}
      <div className="cards-container">
        <div className="card">
          <img src="/images/card1.jpg" alt="Card 1" />
          <h3>Card Title 1</h3>
          <p>This is the first card description.</p>
        </div>

        <div className="card">
          <img src="/images/card2.jpg" alt="Card 2" />
          <h3>Card Title 2</h3>
          <p>This is the second card description.</p>
        </div>

        <div className="card">
          <img src="/images/card3.jpg" alt="Card 3" />
          <h3>Card Title 3</h3>
          <p>This is the third card description.</p>
        </div>
      </div>

      {/* ✅ Authentication Section */}
      <div className="auth-section">
        {token ? (
          <>
            <p>You are logged in ✅</p>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <p>
            Please <a href="/login">login</a> to continue.
          </p>
        )}
      </div>
    </div>
  );
}
