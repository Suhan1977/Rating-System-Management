// src/components/Forms/AddUserModal.jsx
import React, { useState } from 'react';
import Modal from '../Common/Modal';
import { adminService } from '../../services/adminService';
import { validateForm } from '../../utils/validators';
import './AddUserModal.css';

const AddUserModal = ({ isOpen, onClose, onUserAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER', // Standardized Enum
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Wire up the strict form validations
    const nameErr = validateForm.name(formData.name);
    const emailErr = validateForm.email(formData.email);
    const passErr = validateForm.password(formData.password);
    
    // Address is optional here unless required by your schema, 
    // but if provided, validate the length.
    const addressErr = formData.address ? validateForm.address(formData.address) : null;

    if (nameErr || emailErr || passErr || addressErr) {
      setError(nameErr || emailErr || passErr || addressErr);
      return;
    }

    setLoading(true);
    try {
      const response = await adminService.createUser(formData);
      const newUser = response.user || response;
      if (onUserAdded) {
        onUserAdded(newUser);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create user.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New User" size="medium">
      <form onSubmit={handleSubmit} className="modal-form">
        {error && <div className="form-alert error">{error}</div>}

        <div className="form-group">
          <label htmlFor="user-name">Full Name *</label>
          <input id="user-name" type="text" name="name" placeholder="20 to 60 chars" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="user-email">Email Address *</label>
          <input id="user-email" type="email" name="email" placeholder="e.g. johndoe@example.com" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="user-password">Password *</label>
          <input id="user-password" type="password" name="password" placeholder="At least 8 chars, 1 uppercase, 1 special" value={formData.password} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="user-role">User Role *</label>
          <select id="user-role" name="role" value={formData.role} onChange={handleChange}>
            <option value="USER">Normal User</option>
            <option value="STORE_OWNER">Store Owner</option>
            <option value="ADMIN">System Administrator</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="user-address">Address (Optional)</label>
          <input id="user-address" type="text" name="address" placeholder="Max 400 chars" value={formData.address} onChange={handleChange} />
        </div>

        <div className="modal-form-actions">
          <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Adding User...' : 'Add User'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddUserModal;