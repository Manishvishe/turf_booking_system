import React from "react";
import { Link } from "react-router-dom";
import "../CSS/Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Champion's Turf </h1>
          <p>
            Book your favorite turf instantly for Cricket, Football, Kabaddi,
            Badminton, and Hockey at affordable prices!
          </p>

          <Link to="/register">
            <button className="book-btn">Register Now</button>
          </Link>

        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>✔ Easy Online Booking</li>
          <li>✔ Affordable Hourly Prices</li>
          <li>✔ Well-Maintained Turf Grounds</li>
          <li>✔ Multiple Sports Options</li>
          <li>✔ Safe & Secure Payment</li>
        </ul>
      </section>

      {/* Sports Section */}
      <section className="sports">
        <h2>Available Sports</h2>
        <div className="sports-list">
          <div className="sport-card">🏏 Cricket</div>
          <div className="sport-card">⚽ Football</div>
          <div className="sport-card">🤼 Kabaddi</div>
          <div className="sport-card">🏸 Badminton</div>
          <div className="sport-card">🏑 Hockey</div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Ready to Play?</h2>
        <p>Book your slot today and enjoy your game with friends!</p>

        <Link to="/login">
          <button className="book-btn">Book Your Turf</button>
        </Link>
        
      </section>
    </div>
  );
}

export default Home;
