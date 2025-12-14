exports.ticketValidation = [
  check("message").notEmpty().withMessage("Message cannot be empty"),
];
