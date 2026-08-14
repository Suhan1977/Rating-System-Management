const UserModel = require('../models/userModel');
const StoreModel = require('../models/storeModel');
const db = require('../config/db');

const getDashboardStats = async (req, res, next) => {
  try {
    const [[{ totalUsers }]] = await db.query('SELECT COUNT(*) AS totalUsers FROM users');
    const [[{ totalStores }]] = await db.query('SELECT COUNT(*) AS totalStores FROM stores');
    const [[{ totalRatings }]] = await db.query('SELECT COUNT(*) AS totalRatings FROM ratings');

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    next(err);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await UserModel.getAllUsersWithRatings();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

const addUser = async (req, res, next) => {
  try {
    const { name, email, password, address, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }
    const dbRole = role ? role.toUpperCase() : 'USER';
    const userId = await UserModel.create({ name, email, password, address, role: dbRole });
    res.status(201).json({ id: userId, name, email, address, role: dbRole });
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await UserModel.deleteById(req.params.id);
    res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

const addStore = async (req, res, next) => {
  try {
    const { name, email, address, ownerEmail } = req.body;
    if (!name || !address) {
      return res.status(400).json({ message: 'Store Name and Address are required.' });
    }

    let ownerId = null;
    if (ownerEmail) {
      const owner = await UserModel.findByEmail(ownerEmail);
      if (owner) ownerId = owner.id;
    }

    const storeId = await StoreModel.create({ name, email, address, ownerId });
    res.status(201).json({ id: storeId, name, email, address, ownerId });
  } catch (err) {
    next(err);
  }
};

const deleteStore = async (req, res, next) => {
  try {
    await StoreModel.deleteById(req.params.id);
    res.json({ message: 'Store deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDashboardStats,
  getAllUsers,
  addUser,
  deleteUser,
  addStore,
  deleteStore
};