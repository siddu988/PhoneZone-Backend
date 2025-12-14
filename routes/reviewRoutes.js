const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/reviewController");
const auth = require("../middleware/authMiddleware");
const { createReviewValidation } = require("../validators/reviewValidator");
const validate = require("../middleware/validate");

// -------------------------
// CREATE REVIEW (POST)
// -------------------------
router.post(
  "/",
  auth,
  createReviewValidation,
  validate,
  reviewController.createReview
);

// -------------------------
// GET REVIEWS FOR PRODUCT
// -------------------------
router.get("/product/:productId", reviewController.getReviewsForProduct);

module.exports = router;
