const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
  next();
};

const validateSendMessage = [
  body('receiver').isMongoId().withMessage('Valid receiver is required'),
  body('content').trim().isLength({ min: 1, max: 2000 }).withMessage('Content must be 1-2000 chars'),
  body('project').optional().isMongoId().withMessage('Project must be a valid id'),
  handleValidationErrors
];

module.exports = { validateSendMessage };