// HeroSection.jsx
import React from "react";
import "./Hero.css";
import Video from "../assets/VID-20250831-WA0008.mp4"

const Hero = () => {
  return (
    <section className="hero">
    <video className="hero-video" autoPlay loop muted>
        <source src={Video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="subtitle">AUTOCAR SALON & DETAILING</p>
          <h1>
            WELCOME TO <br />
            <span className="highlight">XXXXX XXXXX</span>
          </h1>
          <h2>Experience the Art of Automotive Detailing</h2>
          <p className="desc">
            Detailing is our passion we do our best to make your vehicle stands out from the rest. 
            Be sure that your car will receive the best treatment in our garage.
          </p>
          <div className="buttons">
            <button className="btn primary">ABOUT DETAILING DADDY</button>
            <button className="btn outline">DETAILING DADDY NETWORK</button>
          </div>
        </div>

        {/* Social Icons */}
        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-youtube"></i></a>
        </div>

        {/* WhatsApp Floating Icon */}
        <a href="#" className="whatsapp-btn">
          <i className="fab fa-whatsapp"></i>
        </a>
      </div>
    </section>
  );
};

export default Hero;
