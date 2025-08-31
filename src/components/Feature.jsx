import React from "react";
import "./Feature.css";

const features = [
  {
    icon: "fa-file-alt",
    title: "Master Of Detailing",
    desc: "Detailing work requires patience and a meticulous approach."
  },
  {
    icon: "fa-map",
    title: "Network",
    desc: "Detailing Daddy franchise across India can provide numerous opportunities for growth and success."
  },
  {
    icon: "fa-calendar-alt",
    title: "Easy Booking",
    desc: "Booking a car detailing service at our franchise locations across India is now easier than ever."
  },
  {
    icon: "fa-undo",
    title: "Money Guarantee",
    desc: "Detailing Daddy Money Back Guarantee to ensure your complete satisfaction with our services."
  }
];

const Feature = () => {
  return (
    <section className="features">
      <div className="features-container">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <i className={`fas ${feature.icon} feature-icon`}></i>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feature;
