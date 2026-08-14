import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users'); // 'users' or 'stores'
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const statsRes = await API.get('/admin/stats');
      const usersRes = await API.get('/admin/users');
      const storesRes = await API.get('/admin/stores');

      setStats(statsRes.data);
      setUsers(usersRes.data);
      setStores(storesRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load admin dashboard data from database.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await API.delete(`/admin/users/${userId}`);
      fetchAdminData();
    } catch (err) {
      alert('Failed to delete user.');
    }
  };

  const handleDeleteStore = async (storeId) => {
    if (!window.confirm('Are you sure you want to delete this store?')) return;
    try {
      await API.delete(`/admin/stores/${storeId}`);
      fetchAdminData();
    } catch (err) {
      alert('Failed to delete store.');
    }
  };

  if (loading) return <div className="admin-loading">Loading live database records...</div>;
  if (error) return <div className="admin-error-banner">{error}</div>;

  return (
    <div className="admin-dashboard-root">
      <div className="admin-wrapper">
        
        {/* Page Header */}
        <div className="admin-header">
          <h1>System Administrator Dashboard</h1>
          <p>Manage system users, stores, and review live platform metrics directly from MySQL.</p>
          
          {/* Interactive Navigation Tabs */}
          <div className="admin-tabs">
            <button
              onClick={() => setActiveTab('users')}
              className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            >
              User Management ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('stores')}
              className={`tab-btn ${activeTab === 'stores' ? 'active' : ''}`}
            >
              Store Listings ({stores.length})
            </button>
          </div>
        </div>

        {/* Metrics Cards Grid */}
        <div className="admin-metrics-grid">
          <div className="admin-metric-card">
            <dt>TOTAL USERS</dt>
            <dd>{stats.totalUsers}</dd>
          </div>
          <div className="admin-metric-card">
            <dt>TOTAL STORES</dt>
            <dd>{stats.totalStores}</dd>
          </div>
          <div className="admin-metric-card">
            <dt>SUBMITTED RATINGS</dt>
            <dd>{stats.totalRatings}</dd>
          </div>
        </div>

        {/* TAB 1: USER MANAGEMENT TABLE */}
        {activeTab === 'users' && (
          <div className="admin-content-card">
            <h2>Registered Users Database</h2>
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Address</th>
                    <th>Store / Rating Details</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td style={{ fontWeight: 600 }}>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${user.role ? user.role.toLowerCase() : 'user'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>{user.address || 'N/A'}</td>
                      <td>
                        {user.role === 'STORE_OWNER' ? (
                          <span style={{ fontWeight: 500, color: '#4f46e5' }}>
                            Stores: {user.storeCount || 0} | Avg: ⭐ {user.rating || '0.0'}
                          </span>
                        ) : (
                          <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Regular User</span>
                        )}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          style={{
                            background: '#fee2e2',
                            color: '#991b1b',
                            border: '1px solid #fecaca',
                            padding: '0.35rem 0.75rem',
                            borderRadius: '0.375rem',
                            cursor: 'pointer',
                            fontWeight: 600
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: STORE LISTINGS TABLE */}
        {activeTab === 'stores' && (
          <div className="admin-content-card">
            <h2>Registered Stores Database</h2>
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Store Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Owner</th>
                    <th>Rating</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', fontStyle: 'italic', color: '#64748b' }}>
                        No stores found in the database.
                      </td>
                    </tr>
                  ) : (
                    stores.map((store) => (
                      <tr key={store.id}>
                        <td style={{ fontWeight: 600 }}>{store.name}</td>
                        <td>{store.email || 'N/A'}</td>
                        <td>{store.address}</td>
                        <td>{store.ownerName || 'Unassigned'}</td>
                        <td>
                          <span className="rating-pill">
                            ⭐ {store.averageRating} ({store.totalRatings} reviews)
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            onClick={() => handleDeleteStore(store.id)}
                            style={{
                              background: '#fee2e2',
                              color: '#991b1b',
                              border: '1px solid #fecaca',
                              padding: '0.35rem 0.75rem',
                              borderRadius: '0.375rem',
                              cursor: 'pointer',
                              fontWeight: 600
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;

// import React, { useState, useEffect } from 'react';
// import API from '../../services/api';
// import './AdminDashboard.css';

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState('users'); // 'users' or 'stores'
//   const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
//   const [users, setUsers] = useState([]);
//   const [stores, setStores] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   const fetchAdminData = async () => {
//     try {
//       setLoading(true);
//       const statsRes = await API.get('/admin/stats');
//       const usersRes = await API.get('/admin/users');
//       const storesRes = await API.get('/stores');

//       setStats(statsRes.data);
//       setUsers(usersRes.data);
//       setStores(storesRes.data);
//       setLoading(false);
//     } catch (err) {
//       setError('Failed to load admin dashboard data from database.');
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAdminData();
//   }, []);

//   const handleDeleteUser = async (userId) => {
//     if (!window.confirm('Are you sure you want to delete this user?')) return;
//     try {
//       await API.delete(`/admin/users/${userId}`);
//       fetchAdminData();
//     } catch (err) {
//       alert('Failed to delete user.');
//     }
//   };

//   const handleDeleteStore = async (storeId) => {
//     if (!window.confirm('Are you sure you want to delete this store?')) return;
//     try {
//       await API.delete(`/admin/stores/${storeId}`);
//       fetchAdminData();
//     } catch (err) {
//       alert('Failed to delete store.');
//     }
//   };

//   if (loading) return <div className="admin-loading">Loading live database records...</div>;
//   if (error) return <div className="admin-error-banner">{error}</div>;

//   return (
//     <div className="admin-dashboard-root">
//       <div className="admin-wrapper">
        
//         {/* Page Header */}
//         <div className="admin-header">
//           <h1>System Administrator Dashboard</h1>
//           <p>Manage system users, stores, and review live platform metrics directly from MySQL.</p>
          
//           {/* Interactive Navigation Tabs */}
//           <div className="admin-tabs">
//             <button
//               onClick={() => setActiveTab('users')}
//               className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
//             >
//               User Management ({users.length})
//             </button>
//             <button
//               onClick={() => setActiveTab('stores')}
//               className={`tab-btn ${activeTab === 'stores' ? 'active' : ''}`}
//             >
//               Store Listings ({stores.length})
//             </button>
//           </div>
//         </div>

//         {/* Metrics Cards Grid */}
//         <div className="admin-metrics-grid">
//           <div className="admin-metric-card">
//             <dt>TOTAL USERS</dt>
//             <dd>{stats.totalUsers}</dd>
//           </div>
//           <div className="admin-metric-card">
//             <dt>TOTAL STORES</dt>
//             <dd>{stats.totalStores}</dd>
//           </div>
//           <div className="admin-metric-card">
//             <dt>SUBMITTED RATINGS</dt>
//             <dd>{stats.totalRatings}</dd>
//           </div>
//         </div>

//         {/* TAB 1: USER MANAGEMENT TABLE */}
//         {activeTab === 'users' && (
//           <div className="admin-content-card">
//             <h2>Registered Users Database</h2>
//             <div className="table-responsive">
//               <table className="admin-table">
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>Email</th>
//                     <th>Role</th>
//                     <th>Address</th>
//                     <th>Store / Rating Details</th>
//                     <th style={{ textAlign: 'right' }}>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {users.map((user) => (
//                     <tr key={user.id}>
//                       <td style={{ fontWeight: 600 }}>{user.name}</td>
//                       <td>{user.email}</td>
//                       <td>
//                         <span className={`role-badge ${user.role ? user.role.toLowerCase() : 'user'}`}>
//                           {user.role}
//                         </span>
//                       </td>
//                       <td>{user.address || 'N/A'}</td>
//                       <td>
//                         {user.role === 'STORE_OWNER' ? (
//                           <span style={{ fontWeight: 500, color: '#4f46e5' }}>
//                             Stores: {user.storeCount || 0} | Avg: ⭐ {user.rating || '0.0'}
//                           </span>
//                         ) : (
//                           <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Regular User</span>
//                         )}
//                       </td>
//                       <td style={{ textAlign: 'right' }}>
//                         <button
//                           onClick={() => handleDeleteUser(user.id)}
//                           style={{
//                             background: '#fee2e2',
//                             color: '#991b1b',
//                             border: '1px solid #fecaca',
//                             padding: '0.35rem 0.75rem',
//                             borderRadius: '0.375rem',
//                             cursor: 'pointer',
//                             fontWeight: 600
//                           }}
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {/* TAB 2: STORE LISTINGS TABLE */}
//         {activeTab === 'stores' && (
//           <div className="admin-content-card">
//             <h2>Registered Stores Database</h2>
//             <div className="table-responsive">
//               <table className="admin-table">
//                 <thead>
//                   <tr>
//                     <th>Store Name</th>
//                     <th>Email</th>
//                     <th>Address</th>
//                     <th>Owner</th>
//                     <th>Rating</th>
//                     <th style={{ textAlign: 'right' }}>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {stores.length === 0 ? (
//                     <tr>
//                       <td colSpan="6" style={{ textAlign: 'center', fontStyle: 'italic', color: '#64748b' }}>
//                         No stores found in the database.
//                       </td>
//                     </tr>
//                   ) : (
//                     stores.map((store) => (
//                       <tr key={store.id}>
//                         <td style={{ fontWeight: 600 }}>{store.name}</td>
//                         <td>{store.email || 'N/A'}</td>
//                         <td>{store.address}</td>
//                         <td>{store.ownerName || 'Unassigned'}</td>
//                         <td>
//                           <span className="rating-pill">
//                             ⭐ {store.averageRating} ({store.totalRatings} reviews)
//                           </span>
//                         </td>
//                         <td style={{ textAlign: 'right' }}>
//                           <button
//                             onClick={() => handleDeleteStore(store.id)}
//                             style={{
//                               background: '#fee2e2',
//                               color: '#991b1b',
//                               border: '1px solid #fecaca',
//                               padding: '0.35rem 0.75rem',
//                               borderRadius: '0.375rem',
//                               cursor: 'pointer',
//                               fontWeight: 600
//                             }}
//                           >
//                             Delete
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;