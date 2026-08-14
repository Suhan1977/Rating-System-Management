// src/pages/Admin/AdminStoresList.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { storeService } from '../../services/storeService';
import { adminService } from '../../services/adminService';
import StarRating from '../../components/Common/StarRating';
import AddStoreModal from '../../components/Forms/AddStoreModal';
import './AdminStoresList.css';

const AdminStoresList = () => {
  const [stores, setStores] = useState([]);
  const [filteredStores, setFilteredStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  
  // Sorting State
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  const fetchStores = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await storeService.getAllStores();
      const data = response.stores || response;
      setStores(data);
      setFilteredStores(data);
    } catch (err) {
      setError(err.message || 'Failed to load stores');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStores();
  }, [fetchStores]);

  // Handle Search Filtering
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredStores(stores);
      return;
    }
    const term = searchTerm.toLowerCase();
    const filtered = stores.filter(
      (store) =>
        store.name?.toLowerCase().includes(term) ||
        store.email?.toLowerCase().includes(term) ||
        store.address?.toLowerCase().includes(term)
    );
    setFilteredStores(filtered);
  }, [searchTerm, stores]);

  // Handle Sorting Logic
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedStores = [...filteredStores].sort((a, b) => {
    let valA = a[sortConfig.key] ?? '';
    let valB = b[sortConfig.key] ?? '';

    // Handle numerical sorting for ratings
    if (sortConfig.key === 'averageRating') {
      valA = Number(valA || 0);
      valB = Number(valB || 0);
      return sortConfig.direction === 'asc' ? valA - valB : valB - valA;
    }

    // Handle string sorting
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();

    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleDeleteStore = async (storeId, storeName) => {
    if (!window.confirm(`Are you sure you want to delete "${storeName}"?`)) return;
    setDeletingId(storeId);
    try {
      await (adminService.deleteStore?.(storeId) || storeService.deleteStore?.(storeId));
      setSuccessMessage(`Store "${storeName}" deleted successfully.`);
      setStores((prev) => prev.filter((s) => s.id !== storeId && s._id !== storeId));
    } catch (err) {
      setError(err.message || 'Failed to delete store.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="admin-stores-container">
      <div className="admin-stores-header">
        <div>
          <h2>Manage Stores</h2>
          <p className="subtitle">View, search, and manage all registered stores in the platform</p>
        </div>
        <button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
          + Add New Store
        </button>
      </div>

      {error && <div className="alert alert-error"><span>{error}</span><button onClick={() => setError('')}>&times;</button></div>}
      {successMessage && <div className="alert alert-success"><span>{successMessage}</span><button onClick={() => setSuccessMessage('')}>&times;</button></div>}

      <div className="table-controls">
        <div className="search-box">
          <input type="text" placeholder="Search store by name, email, or address..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      <div className="table-wrapper">
        {loading ? (
          <div className="table-loading">Loading stores...</div>
        ) : sortedStores.length === 0 ? (
          <div className="table-empty">No stores match your search criteria.</div>
        ) : (
          <table className="stores-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} style={{cursor: 'pointer'}}>
                  Store Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => handleSort('email')} style={{cursor: 'pointer'}}>
                  Contact Email {sortConfig.key === 'email' ? (sortConfig.direction === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => handleSort('address')} style={{cursor: 'pointer'}}>
                  Address {sortConfig.key === 'address' ? (sortConfig.direction === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th onClick={() => handleSort('averageRating')} style={{cursor: 'pointer'}}>
                  Overall Rating {sortConfig.key === 'averageRating' ? (sortConfig.direction === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedStores.map((store) => {
                const id = store.id || store._id;
                const rating = Number(store.averageRating || store.rating || 0);
                return (
                  <tr key={id}>
                    <td className="font-semibold text-dark"><div className="store-name">{store.name}</div></td>
                    <td>{store.email || '—'}</td>
                    <td className="address-cell" title={store.address}>{store.address}</td>
                    <td>
                      <div className="rating-badge-cell">
                        <StarRating rating={rating} isReadOnly size="small" />
                        <span className="rating-score">{rating.toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="text-right">
                      <button className="btn-danger-sm" onClick={() => handleDeleteStore(id, store.name)} disabled={deletingId === id}>
                        {deletingId === id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {isAddModalOpen && (
        <AddStoreModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onStoreAdded={() => { setIsAddModalOpen(false); fetchStores(); }} />
      )}
    </div>
  );
};

export default AdminStoresList;