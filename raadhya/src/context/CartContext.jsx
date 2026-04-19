import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

const API = "http://localhost:5000/api/cart";

function getCartId() {
  let id = localStorage.getItem("raadhya_cart_id");
  if (!id) {
    id = "cart_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
    localStorage.setItem("raadhya_cart_id", id);
  }
  return id;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [cartId] = useState(getCartId);

  useEffect(() => {
    fetch(`${API}/${cartId}`)
      .then((r) => r.json())
      .then((data) => setCart(data.cart))
      .catch(() => {});
  }, [cartId]);

  const addToCart = (product) => {
    fetch(`${API}/${cartId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((r) => r.json())
      .then((data) => setCart(data.cart))
      .catch(() => {
        // Fallback: update local state if backend is unreachable
        setCart((prev) => {
          const exists = prev.find((i) => i.id === product.id);
          if (exists) return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
          return [...prev, { ...product, quantity: 1 }];
        });
      });
  };

  const updateQuantity = (itemId, quantity) => {
    fetch(`${API}/${cartId}/${itemId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity }),
    })
      .then((r) => r.json())
      .then((data) => setCart(data.cart))
      .catch(() => {
        setCart((prev) =>
          quantity <= 0
            ? prev.filter((i) => i.id !== itemId)
            : prev.map((i) => i.id === itemId ? { ...i, quantity } : i)
        );
      });
  };

  const removeFromCart = (itemId) => {
    fetch(`${API}/${cartId}/${itemId}`, { method: "DELETE" })
      .then((r) => r.json())
      .then((data) => setCart(data.cart))
      .catch(() => setCart((prev) => prev.filter((i) => i.id !== itemId)));
  };

  const clearCart = () => {
    fetch(`${API}/${cartId}`, { method: "DELETE" })
      .then(() => setCart([]))
      .catch(() => setCart([]));
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
