const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Product = require("../models/Product");

// Only allow admin → simple check
const adminOnly = (req, res, next) => {
  if (req.user.email !== "admin@phonezone.com") {
    return res.status(403).json({ message: "Not authorized" });
  }
  next();
};

// ⭐ Create product
router.post("/", auth, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json({ message: "Product added", product });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
