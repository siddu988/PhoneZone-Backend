const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Wishlist = require("../models/Wishlist");

// ⭐ Add to wishlist
router.post("/:productId", auth, async (req, res) => {
  try {
    const exists = await Wishlist.findOne({
      user: req.user.id,
      product: req.params.productId
    });

    if (exists) return res.status(400).json({ message: "Already in wishlist" });

    const item = await Wishlist.create({
      user: req.user.id,
      product: req.params.productId,
    });

    res.json({ message: "Added to wishlist", item });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ⭐ Get wishlist items
router.get("/", auth, async (req, res) => {
  const items = await Wishlist.find({ user: req.user.id }).populate("product");
  res.json(items);
});

// ⭐ Remove wishlist item
router.delete("/:id", auth, async (req, res) => {
  await Wishlist.findByIdAndDelete(req.params.id);
  res.json({ message: "Removed from wishlist" });
});

module.exports = router;
