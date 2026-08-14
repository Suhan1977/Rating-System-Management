const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
const { validateForm } = require('../utils/validators');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await UserModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password credentials.' });
    }

    // DIRECT PLAIN-TEXT COMPARISON (No bcrypt required)
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password credentials.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'super_secret_jwt_key_2026',
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        address: user.address
      }
    });
  } catch (err) {
    next(err);
  }
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email address is already registered.' });
    }

    // Storing password directly as plain text (matching your setup)
    const userId = await UserModel.create({
      name,
      email,
      password,
      address,
      role: 'USER'
    });

    const token = jwt.sign(
      { id: userId, email, role: 'USER' },
      process.env.JWT_SECRET || 'super_secret_jwt_key_2026',
      { expiresIn: '1d' }
    );

    res.status(201).json({
      token,
      user: { id: userId, name, email, role: 'USER', address }
    });
  } catch (err) {
    next(err);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new passwords are required.' });
    }

    const user = await UserModel.findById(userId);
    const fullUser = await UserModel.findByEmail(user.email);

    // Plain text password validation check
    if (fullUser.password !== currentPassword) {
      return res.status(400).json({ message: 'Current password does not match.' });
    }

    // Saving new password directly as plain text
    await UserModel.updatePassword(userId, newPassword);

    res.json({ message: 'Password updated successfully.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, register, updatePassword };