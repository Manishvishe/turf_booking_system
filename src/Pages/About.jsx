import React from "react";
import "../CSS/About.css";

function About() {
  return (
    <div className="about">

      {/* Page Title */}
      <section className="about-hero">
        <h1>About Champion's Turf</h1>
        <p>Your Ultimate Destination for Sports and Fitness</p>
      </section>

      {/* About Description */}
      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          Champion's Turf is a modern sports facility designed for sports lovers
          who want a professional and well-maintained ground to enjoy their
          favorite games. Our platform allows players to easily book turf slots
          online for various sports activities.
        </p>

        <p>
          Whether you want to play cricket with friends, organize a football
          match, or practice badminton, Champion's Turf provides high-quality
          grounds with an easy online booking system.
        </p>
      </section>

      {/* Mission Vision */}
      <section className="mission">
        <div className="mission-box">
          <h3>Our Mission</h3>
          <p>
            To provide a convenient and affordable platform where sports
            enthusiasts can easily book turf grounds and enjoy their favorite
            games.
          </p>
        </div>

        <div className="mission-box">
          <h3>Our Vision</h3>
          <p>
            To become the most trusted online turf booking platform by offering
            high-quality facilities and seamless booking experience.
          </p>
        </div>
      </section>

      {/* Facilities */}
      <section className="facilities">
        <h2>Our Facilities</h2>
        <ul>
          <li>✔ Professional Turf Ground</li>
          <li>✔ Night Flood Lights</li>
          <li>✔ Online Slot Booking</li>
          <li>✔ Changing Rooms</li>
          <li>✔ Parking Facility</li>
        </ul>
      </section>

    </div>
  );
}

export default About;