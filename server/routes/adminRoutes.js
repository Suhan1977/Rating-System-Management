const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, verifyAdmin } = require('../middlewares/authMiddleware');

// Get admin dashboard metrics stats
router.get('/stats', verifyToken, verifyAdmin, async (req, res, next) => {
  try {
    const [[{ totalUsers }]] = await db.query('SELECT COUNT(*) AS totalUsers FROM users');
    const [[{ totalStores }]] = await db.query('SELECT COUNT(*) AS totalStores FROM stores');
    const [[{ totalRatings }]] = await db.query('SELECT COUNT(*) AS totalRatings FROM ratings');

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    next(err);
  }
});

// Get all users with Name, Email, Address, Role, and Store Owner ratings
router.get('/users', verifyToken, verifyAdmin, async (req, res, next) => {
  try {
    const query = `
      SELECT 
        u.id,
        u.name,
        u.email,
        u.address,
        u.role,
        COUNT(s.id) AS storeCount,
        COALESCE(ROUND(AVG(r.rating), 1), 0.0) AS rating
      FROM users u
      LEFT JOIN stores s ON u.id = s.owner_id
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY u.id, u.name, u.email, u.address, u.role
      ORDER BY u.id DESC
    `;
    const [users] = await db.query(query);
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// Get all stores with details and ratings
router.get('/stores', verifyToken, verifyAdmin, async (req, res, next) => {
  try {
    const query = `
      SELECT 
        s.id,
        s.name,
        s.email,
        s.address,
        u.name AS ownerName,
        COALESCE(ROUND(AVG(r.rating), 1), 0.0) AS averageRating,
        COUNT(r.id) AS totalRatings
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id, s.name, s.email, s.address, u.name
      ORDER BY s.id DESC
    `;
    const [stores] = await db.query(query);
    res.json(stores);
  } catch (err) {
    next(err);
  }
});

// Delete user by ID
router.delete('/users/:id', verifyToken, verifyAdmin, async (req, res, next) => {
  try {
    const userId = req.params.id;
    await db.query('DELETE FROM users WHERE id = ?', [userId]);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    next(err);
  }
});

// Delete store by ID
router.delete('/stores/:id', verifyToken, verifyAdmin, async (req, res, next) => {
  try {
    const storeId = req.params.id;
    await db.query('DELETE FROM stores WHERE id = ?', [storeId]);
    res.json({ message: 'Store deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;