// backend/validators/reviewValidator.js
const { check } = require("express-validator");

exports.createReviewValidation = [
  check("productId").notEmpty().withMessage("productId is required"),
  check("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("rating must be integer between 1 and 5"),
  check("comment").trim().notEmpty().withMessage("comment is required"),
];
