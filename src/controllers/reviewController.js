const Review = require('../models/Review');

const createReview = async (req, res) => {
  try {
    const { reviewee, project, rating, comment } = req.body;

    const review = await Review.create({
      reviewer: req.userId,
      reviewee,
      project,
      rating,
      comment
    });

    res.status(201).json(review);
  } catch (e) {
    res.status(500).json({ message: 'Error creating review', error: e.message });
  }
};

const getUserReviews = async (req, res) => {
  try {
    const { userId } = req.params;

    const reviews = await Review.find({ reviewee: userId })
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (e) {
    res.status(500).json({ message: 'Error fetching reviews', error: e.message });
  }
};

const updateReview = async (req, res) => {
  try {
    const existing = await Review.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Review not found' });
    if (existing.reviewer.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only reviewer can update' });
    }

    const { rating, comment } = req.body;
    if (rating !== undefined) existing.rating = rating;
    if (comment !== undefined) existing.comment = comment;

    await existing.save();
    res.json(existing);
  } catch (e) {
    res.status(500).json({ message: 'Error updating review', error: e.message });
  }
};

const deleteReview = async (req, res) => {
  try {
    const existing = await Review.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Review not found' });
    if (existing.reviewer.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only reviewer can delete' });
    }

    await existing.deleteOne();
    res.json({ message: 'Review deleted successfully' });
  } catch (e) {
    res.status(500).json({ message: 'Error deleting review', error: e.message });
  }
};

module.exports = { createReview, getUserReviews, updateReview, deleteReview };