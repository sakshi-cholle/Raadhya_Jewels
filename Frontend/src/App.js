import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./Component/navbar/Navbar";
import Footer from "./Component/footer/Footer";
import Home from "./Component/home/Home";
import Shop from "./Component/shop/Shop";
import About from "./Component/about/About";
import Contact from "./Component/contact/Contact";
import Cart from "./Component/cart/Cart";

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>

        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;
