// routes/razorpayRoutes.js
const express = require("express");
const router = express.Router();

// IMPORTANT: require exact filenames
const auth = require("../middleware/authMiddleware"); // adjust if your file is auth.js
const razorpayCtrl = require("../controllers/razorpayController");

// create razorpay order (protected)
router.post("/create-order", auth, razorpayCtrl.createOrder);

// verify payment (protected)
router.post("/verify", auth, razorpayCtrl.verifyPayment);

// webhook route — use raw body for signature verification
router.post(
  "/webhook",
  express.raw({ type: "application/json" }), // keeps raw body intact for verification
  (req, res, next) => {
    // attach rawBody so controller can read it
    req.rawBody = req.body && typeof req.body === "object" ? JSON.stringify(req.body) : req.body;
    next();
  },
  razorpayCtrl.webhookHandler
);

module.exports = router;
