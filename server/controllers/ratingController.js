const RatingModel = require('../models/ratingModel');

const submitRating = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { storeId, rating } = req.body;

    if (!storeId || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Valid storeId and rating (1-5) are required.' });
    }

    await RatingModel.upsertRating(userId, storeId, rating);
    res.json({ message: 'Rating submitted successfully.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitRating };