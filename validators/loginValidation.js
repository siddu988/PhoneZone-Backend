exports.loginValidation = [
  check("email").isEmail().withMessage("Valid email required"),
  check("password").notEmpty().withMessage("Password required"),
];
