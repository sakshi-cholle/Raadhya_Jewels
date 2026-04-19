import React from "react";
import "./About.css";

import img1 from "./jewel1.jpg";
import img2 from "./jewel2.jpg";
import img3 from "./jewel3.jpg";


function About() {
  return (
    <section className="about">

      <div className="about-top">
        <div className="about-text">
          <h1>About Us</h1>
          <p>
            Raadhya is a reflection of elegance and simplicity, designed for everyday beauty.
            What started as a creative idea by an engineering student has grown into a brand 
            that blends technology with style. Built with passion and curiosity, this platform 
            showcases how creativity and coding can come together to create something meaningful. 
            Every piece is carefully chosen to bring out confidence and grace.
            </p>
        </div>

        <div className="about-images">
          <img src={img1} alt="jewellery" className="img1" />
          <img src={img2} alt="jewellery" className="img2" />
          <img src={img3} alt="jewellery" className="img3" />
        </div>
      </div>

      <div className="about-features">
        <div className="feature">
          <div className="icon">🚚</div>
          <h4>Free Shipping</h4>
          <p>Fast and reliable delivery for all your orders.</p>
        </div>

        <div className="feature">
          <div className="icon">👍</div>
          <h4>Premium Quality</h4>
          <p>Carefully crafted jewellery with elegant designs.</p>
        </div>

        <div className="feature">
          <div className="icon">🔒</div>
          <h4>Secure Checkout</h4>
          <p>Safe and smooth payment experience every time.</p>
        </div>

      </div>

    </section>
  );
}

export default About;