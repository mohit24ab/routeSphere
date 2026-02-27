import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-section">
      <div className="contact-container">
        
        <div className="contact-grid">
          
          {/* Left Info Section */}
          <div className="contact-info">
            <h1>Get in touch:</h1>
            <p>Fill in the form to start a conversation</p>

            <div className="info-item">
              <span>📍</span>
              <div>Acme Inc, Street, State, Postal Code</div>
            </div>

            <div className="info-item">
              <span>📞</span>
              <div>+44 1234567890</div>
            </div>

            <div className="info-item">
              <span>✉️</span>
              <div>info@acme.org</div>
            </div>
          </div>

          {/* Right Form Section */}
          <form className="contact-form">
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email" />
            <input type="tel" placeholder="Telephone Number" />

            <button type="submit">Submit</button>
          </form>

        </div>
      </div>
    </div>
  );
}