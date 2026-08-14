const db = require('../config/db');

const StoreModel = {
  getAllStoresWithRatings: async (userId) => {
    const query = `
      SELECT 
        s.id,
        s.name,
        s.email,
        s.address,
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
    const [rows] = await db.query(query, [userId || 0]);
    return rows.map(store => ({
      ...store,
      averageRating: parseFloat(store.averageRating),
      userRating: store.userSubmittedRating ? { rating: store.userSubmittedRating } : null
    }));
  },

  create: async ({ name, email, address, ownerId }) => {
    const [result] = await db.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, ownerId || null]
    );
    return result.insertId;
  },

  deleteById: async (id) => {
    await db.query('DELETE FROM stores WHERE id = ?', [id]);
  },

  getOwnerDashboardData: async (ownerId) => {
    const storesQuery = `
      SELECT s.id, s.name, s.email, s.address
      FROM stores s
      WHERE s.owner_id = ?
    `;
    const [stores] = await db.query(storesQuery, [ownerId]);

    for (let store of stores) {
      const ratingsQuery = `
        SELECT 
          r.id, 
          r.rating, 
          r.created_at AS createdAt, 
          u.name AS userName, 
          u.email AS userEmail
        FROM ratings r
        JOIN users u ON r.user_id = u.id
        WHERE r.store_id = ?
        ORDER BY r.created_at DESC
      `;
      const [ratings] = await db.query(ratingsQuery, [store.id]);
      store.ratings = ratings;
    }

    return stores;
  }
};

module.exports = StoreModel;