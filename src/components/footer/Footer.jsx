import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Top Section */}
        <div className="footer-top">
          
          {/* Logo */}
          <div className="footer-logo">
            <Link to="/">
              <img
                src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
                alt="Logo"
              />
            </Link>
          </div>

          {/* Links Grid */}
          <div className="footer-links">

            <div className="footer-column">
              <h2>Resources</h2>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h2>Follow Us</h2>
              <ul>
                <li>
                  <a
                    href="https://github.com/hiteshchoudhary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Github
                  </a>
                </li>
                <li><Link to="/">Discord</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h2>Legal</h2>
              <ul>
                <li><Link to="#">Privacy Policy</Link></li>
                <li><Link to="#">Terms & Conditions</Link></li>
              </ul>
            </div>

          </div>
        </div>

        <hr />

        {/* Bottom Section */}
        <div className="footer-bottom">
          <span>© 2026 Mohit. All Rights Reserved.</span>

          <div className="social-icons">
            <Link to="#">Linkedin</Link>
            <Link to="#">Instagram</Link>
            <Link to="#">Github</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}