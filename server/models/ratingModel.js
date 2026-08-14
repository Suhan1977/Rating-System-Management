const db = require('../config/db');

const RatingModel = {
  upsertRating: async (userId, storeId, rating) => {
    const query = `
      INSERT INTO ratings (user_id, store_id, rating)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE rating = VALUES(rating), created_at = CURRENT_TIMESTAMP
    `;
    const [result] = await db.query(query, [userId, storeId, rating]);
    return result;
  }
};

module.exports = RatingModel;