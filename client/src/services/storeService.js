import API from './api';

export const storeService = {
  getAllStores: (params) => API.get('/stores', { params }), // supports search/filter query params
  getStoreById: (id) => API.get(`/stores/${id}`),
  addStore: (storeData) => API.post('/stores', storeData),    // Used by Admin / AddStoreModal
  getOwnerStores: () => API.get('/stores/owner-dashboard'),   // Used by StoreOwner
};