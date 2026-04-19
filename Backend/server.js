require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const contactRoutes = require("./routes/contact");
const cartRoutes = require("./routes/cart");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(bodyParser.json());

app.use("/api/contact", contactRoutes);
app.use("/api/cart", cartRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Raadhya API is running!" });
});

app.listen(PORT, () => {
  console.log(`Raadhya server running on http://localhost:${PORT}`);
});
