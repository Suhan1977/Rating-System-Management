import React, { useState } from 'react';
import Modal from '../Common/Modal';
import { adminService } from '../../services/adminService';
import { storeService } from '../../services/storeService';
import './AddStoreModal.css';

const AddStoreModal = ({ isOpen, onClose, onStoreAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    ownerEmail: '',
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

    if (!formData.name.trim() || !formData.address.trim()) {
      setError('Store Name and Address are required.');
      return;
    }

    setLoading(true);
    try {
      // Calls adminService or fallback storeService
      const createFn = adminService?.createStore || storeService?.createStore;
      const response = await createFn(formData);
      
      const newStore = response.store || response;
      if (onStoreAdded) {
        onStoreAdded(newStore);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add store. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Store"
      size="medium"
    >
      <form onSubmit={handleSubmit} className="modal-form">
        {error && <div className="form-alert error">{error}</div>}

        <div className="form-group">
          <label htmlFor="store-name">Store Name *</label>
          <input
            id="store-name"
            type="text"
            name="name"
            placeholder="e.g. Apex Electronics"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="store-email">Store Contact Email</label>
          <input
            id="store-email"
            type="email"
            name="email"
            placeholder="e.g. contact@apexelectronics.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="store-address">Store Address *</label>
          <textarea
            id="store-address"
            name="address"
            rows="3"
            placeholder="e.g. 104 Commerce St, Block B, Pune"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="owner-email">Store Owner Email (Optional)</label>
          <input
            id="owner-email"
            type="email"
            name="ownerEmail"
            placeholder="Assign to existing store owner email"
            value={formData.ownerEmail}
            onChange={handleChange}
          />
          <small className="form-help">
            If provided, this store will be automatically linked to that owner's account.
          </small>
        </div>

        <div className="modal-form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Store'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddStoreModal;