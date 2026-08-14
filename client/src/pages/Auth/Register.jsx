// src/pages/Auth/Register.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService  from '../../services/authService';
import { validateForm } from '../../utils/validators';
// import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'USER', // Default Role
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Strict Validation Checks
    const nameErr = validateForm.name(formData.name);
    const emailErr = validateForm.email(formData.email);
    const passErr = validateForm.password(formData.password);
    const addressErr = formData.address ? validateForm.address(formData.address) : null;

    if (nameErr || emailErr || passErr || addressErr) {
      setError(nameErr || emailErr || passErr || addressErr);
      return;
    }

    setLoading(true);
    try {
      await authService.register(formData);
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card-container">
      <div className="auth-card">
        <h2>Create an Account</h2>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="reg-name">Full Name *</label>
            <input
              id="reg-name"
              type="text"
              name="name"
              placeholder="Must be between 20 and 60 characters"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <small className="form-hint">Length: {formData.name.length}/60 (Min 20 required)</small>
          </div>

          <div className="form-group">
            <label htmlFor="reg-email">Email Address *</label>
            <input
              id="reg-email"
              type="email"
              name="email"
              placeholder="e.g. johndoe@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-password">Password *</label>
            <input
              id="reg-password"
              type="password"
              name="password"
              placeholder="8-16 chars, 1 uppercase, 1 special char"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-address">Address</label>
            <input
              id="reg-address"
              type="text"
              name="address"
              placeholder="Max 400 characters"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="auth-redirect">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;