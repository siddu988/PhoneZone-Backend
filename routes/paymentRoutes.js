// backend/routes/paymentRoutes.js
const express = require("express");
const router = express.Router();

const paymentController = require("../controllers/paymentController");
const auth = require("../middleware/authMiddleware"); // or "../middleware/auth" if that's your filename
const { createPaymentValidation, verifyPaymentValidation } = require("../validators/paymentValidator");
const validate = require("../middleware/validate");

// Create payment intent / mock (protected)
router.post("/create", auth, createPaymentValidation, validate, paymentController.createPaymentIntent);

// Verify/complete payment (protected)
router.post("/verify", auth, verifyPaymentValidation, validate, paymentController.completePayment);

// Get transactions for user (protected)
router.get("/transactions", auth, paymentController.getTransactions);

module.exports = router;
