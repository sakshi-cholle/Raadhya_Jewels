import React, { useState } from "react";
import "./Shop.css";
import { useCart } from "../../context/CartContext";

import necklace1 from "./necklace1.jpg";
import necklace2 from "./necklace2.jpg";
import necklace3 from "./necklace3.jpg";
import necklace4 from "./necklace4.jpg";
import necklace5 from "./necklace5.jpg";
import necklace6 from "./necklace6.jpg";
import necklace7 from "./necklace7.jpg";
import necklace8 from "./necklace8.jpg";

import earring1 from "./earring1.jpg";
import earring2 from "./earring2.jpg";
import earring3 from "./earring3.jpg";
import earring4 from "./earring4.jpg";
import earring5 from "./earring5.jpg";
import earring6 from "./earring6.jpg";
import earring7 from "./earring7.jpg";
import earring8 from "./earring8.jpg";

import ankelet1 from "./ankelet1.jpg";
import ankelet2 from "./ankelet2.jpg";
import ankelet3 from "./ankelet3.jpg";
import ankelet4 from "./ankelet4.jpg";
import ankelet5 from "./ankelet5.jpg";
import ankelet6 from "./ankelet6.jpg";
import ankelet7 from "./ankelet7.jpg";
import ankelet8 from "./ankelet8.jpg";

import ring1 from "./ring1.jpg";
import ring2 from "./ring2.jpg";
import ring3 from "./ring3.jpg";
import ring4 from "./ring4.jpg";
import ring5 from "./ring5.jpg";
import ring6 from "./ring6.jpg";
import ring7 from "./ring7.jpg";
import ring8 from "./ring8.jpg";

const products = [
  { id: "necklace-1", name: "Leaf Circle", price: 549, image: necklace1, category: "necklace" },
  { id: "necklace-2", name: "Butterfly Layered", price: 699, image: necklace2, category: "necklace" },
  { id: "necklace-3", name: "Minimalist Heart", price: 449, image: necklace3, category: "necklace" },
  { id: "necklace-4", name: "Gonyx Bar", price: 599, image: necklace4, category: "necklace" },
  { id: "necklace-5", name: "Dainty Layer", price: 649, image: necklace5, category: "necklace" },
  { id: "necklace-6", name: "Midnight Bead Choker", price: 399, image: necklace6, category: "necklace" },
  { id: "necklace-7", name: "Orb Chain", price: 499, image: necklace7, category: "necklace" },
  { id: "necklace-8", name: "Ribbon Charm", price: 349, image: necklace8, category: "necklace" },

  { id: "earring-1", name: "Petal Bloom Studs", price: 299, image: earring1, category: "earring" },
  { id: "earring-2", name: "Azure Petals", price: 249, image: earring2, category: "earring" },
  { id: "earring-3", name: "Mariposa Wings", price: 349, image: earring3, category: "earring" },
  { id: "earring-4", name: "Twisted Hoops", price: 199, image: earring4, category: "earring" },
  { id: "earring-5", name: "Golden Heart", price: 179, image: earring5, category: "earring" },
  { id: "earring-6", name: "Leaf Drops", price: 229, image: earring6, category: "earring" },
  { id: "earring-7", name: "Orbit Pearl", price: 319, image: earring7, category: "earring" },
  { id: "earring-8", name: "Pillar Drops", price: 269, image: earring8, category: "earring" },

  { id: "ankelet-1", name: "Golden Mariposa", price: 279, image: ankelet1, category: "ankelet" },
  { id: "ankelet-2", name: "Jhilmil Drops", price: 219, image: ankelet2, category: "ankelet" },
  { id: "ankelet-3", name: "Wave Band", price: 169, image: ankelet3, category: "ankelet" },
  { id: "ankelet-4", name: "Pearl Strand", price: 329, image: ankelet4, category: "ankelet" },
  { id: "ankelet-5", name: "Glimmer Silk", price: 249, image: ankelet5, category: "ankelet" },
  { id: "ankelet-6", name: "Dil-Kash", price: 199, image: ankelet6, category: "ankelet" },
  { id: "ankelet-7", name: "Sparkle Band", price: 289, image: ankelet7, category: "ankelet" },
  { id: "ankelet-8", name: "Celestial Blue", price: 369, image: ankelet8, category: "ankelet" },

  { id: "ring-1", name: "V-Ring", price: 189, image: ring1, category: "ring" },
  { id: "ring-2", name: "Leaf Ring", price: 229, image: ring2, category: "ring" },
  { id: "ring-3", name: "Tiny Heart", price: 159, image: ring3, category: "ring" },
  { id: "ring-4", name: "Floral Band", price: 279, image: ring4, category: "ring" },
  { id: "ring-5", name: "Bow Ring", price: 199, image: ring5, category: "ring" },
  { id: "ring-6", name: "Horizon Ring", price: 249, image: ring6, category: "ring" },
  { id: "ring-7", name: "Chain Duo", price: 319, image: ring7, category: "ring" },
  { id: "ring-8", name: "Gem Band", price: 259, image: ring8, category: "ring" },
];

function Shop() {
  const [category, setCategory] = useState("necklace");
  const [added, setAdded] = useState({});
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart({ id: product.id, name: product.name, price: product.price, category: product.category });
    setAdded((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [product.id]: false })), 1200);
  };

  const filtered = products.filter((p) => p.category === category);

  return (
    <main className="shop">
      <section className="main-heading">
        <h1>Our Elegance</h1>
      </section>

      {/* CATEGORY BUTTONS */}
      <div className="category-tabs">
        <button className={category === "necklace" ? "active" : ""} onClick={() => setCategory("necklace")}>Necklace</button>
        <button className={category === "earring" ? "active" : ""} onClick={() => setCategory("earring")}>Earrings</button>
        <button className={category === "ankelet" ? "active" : ""} onClick={() => setCategory("ankelet")}>Anklets</button>
        <button className={category === "ring" ? "active" : ""} onClick={() => setCategory("ring")}>Rings</button>
      </div>

      {/* PRODUCTS */}
      <section className="products-grid">
        {filtered.map((item) => (
          <article className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p className="price">₹{item.price}</p>
            <button
              className={`cart-btn${added[item.id] ? " added" : ""}`}
              onClick={() => handleAddToCart(item)}
            >
              {added[item.id] ? "Added!" : "Add to Cart"}
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Shop;
