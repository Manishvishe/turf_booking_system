import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/Navbar.css";
// import Logo from "../Images/Logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        {/* <img src={Logo} alt="Logo" className="Logo-img" /> */}
        <h2>Champion’s Turf</h2>
      </div>

      {/* Hamburger Icon */}
      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? <span className="close-icon">×</span> : <span className="hamburger-icon">☰</span>}
      </div>

      {/* Links */}
      <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
        <li><Link to="/about" onClick={toggleMenu}>About Us</Link></li>
        <li><Link to="/contact" onClick={toggleMenu}>Contact Us</Link></li>
        <li><Link to="/register" onClick={toggleMenu}>Register</Link></li>
        <li><Link to="/login" onClick={toggleMenu}>Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
