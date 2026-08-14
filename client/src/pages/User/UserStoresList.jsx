import React, { useState, useEffect } from "react";
import API from "../../services/api";
import "./UserStoresList.css";

const UserStoresList = () => {
  const [stores, setStores] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Rating Modal state
  const [selectedStore, setSelectedStore] = useState(null);
  const [ratingValue, setRatingValue] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const fetchStores = async () => {
    try {
      setLoading(true);
      const res = await API.get('/stores');
      setStores(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load store directory from database.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleRatingSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/ratings', {
        storeId: selectedStore.id,
        rating: ratingValue,
        comment: reviewComment
      });
      alert('Rating submitted successfully!');
      setSelectedStore(null);
      setRatingValue(5);
      setReviewComment('');
      fetchStores(); 
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit rating.');
    }
  };

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', fontWeight: 500 }}>Loading store directory...</div>;
  if (error) return <div style={{ padding: '3rem', textAlign: 'center', color: '#e11d48', fontWeight: 500 }}>{error}</div>;

  return (
    <div className="user-dashboard-root">
      <div className="user-wrapper">
        
        {/* Header & Search Bar */}
        <div className="user-page-header">
          <h1>Store Directory & Ratings</h1>
          <p>Browse local stores, check verified ratings, and submit your personal feedback.</p>
          <div className="search-bar-container">
            <input 
              type="text" 
              placeholder="Search stores by name or address..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Store Grid Cards */}
        <div className="user-stores-grid">
          {filteredStores.length === 0 ? (
            <div className="no-results">No matching stores found in the database.</div>
          ) : (
            filteredStores.map((store) => (
              <div key={store.id} className="user-store-card">
                <div>
                  <h3>{store.name}</h3>
                  <p className="address">📍 {store.address}</p>
                  <div className="rating-row">
                    <span className="stars">⭐ {store.averageRating || '0.0'}</span>
                    <span className="reviews-count">({store.totalRatings || 0} reviews)</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedStore(store)}
                  className="rate-store-btn"
                >
                  Rate This Store
                </button>
              </div>
            ))
          )}
        </div>

        {/* Rating Submission Modal */}
        {selectedStore && (
          <div className="modal-backdrop">
            <div className="modal-content">
              <h2>Rate {selectedStore.name}</h2>
              <form onSubmit={handleRatingSubmit}>
                <div className="form-group">
                  <label>Score (1 to 5 Stars)</label>
                  <select 
                    value={ratingValue} 
                    onChange={(e) => setRatingValue(Number(e.target.value))}
                    className="form-select"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5 - Excellent)</option>
                    <option value="4">⭐⭐⭐⭐ (4 - Very Good)</option>
                    <option value="3">⭐⭐⭐ (3 - Average)</option>
                    <option value="2">⭐⭐ (2 - Poor)</option>
                    <option value="1">⭐ (1 - Terrible)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Review Comment (Optional)</label>
                  <textarea 
                    value={reviewComment} 
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Write your experience..."
                    rows="3"
                    className="form-textarea"
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setSelectedStore(null)} className="btn-secondary">Cancel</button>
                  <button type="submit" className="user-primary-btn">Submit Rating</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default UserStoresList;