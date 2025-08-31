import React from "react";
import "./About.css";
import CardOne from "../assets/card1.jpg"
import CardTwo from "../assets/card2.jpg"

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left - Images */}
        <div className="about-images">
          <img
            src={CardOne} // replace with your image path
            alt="Car Detailing 1"
            className="about-img"
          />
          <img
            src={CardTwo} // replace with your image path
            alt="Car Detailing 2"
            className="about-img"
          />
        </div>

        {/* Right - Text */}
        <div className="about-content">
          <p className="about-subtitle">LEARN MORE ABOUT US</p>
          <h2>
            What you’ll get at <span>XXXXX XXXX</span>
          </h2>
          <p className="about-desc">
            Detailing daddy was conceived through a basic eye for car
            flawlessness. With this, the limits of detailing are regularly
            pushed when looking for the purest finish.
          </p>

          <div className="about-features">
            <ul>
              <li><i className="fas fa-check"></i> Professional Team</li>
              <li><i className="fas fa-check"></i> Quick Support on Call</li>
            </ul>
            <ul>
              <li><i className="fas fa-check"></i> Detailing Shop</li>
              <li><i className="fas fa-check"></i> Money Back Guarantee</li>
            </ul>
          </div>

          <button className="about-btn">LEARN MORE ABOUT US →</button>
        </div>
      </div>
    </section>
  );
};

export default About;
