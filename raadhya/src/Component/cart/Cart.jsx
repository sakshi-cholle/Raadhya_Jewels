import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="continue-btn">Explore Collection</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <h1 className="cart-title">Your Cart</h1>

      <div className="cart-layout">
        {/* ITEMS */}
        <section className="cart-items">
          {cart.map((item) => (
            <div className="cart-card" key={item.id}>
              <div className="cart-card-info">
                <h4>{item.name}</h4>
                <p className="cart-category">{item.category}</p>
                <p className="cart-item-price">₹{item.price}</p>
              </div>

              <div className="cart-card-right">
                <div className="qty-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <p className="item-subtotal">₹{item.price * item.quantity}</p>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </section>

        {/* SUMMARY */}
        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="free">Free</span>
          </div>
          <hr />
          <div className="summary-row total-row">
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>

          <button className="place-order-btn" onClick={() => { clearCart(); alert("Order placed! Thank you for shopping with Raadhya!"); }}>
            Place Order
          </button>

          <Link to="/shop" className="continue-link">← Continue Shopping</Link>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
