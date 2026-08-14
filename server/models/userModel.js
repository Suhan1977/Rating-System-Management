const db = require('../config/db');

const UserModel = {
  findByEmail: async (email) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  findById: async (id) => {
    const [rows] = await db.query('SELECT id, name, email, address, role, created_at FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  create: async ({ name, email, password, address, role = 'USER' }) => {
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, password, address, role]
    );
    return result.insertId;
  },

  updatePassword: async (userId, newPassword) => {
    await db.query('UPDATE users SET password = ? WHERE id = ?', [newPassword, userId]);
  },

  getAllUsersWithRatings: async () => {
    const query = `
      SELECT 
        u.id, 
        u.name, 
        u.email, 
        u.address, 
        u.role,
        (SELECT COUNT(*) FROM stores s WHERE s.owner_id = u.id) AS storeCount,
        (
          SELECT ROUND(AVG(r.rating), 1) 
          FROM stores s 
          JOIN ratings r ON s.id = r.store_id 
          WHERE s.owner_id = u.id
        ) AS rating
      FROM users u
      ORDER BY u.id DESC
    `;
    const [rows] = await db.query(query);
    return rows;
  },

  deleteById: async (id) => {
    await db.query('DELETE FROM users WHERE id = ?', [id]);
  }
};

module.exports = UserModel;