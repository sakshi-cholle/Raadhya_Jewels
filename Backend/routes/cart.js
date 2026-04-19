const express = require("express");
const router = express.Router();

// In-memory cart store keyed by cartId (generated on frontend, stored in localStorage)
const carts = {};

// GET /api/cart/:cartId — get cart contents
router.get("/:cartId", (req, res) => {
  const cart = carts[req.params.cartId] || [];
  res.json({ cart });
});

// POST /api/cart/:cartId — add item or increment quantity
router.post("/:cartId", (req, res) => {
  const { cartId } = req.params;
  const { id, name, price, category } = req.body;

  if (!id || !name || price == null) {
    return res.status(400).json({ error: "id, name, and price are required." });
  }

  if (!carts[cartId]) carts[cartId] = [];

  const existing = carts[cartId].find((item) => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    carts[cartId].push({ id, name, price, category, quantity: 1 });
  }

  res.json({ cart: carts[cartId] });
});

// PUT /api/cart/:cartId/:itemId — update quantity
router.put("/:cartId/:itemId", (req, res) => {
  const { cartId, itemId } = req.params;
  const { quantity } = req.body;

  if (!carts[cartId]) return res.status(404).json({ error: "Cart not found." });

  const item = carts[cartId].find((i) => i.id === itemId);
  if (!item) return res.status(404).json({ error: "Item not found." });

  if (quantity <= 0) {
    carts[cartId] = carts[cartId].filter((i) => i.id !== itemId);
  } else {
    item.quantity = quantity;
  }

  res.json({ cart: carts[cartId] });
});

// DELETE /api/cart/:cartId/:itemId — remove one item
router.delete("/:cartId/:itemId", (req, res) => {
  const { cartId, itemId } = req.params;
  if (!carts[cartId]) return res.status(404).json({ error: "Cart not found." });

  carts[cartId] = carts[cartId].filter((i) => i.id !== itemId);
  res.json({ cart: carts[cartId] });
});

// DELETE /api/cart/:cartId — clear entire cart
router.delete("/:cartId", (req, res) => {
  carts[req.params.cartId] = [];
  res.json({ cart: [] });
});

module.exports = router;
