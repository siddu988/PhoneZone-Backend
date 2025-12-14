// backend/validators/paymentValidator.js
const { check } = require("express-validator");

exports.createPaymentValidation = [
  check("orderId").notEmpty().withMessage("orderId is required"),
  check("amount").optional().isNumeric().withMessage("amount must be numeric"),
  check("currency").optional().isString().withMessage("currency must be string"),
];

exports.verifyPaymentValidation = [
  check("orderId").notEmpty().withMessage("orderId is required"),
  check("paymentId").notEmpty().withMessage("paymentId is required"),
  check("signature").notEmpty().withMessage("signature is required"),
];
