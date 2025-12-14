// backend/validators/ticketValidator.js
const { check } = require("express-validator");

exports.createTicketValidation = [
  check("message").trim().notEmpty().withMessage("message is required"),
  check("subject").optional().isString().withMessage("subject must be a string"),
];
