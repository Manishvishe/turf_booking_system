import React from "react";
import "../CSS/ContactUs.css";
import {
  IoLocationOutline,
  IoMailOutline,
  IoCallOutline,
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoWhatsapp,
} from "react-icons/io5";

const ContactUsWithMap = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Redirect to same page with ?message=sent and refresh
    window.location.href = window.location.pathname + "?message=sent";
  };

  return (
    <div className="contactUs">
      <div className="title">
        <h3>Contact Us</h3>
      </div>
      <div className="box">
        {/* Form Section */}
        <div className="contact form">
          <h3>Send a Message</h3>
          <form onSubmit={handleSubmit}>
            <div className="formBox">
              <div className="row50">
                <div className="inputBox">
                  <span>First Name</span>
                  <input
                    type="text"
                    placeholder="Enter Your First Name..."
                    required
                  />
                </div>
                <div className="inputBox">
                  <span>Last Name</span>
                  <input type="text" placeholder="Enter Your Last Name..." />
                </div>
              </div>

              <div className="row50">
                <div className="inputBox">
                  <span>Email</span>
                  <input
                    type="email"
                    placeholder="Enter Your Email..."
                    required
                  />
                </div>
                <div className="inputBox">
                  <span>Mobile Number</span>
                  <input
                    type="text"
                    placeholder="Enter Your Mobile Number..."
                    required
                  />
                </div>
              </div>

              <div className="row100">
                <div className="inputBox">
                  <span>Message</span>
                  <textarea
                    placeholder="Write Your Message here..."
                    required
                  ></textarea>
                </div>
              </div>

              <div className="row100">
                <div className="inputBox">
                  <button type="submit">Send Message</button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Contact Info Section */}
        <div className="contact info">
          <h3>Contact Info</h3>
          <div className="infoBox">
            <div>
              <span>
                <IoLocationOutline />
              </span>
              <p>Vasind, Maharashtra, India.</p>
            </div>
            <div>
              <span>
                <IoMailOutline />
              </span>
            <a href="mailto:championsturf@gmail.com">
              championsturf@gmail.com
            </a>
            </div>
            <div>
              <span>
                <IoCallOutline />
              </span>
              <a href="tel:+919325720269">+91 9325720269</a>
            </div>
            <div>
              <span>
                <IoCallOutline />
              </span>
              <a href="tel:+919011139354">+91 9011139354</a>
            </div>
            <ul className="links">
              <li>
                <button aria-label="Facebook">
                  <IoLogoFacebook />
                </button>
              </li>
              <li>
                <button aria-label="Instagram">
                  <IoLogoInstagram />
                </button>
              </li>
              <li>
                <button
                  aria-label="WhatsApp"
                  onClick={() =>
                    window.open("https://wa.me/919325720269", "_blank")
                  }
                >
                  <IoLogoWhatsapp />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Google Map Section */}
        <div className="contact map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.094291096617!2d73.26502257551866!3d19.40833153186592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be79b2fc71d794b%3A0xc99e064ccba96a59!2sSavarkar%20Nagar%2C%20Malbari%20Nager%2C%20Vasind%2C%20Maharashtra%20421601!5e0!3m2!1sen!2sin!4v1719221615348!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUsWithMap;
