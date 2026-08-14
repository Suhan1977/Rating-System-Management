import React, { useState, useEffect } from "react";
import API from "../../services/api";
import "./OwnerDashboard.css"; // Ensure this CSS file exists in the same folder

const OwnerDashboard = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal & Form State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: ''
  });

  const fetchOwnerStores = async () => {
    try {
      setLoading(true);
      const res = await API.get('/stores/owner/my-stores');
      setStores(res.data);
      setError('');
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError('Failed to load your store data from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOwnerStores();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegisterStore = async (e) => {
    e.preventDefault();
    try {
      await API.post('/stores', {
        name: formData.name,
        email: formData.email,
        address: formData.address
      });
      alert('Store registered successfully!');
      setShowModal(false);
      setFormData({ name: '', email: '', address: '' });
      fetchOwnerStores(); // Refresh list
    } catch (err) {
      console.error("Store creation error:", err);
      alert(err.response?.data?.message || 'Failed to register new store.');
    }
  };

  if (loading) return <div className="owner-loading">Loading your dashboard...</div>;

  return (
    <div className="owner-dashboard-root">
      <div className="owner-wrapper">
        
        {/* Top Header Section */}
        <div className="owner-header-card">
          <div>
            <h1>Store Owner Dashboard</h1>
            <p>Manage your registered stores and review customer feedback performance.</p>
          </div>
          <button onClick={() => setShowModal(true)} className="owner-primary-btn">
            + Register New Store
          </button>
        </div>

        {error && <div className="owner-error-banner">{error}</div>}

        {/* Stores List Section */}
        <div className="owner-stores-section">
          <h2>Your Stores ({stores.length})</h2>
          
          {stores.length === 0 ? (
            <div className="owner-no-stores">
              <p>You haven't registered any stores yet.</p>
              <button onClick={() => setShowModal(true)} className="owner-primary-btn" style={{marginTop: '1rem'}}>
                Register Your First Store
              </button>
            </div>
          ) : (
            <div className="owner-stores-grid">
              {stores.map((store) => (
                <div key={store.id} className="owner-store-card">
                  <div className="store-card-top">
                    <h3>{store.name}</h3>
                    <p className="store-email">✉️ {store.email || 'No email provided'}</p>
                    <p className="store-address">📍 {store.address}</p>
                  </div>
                  
                  <div className="store-metrics-row">
                    <div className="metric-box">
                      <span className="metric-value">⭐ {store.averageRating || '0.0'}</span>
                      <span className="metric-label">Average Rating</span>
                    </div>
                    <div className="metric-box">
                      <span className="metric-value">👤 {store.totalRatings || 0}</span>
                      <span className="metric-label">Total Reviews</span>
                    </div>
                  </div>

                  {/* Ratings Breakdown Section */}
                  <div className="store-ratings-list">
                    <h4>Customer Reviews</h4>
                    {(!store.ratings || store.ratings.length === 0) ? (
                      <p className="no-reviews-text">No ratings received yet.</p>
                    ) : (
                      store.ratings.map((rev) => (
                        <div key={rev.id} className="review-item">
                          <div className="review-user-info">
                            <strong>{rev.userName}</strong>
                            <span className="review-score">⭐ {rev.rating} / 5</span>
                          </div>
                          {rev.comment && <p className="review-comment">"{rev.comment}"</p>}
                          <small className="review-date">{new Date(rev.createdAt).toLocaleDateString()}</small>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Register Store Modal */}
        {showModal && (
          <div className="modal-backdrop">
            <div className="modal-content">
              <h2>Register New Store</h2>
              <form onSubmit={handleRegisterStore}>
                
                <div className="form-group">
                  <label>Store Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Acme General Store"
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>Store Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email} 
                    onChange={handleInputChange} 
                    placeholder="e.g. store@gmail.com"
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input 
                    type="text" 
                    name="address"
                    value={formData.address} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Main Street, Pune"
                    required 
                  />
                </div>

                <div className="modal-actions">
                  <button 
                    type="button" 
                    onClick={() => setShowModal(false)} 
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="owner-primary-btn">
                    Save Store
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default OwnerDashboard;