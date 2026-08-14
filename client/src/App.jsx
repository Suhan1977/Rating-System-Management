import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Common/Navbar';
import Register from './pages/Auth/Register';
import Login from './pages/Auth/Login';
import AdminDashboard from './pages/Admin/AdminDashboard';
import UserStoresList from './pages/User/UserStoresList';
import OwnerDashboard from './pages/StoreOwner/OwnerDashboard';
import './App.css';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
};

const AppContent = () => {
  const { currentUser } = useAuth();

  return (
    <div className="app-root">
      <Navbar user={currentUser} />
      <main className="app-main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={!currentUser ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!currentUser ? <Register /> : <Navigate to="/" />} />

          {/* Admin Routes */}
          <Route path="/admin/*" element={
            <ProtectedRoute allowedRoles={['admin', 'ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* Store Owner Routes */}
          <Route path="/owner/*" element={
            <ProtectedRoute allowedRoles={['owner', 'store_owner', 'STORE_OWNER']}>
              <OwnerDashboard />
            </ProtectedRoute>
          } />

          {/* Normal User Routes */}
          <Route path="/stores" element={
            <ProtectedRoute allowedRoles={['user', 'normal', 'USER']}>
              <UserStoresList />
            </ProtectedRoute>
          } />

          {/* Default Fallback Route */}
          <Route path="/" element={
            currentUser ? (
              (currentUser.role === 'admin' || currentUser.role === 'ADMIN') ? <Navigate to="/admin/dashboard" /> :
              (currentUser.role === 'owner' || currentUser.role === 'store_owner' || currentUser.role === 'STORE_OWNER') ? <Navigate to="/owner/dashboard" /> :
              <Navigate to="/stores" />
            ) : <Navigate to="/login" />
          } />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;