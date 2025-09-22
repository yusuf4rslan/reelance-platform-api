const { body, param, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ message: "Validation failed", errors: errors.array() });
  }
  next();
};

const validateCreateReview = [
  body("reviewee").isMongoId().withMessage("Valid reviewee is required"),
  body("project").isMongoId().withMessage("Valid project is required"),
  body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be 1-5"),
  body("comment")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Comment max 1000 chars"),
  handleValidationErrors,
];

const validateUpdateReview = [
  param("id").isMongoId(),
  body("rating").optional().isInt({ min: 1, max: 5 }),
  body("comment").optional().trim().isLength({ max: 1000 }),
  handleValidationErrors,
];

const validateGetUserReviews = [
  param("userId").isMongoId(),
  handleValidationErrors,
];

const validateDeleteReview = [param("id").isMongoId(), handleValidationErrors];

module.exports = {
  validateCreateReview,
  validateUpdateReview,
  validateGetUserReviews,
  validateDeleteReview,
};
