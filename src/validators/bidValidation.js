const { body, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
};

const validateCreateBid = [
  body("projectId")
    .notEmpty()
    .isMongoId()
    .withMessage("Valid project ID is required"),

  body("amount")
    .isNumeric()
    .isFloat({ min: 1, max: 1000000 })
    .withMessage("Amount must be between 1 and 1,000,000"),

  body("message")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Message cannot exceed 1000 characters"),

  body("deliveryTime")
    .isInt({ min: 1, max: 365 })
    .withMessage("Delivery time must be between 1 and 365 days"),

  handleValidationErrors,
];

const validateUpdateBid = [
  body("amount")
    .optional()
    .isNumeric()
    .isFloat({ min: 1, max: 1000000 })
    .withMessage("Amount must be between 1 and 1,000,000"),

  body("message")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Message cannot exceed 1000 characters"),

  body("deliveryTime")
    .optional()
    .isInt({ min: 1, max: 365 })
    .withMessage("Delivery time must be between 1 and 365 days"),

  handleValidationErrors,
];

module.exports = {
  validateCreateBid,
  validateUpdateBid,
};
