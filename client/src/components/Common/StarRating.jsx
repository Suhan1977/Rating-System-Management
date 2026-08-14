// src/components/Common/StarRating.jsx
import React from 'react';
import './StarRating.css'; // Optional styling

const StarRating = ({ rating = 0, onRatingChange, isReadOnly = true, size = 'medium' }) => {
  const stars = [1, 2, 3, 4, 5];

  const handleClick = (starValue) => {
    if (!isReadOnly && onRatingChange) {
      onRatingChange(starValue);
    }
  };

  return (
    <div className={`star-rating-container size-${size} ${isReadOnly ? 'read-only' : 'interactive'}`}>
      {stars.map((star) => {
        const isFilled = star <= Math.round(rating);
        return (
          <span
            key={star}
            className={`star ${isFilled ? 'filled' : 'empty'}`}
            onClick={() => handleClick(star)}
            role={isReadOnly ? 'presentation' : 'button'}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

// 🔑 Add this line at the bottom:
export default StarRating;