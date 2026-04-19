const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/contacts.json");

// POST /api/contact — save a contact form submission
router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email address." });
  }

  try {
    const contacts = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const newContact = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    contacts.push(newContact);
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));

    res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("Contact save error:", err);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
});

// GET /api/contact — retrieve all submissions (admin use)
router.get("/", (req, res) => {
  try {
    const contacts = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
