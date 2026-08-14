// src/components/Common/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // 1. Import useAuth hook
import PasswordUpdateModal from '../Forms/PasswordUpdateModal';
import './Navbar.css';

const Navbar = ({ user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  
  const navigate = useNavigate();
  const { logout } = useAuth(); // 2. Extract logout from context

  const handleLogout = () => {
    logout(); // 3. Updates AuthContext React state AND clears localStorage!
    setIsMenuOpen(false);
    navigate('/login');
  };

  // Normalizing roles to strict uppercase standards
  const userRole = user?.role?.toUpperCase() || 'USER';

  return (
    <>
      <header className="navbar-header">
        <div className="navbar-container">
          <Link to="/" className="navbar-brand">
            <span className="brand-logo">⭐</span>
            <span className="brand-title">StoreRater</span>
          </Link>

          <button
            className="mobile-hamburger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>

          <div className={`navbar-collapse ${isMenuOpen ? 'open' : ''}`}>
            {user ? (
              <>
                <div className="nav-links">
                  {userRole === 'ADMIN' && (
                    <>
                      <Link to="/admin/dashboard" className="nav-link" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                      <Link to="/admin/stores" className="nav-link" onClick={() => setIsMenuOpen(false)}>Stores</Link>
                      <Link to="/admin/users" className="nav-link" onClick={() => setIsMenuOpen(false)}>Users</Link>
                    </>
                  )}

                  {userRole === 'STORE_OWNER' && (
                    <Link to="/owner/dashboard" className="nav-link" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                  )}

                  {userRole === 'USER' && (
                    <Link to="/stores" className="nav-link" onClick={() => setIsMenuOpen(false)}>Browse Stores</Link>
                  )}
                </div>

                <div className="nav-user-actions">
                  <span className="user-display-name">{user.name || user.email}</span>
                  <span className={`role-badge badge-${userRole.toLowerCase()}`}>
                    {userRole.replace('_', ' ')}
                  </span>
                  <button className="btn-logout" onClick={() => setIsPasswordModalOpen(true)}>
                    Change Password
                  </button>
                  <button className="btn-logout" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="nav-auth-buttons">
                <Link to="/login" className="btn-nav-login" onClick={() => setIsMenuOpen(false)}>Login</Link>
                <Link to="/register" className="btn-nav-register" onClick={() => setIsMenuOpen(false)}>Register</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Embedded Password Update Modal */}
      {isPasswordModalOpen && (
        <PasswordUpdateModal
          isOpen={isPasswordModalOpen}
          onClose={() => setIsPasswordModalOpen(false)}
          onSuccess={() => console.log('Password updated successfully!')}
        />
      )}
    </>
  );
};

export default Navbar;