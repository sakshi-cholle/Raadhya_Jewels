import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const close = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        <div className="logo-container">
          <h1 className="logo">Raadhya</h1>
          <p className="tagline">Your Everyday Elegance!</p>
        </div>

        {/* desktop links */}
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          <li><Link to="/" onClick={close}>Home</Link></li>
          <li><Link to="/shop" onClick={close}>Shop</Link></li>
          <li><Link to="/about" onClick={close}>About</Link></li>
          <li><Link to="/contact" onClick={close}>Contact</Link></li>
        </ul>

        <div className="nav-right">
          <Link to="/cart" className="cart" onClick={close}>
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <Link to="/auth" className="signin-btn" onClick={close}>Sign In</Link>

          {/* hamburger */}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
