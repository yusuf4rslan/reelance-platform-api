const { body, validationResult } = require("express-validator");
const { handleValidation } = require("./validation");

const handle = handleValidation;

const validateRegister = [
  body("name").trim().isLength({ min: 2, max: 50 }),
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 6 }),
  body("role").optional().isIn(["freelancer", "employer", "admin"]),
  handle,
];

const validateLogin = [
  body("email").isEmail().normalizeEmail(),
  body("password").notEmpty(),
  handle,
];

module.exports = { validateRegister, validateLogin };
