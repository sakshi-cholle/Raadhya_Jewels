import React from "react";
import { useNavigate } from "react-router-dom"; 
import "./Home.css";

import hero from "./hero.png";
import necklace from "./necklace.jpg";
import earrings from "./earrings.jpg";
import rings from "./rings.jpg";
import ankelets from "./ankelets.jpg";

function Home() {
  const navigate = useNavigate(); 

  return (
    <main className="home">
      <section className="hero">
        <img src={hero} alt="Jewellery" />

        <div className="hero-content">
          <h1>House of Raadhya</h1>
          <p>
            Discover timeless jewellery crafted with simplicity and grace.
            Designed to elevate your everyday look effortlessly.
          </p>

          <button onClick={() => navigate("/shop")}>
            Shop Now
          </button>
        </div>
      </section>

      {/* ================= CATEGORY STRIP ================= */}
      <section className="category-strip">
        <div className="category-card">
          <img src={necklace} alt="" />
          <h4>Necklaces</h4>
          <p>Layers inspired by beauty.</p>
        </div>

        <div className="category-card">
          <img src={rings} alt="" />
          <h4>Rings</h4>
          <p>Little pieces of golden history.</p>
        </div>

        <div className="category-card">
          <img src={earrings} alt="" />
          <h4>Earrings</h4>
          <p>Touch of grace for your face.</p>
        </div>

        <div className="category-card">
          <img src={ankelets} alt="" />
          <h4>Anklets</h4>
          <p>Charms for a graceful walk.</p>
        </div>
      </section>
    </main>
  );
}

export default Home;