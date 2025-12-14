// backend/validators/orderValidator.js
const { check } = require("express-validator");

exports.createOrderValidation = [
  check("items")
    .isArray({ min: 1 })
    .withMessage("Order must contain at least one item"),
  check("items.*.productId").notEmpty().withMessage("productId required for each item"),
  check("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("quantity must be a positive integer"),
  check("shippingAddress")
    .optional()
    .isObject()
    .withMessage("shippingAddress must be an object"),
  check("totalAmount")
    .optional()
    .isNumeric()
    .withMessage("totalAmount must be a number"),
];
