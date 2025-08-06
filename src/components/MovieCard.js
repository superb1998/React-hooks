import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const { title, description, posterURL, rating } = movie;

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img 
          src={posterURL} 
          alt={title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450/cccccc/666666?text=No+Image';
          }}
        />
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <div className="movie-rating">
          <span className="rating-label">Rating:</span>
          <span className="rating-value">{rating}/10</span>
          <div className="stars">
            {[...Array(5)].map((_, index) => {
              const starValue = (rating / 10) * 5;
              return (
                <span 
                  key={index} 
                  className={`star ${index < Math.floor(starValue) ? 'filled' : index < starValue ? 'half' : ''}`}
                >
                  ★
                </span>
              );
            })}
          </div>
        </div>
        <p className="movie-description">{description}</p>
      </div>
    </div>
  );
};

export default MovieCard;
