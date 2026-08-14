import API from './api';

export const adminService = {
  getSystemStats: () => API.get('/admin/stats'), // total users, total stores, overall ratings
  getUsers: () => API.get('/admin/users'),
  addUser: (userData) => API.post('/admin/users', userData), // AddStoreModal / AddUserModal
  deleteUser: (userId) => API.delete(`/admin/users/${userId}`),
};