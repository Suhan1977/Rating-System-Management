const express = require('express');
const router = express.Router();
const { login, register, updatePassword } = require('../controllers/authController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.post('/login', login);
router.post('/register', register);
router.post('/update-password', verifyToken, updatePassword);

module.exports = router;