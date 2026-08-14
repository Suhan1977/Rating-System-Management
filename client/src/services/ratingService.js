import API from './api';

export const ratingService = {
  submitRating: (storeId, rating, comment) => 
    API.post(`/stores/${storeId}/ratings`, { rating, comment }),
  
  updateRating: (ratingId, rating, comment) => 
    API.put(`/ratings/${ratingId}`, { rating, comment }),
  
  getUserRatings: () => API.get('/ratings/my-ratings'),
};