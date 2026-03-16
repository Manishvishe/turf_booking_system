import React from "react";
import { Link } from "react-router-dom";
import "../CSS/Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* 1️⃣ Contact Info */}
        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>
            <FontAwesomeIcon icon={faPhone} />
            <a href="tel:+9325720269">+91 9325720269</a>
          </p>
          <p>
            <FontAwesomeIcon icon={faEnvelope} />{" "}
            <a href="mailto:championsturf@gmail.com">
              championsturf@gmail.com
            </a>
          </p>
          <p>
            <FontAwesomeIcon icon={faMapMarkerAlt} /> Vasind, Maharashtra,
            India
          </p>
        </div>

        {/* 2️⃣ Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* 3️⃣ Turfs */}
        <div className="footer-section">
          <h3>Turfs</h3>
          <ul>
            <li><Link to="/register">Cricket</Link></li>
            <li><Link to="/register">Football</Link></li>
            <li><Link to="/register">Kabaddi</Link></li>
            <li><Link to="/register">Badminton</Link></li>
            <li><Link to="/register">Hockey</Link></li>
          </ul>
        </div>

        {/* 4️⃣ Follow Us */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="footer-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faFacebook} className="footer-icon facebook" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} className="footer-icon instagram" />
            </a>
            <a href="https://wa.me/919325720269" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faWhatsapp} className="footer-icon whatsapp" />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Champion’s Turf. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
