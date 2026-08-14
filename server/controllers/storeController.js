const db = require('../config/db');

const getOwnerDashboard = async (req, res, next) => {
  try {
    const ownerId = req.user.id; // From verifyToken middleware

    // 1. Fetch stores owned by this specific user
    const [stores] = await db.query(
      `SELECT s.id, s.name, s.email, s.address, 
              COALESCE(ROUND(AVG(r.rating), 1), 0.0) AS averageRating,
              COUNT(r.id) AS totalRatings
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.owner_id = ?
       GROUP BY s.id`,
      [ownerId]
    );

    // 2. For each store, fetch the detailed list of users who rated it
    for (let store of stores) {
      const [ratings] = await db.query(
        `SELECT r.id, r.rating, r.created_at AS createdAt, 
                u.name AS userName, u.email AS userEmail
         FROM ratings r
         JOIN users u ON r.user_id = u.id
         WHERE r.store_id = ?
         ORDER BY r.created_at DESC`,
        [store.id]
      );
      store.ratings = ratings;
    }

    res.json(stores);
  } catch (err) {
    next(err);
  }
};

module.exports = { getOwnerDashboard };