import API from './api';

export const login = async (credentials) => {
  const response = await API.post('/auth/login', credentials);
  const data = response.data; // Depending on your axios setup, if API interceptor returns response.data directly, adjust accordingly
  
  if (data.token) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  }
  return data;
};

export const register = async (userData) => {
  const response = await API.post('/auth/register', userData);
  const data = response.data;
  
  if (data.token) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  }
  return data;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const updatePassword = async (passwords) => {
  const response = await API.post('/auth/update-password', passwords);
  return response.data;
};

// Export both named functions AND a default object to support ANY import style in AuthContext.jsx
const authService = {
  login,
  register,
  logout,
  getCurrentUser,
  updatePassword,
};

export default authService;