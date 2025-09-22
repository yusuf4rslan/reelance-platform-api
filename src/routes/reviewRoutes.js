const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { createReview, getUserReviews, updateReview, deleteReview } = require('../controllers/reviewController');
const {
  validateCreateReview,
  validateUpdateReview,
  validateGetUserReviews,
  validateDeleteReview
} = require('../validators/reviewValidation');

router.post('/', auth, validateCreateReview, createReview);
router.get('/user/:userId', auth, validateGetUserReviews, getUserReviews);
router.put('/:id', auth, validateUpdateReview, updateReview);
router.delete('/:id', auth, validateDeleteReview, deleteReview);

module.exports = router;