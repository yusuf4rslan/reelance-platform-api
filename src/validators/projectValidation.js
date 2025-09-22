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

const validateCreateProject = [
  body("title")
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage("Title must be between 5 and 100 characters"),

  body("description")
    .trim()
    .isLength({ min: 20, max: 2000 })
    .withMessage("Description must be between 20 and 2000 characters"),

  body("budget")
    .isNumeric()
    .isFloat({ min: 1, max: 1000000 })
    .withMessage("Budget must be between 1 and 1,000,000"),

  body("deadline")
    .isISO8601()
    .custom((value) => {
      const deadline = new Date(value);
      const now = new Date();
      if (deadline <= now) {
        throw new Error("Deadline must be a future date");
      }
      return true;
    })
    .withMessage("Deadline must be a future date"),

  body("category")
    .isIn([
      "web-development",
      "mobile-development",
      "graphic-design",
      "content-writing",
      "digital-marketing",
      "other",
    ])
    .withMessage("Invalid project category"),

  body("requiredSkills")
    .isArray({ min: 1 })
    .withMessage("At least one required skill is needed"),

  body("requiredSkills.*")
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage("Each skill must be between 1 and 50 characters"),

  handleValidationErrors,
];

const validateUpdateProject = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage("Title must be between 5 and 100 characters"),

  body("description")
    .optional()
    .trim()
    .isLength({ min: 20, max: 2000 })
    .withMessage("Description must be between 20 and 2000 characters"),

  body("budget")
    .optional()
    .isNumeric()
    .isFloat({ min: 1, max: 1000000 })
    .withMessage("Budget must be between 1 and 1,000,000"),

  body("deadline")
    .optional()
    .isISO8601()
    .custom((value) => {
      const deadline = new Date(value);
      const now = new Date();
      if (deadline <= now) {
        throw new Error("Deadline must be a future date");
      }
      return true;
    })
    .withMessage("Deadline must be a future date"),

  body("category")
    .optional()
    .isIn([
      "web-development",
      "mobile-development",
      "graphic-design",
      "content-writing",
      "digital-marketing",
      "other",
    ])
    .withMessage("Invalid project category"),

  body("requiredSkills")
    .optional()
    .isArray({ min: 1 })
    .withMessage("At least one required skill is needed"),

  body("requiredSkills.*")
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage("Each skill must be between 1 and 50 characters"),

  handleValidationErrors,
];

module.exports = {
  validateCreateProject,
  validateUpdateProject,
};
