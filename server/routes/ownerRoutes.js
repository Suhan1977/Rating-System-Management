const express = require('express');
const router = express.Router();
const { getOwnerDashboard } = require('../controllers/storeController');
const { verifyToken } = require('../middlewares/authMiddleware');

// Route matching the frontend call
router.get('/dashboard', verifyToken, getOwnerDashboard);

module.exports = router;