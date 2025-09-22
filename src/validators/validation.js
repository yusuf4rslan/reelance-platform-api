const { validationResult, body } = require("express-validator");

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res
      .status(400)
      .json({ message: "Validation failed", errors: errors.array() });
  next();
};

const validateForgotPassword = [
  body("email").isEmail().normalizeEmail(),
  handleValidation,
];

const validateResetPassword = [
  body("token").isString().isLength({ min: 10 }),
  body("password").isLength({ min: 6 }),
  handleValidation,
];

module.exports = handleValidation;
module.exports.handleValidation = handleValidation;
module.exports.validateForgotPassword = validateForgotPassword;
module.exports.validateResetPassword = validateResetPassword;
