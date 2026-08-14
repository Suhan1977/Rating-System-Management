// src/pages/Auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { validateForm } from '../../utils/validators';

const Login = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth(); // Context integration

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Form Validations
    const emailErr = validateForm.email(formData.email);
    const passErr = validateForm.password(formData.password);

    if (emailErr || passErr) {
      setError(emailErr || passErr);
      return;
    }

    setLoading(true);
    try {
      let loggedUser = null;
      if (login) {
        loggedUser = await login(formData.email, formData.password);
      }
      
      // Execute callback prop if provided
      if (typeof onLoginSuccess === 'function') {
        onLoginSuccess();
      } else {
        // Direct Role-Based Navigation
        const role = loggedUser?.role?.toUpperCase();
        if (role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else if (role === 'STORE_OWNER' || role === 'OWNER') {
          navigate('/owner/dashboard');
        } else {
          navigate('/stores');
        }
      }
    } catch (err) {
      // Pull exact error message sent from backend controller response
      const serverMessage = err.response?.data?.message || err.message || 'Invalid email or password.';
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card-container">
      <div className="auth-card">
        <h2>Login to Your Account</h2>
        
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="e.g. user@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-primary btn-block" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-redirect">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;