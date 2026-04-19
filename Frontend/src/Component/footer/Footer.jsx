import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <h2 className="footer-logo">Raadhya</h2>
        <p className="footer-tagline">Your Everyday Elegance</p>

        {/* Links */}
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Copyright */}
        <p className="footer-copy">
          © 2026 Raadhya. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;