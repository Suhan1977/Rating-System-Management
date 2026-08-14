import React, { createContext, useState, useContext } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // REAL API LOGIN
  const login = async (email, password) => {
    // authService.login expects a single credentials object
    const data = await authService.login({ email, password });
    
    setCurrentUser(data.user);
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('token', data.token);

    return data.user;
  };

  // REAL API REGISTER
  const register = async (userData) => {
    const data = await authService.register(userData);

    setCurrentUser(data.user);
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('token', data.token);

    return data.user;
  };

  // PASSWORD UPDATE HANDLER
  const updatePassword = async (passwords) => {
    return await authService.updatePassword(passwords);
  };

  const logout = () => {
    authService.logout();
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, updatePassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);