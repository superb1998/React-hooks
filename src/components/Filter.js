import React from 'react';
import './Filter.css';

const Filter = ({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) => {
  const handleTitleChange = (e) => {
    setTitleFilter(e.target.value);
  };

  const handleRatingChange = (e) => {
    setRatingFilter(e.target.value);
  };

  const clearFilters = () => {
    setTitleFilter('');
    setRatingFilter('');
  };

  return (
    <div className="filter-container">
      <h3 className="filter-title">Filter Movies</h3>
      
      <div className="filter-group">
        <label htmlFor="title-filter">Search by Title:</label>
        <input
          id="title-filter"
          type="text"
          placeholder="Enter movie title..."
          value={titleFilter}
          onChange={handleTitleChange}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="rating-filter">Minimum Rating:</label>
        <select
          id="rating-filter"
          value={ratingFilter}
          onChange={handleRatingChange}
          className="filter-select"
        >
          <option value="">All Ratings</option>
          <option value="9">9.0+</option>
          <option value="8">8.0+</option>
          <option value="7">7.0+</option>
          <option value="6">6.0+</option>
          <option value="5">5.0+</option>
        </select>
      </div>

      {(titleFilter || ratingFilter) && (
        <button 
          onClick={clearFilters} 
          className="clear-filters-btn"
          type="button"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default Filter;
