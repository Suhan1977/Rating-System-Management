const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken } = require('../middlewares/authMiddleware');

// Add or update rating dynamically
router.post('/', verifyToken, async (req, res, next) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    if (!storeId || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Valid store ID and rating (1-5) are required.' });
    }

    // Upsert rating (Insert or update if already rated by this user)
    const query = `
      INSERT INTO ratings (user_id, store_id, rating) 
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE rating = VALUES(rating), created_at = CURRENT_TIMESTAMP
    `;
    await db.query(query, [userId, storeId, rating]);

    res.json({ message: 'Rating submitted successfully!' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;