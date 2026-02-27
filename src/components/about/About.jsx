import React from "react";
import "./About.css";
import aboutImage from "../../assets/about.png";

export default function About() {
  return (
    <div className="about-section">
      <div className="about-container">
        
        <div className="about-content">
          
          <div className="about-image">
            <img
              src={aboutImage}
              alt="About"
            />
          </div>

          <div className="about-text">
            <h2>
              React development is carried out by passionate developers
            </h2>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Eum omnis voluptatem accusantium nemo perspiciatis delectus
              atque autem.
            </p>

            <p>
              Nobis minus voluptatibus pariatur dignissimos libero quaerat
              iure expedita at? Asperiores nemo possimus nesciunt dicta.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}