const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken } = require('../middlewares/authMiddleware');

// 1. CREATE STORE ROUTE -> Matches POST /api/stores
router.post('/', verifyToken, async (req, res, next) => {
  try {
    const ownerId = req.user.id;
    const { name, email, address } = req.body;

    const query = `
      INSERT INTO stores (name, email, address, owner_id) 
      VALUES (?, ?, ?, ?)
    `;
    
    await db.query(query, [name, email, address, ownerId]);
    res.status(201).json({ message: 'Store created successfully' });
  } catch (err) {
    next(err);
  }
});

// 2. GET OWNER STORES -> Matches GET /api/stores/owner/my-stores
router.get('/owner/my-stores', verifyToken, async (req, res, next) => {
  try {
    const ownerId = req.user.id;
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
});

// 3. GET ALL STORES -> Matches GET /api/stores/
router.get('/', verifyToken, async (req, res, next) => {
  try {
    const userId = req.user.id;
    const query = `
      SELECT 
        s.id, s.name, s.email, s.address,
        u.name AS ownerName,
        COALESCE(ROUND(AVG(r.rating), 1), 0.0) AS averageRating,
        COUNT(r.id) AS totalRatings,
        (SELECT rating FROM ratings WHERE store_id = s.id AND user_id = ?) AS userSubmittedRating
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id
      ORDER BY s.id DESC
    `;
    const [rows] = await db.query(query, [userId]);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;