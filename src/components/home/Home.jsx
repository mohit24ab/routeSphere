import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import heroImage from "../../assets/hero.png";
import remoteImage from "../../assets/remote.png";

export default function Home() {
  return (
    <div className="home-container">
      
      <section className="hero">

        <div className="hero-content">
          <h2>
            Download Now
            <span>Lorem Ipsum</span>
          </h2>

          <Link className="download-btn" to="/">
            Download Now
          </Link>
        </div>

        <div className="hero-image">
          <img
            src={heroImage}
            alt="Remote"
          />
        </div>

      </section>

      <section className="second-section">
        <img
          src={remoteImage}
          alt="Remote2"
        />
      </section>

      <h1 className="bottom-heading">Lorem Ipsum Yojo</h1>

    </div>
  );
}