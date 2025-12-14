// backend/validators/authValidator.js
const { check } = require("express-validator");

exports.registerValidation = [
  check("name").trim().notEmpty().withMessage("Name is required"),
  check("email").isEmail().withMessage("Valid email is required"),
  check("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

exports.loginValidation = [
  check("email").isEmail().withMessage("Valid email required"),
  check("password").notEmpty().withMessage("Password is required"),
];
