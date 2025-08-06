import React, { useState } from 'react';
import './AddMovieForm.css';

const AddMovieForm = ({ onAddMovie }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.title.trim() || !formData.description.trim() || !formData.rating) {
      alert('Please fill in all required fields');
      return;
    }

    const rating = parseFloat(formData.rating);
    if (isNaN(rating) || rating < 0 || rating > 10) {
      alert('Rating must be a number between 0 and 10');
      return;
    }

    // Create new movie object
    const newMovie = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      posterURL: formData.posterURL.trim() || 'https://via.placeholder.com/300x450/cccccc/666666?text=No+Image',
      rating: rating
    };

    // Add movie and reset form
    onAddMovie(newMovie);
    setFormData({ title: '', description: '', posterURL: '', rating: '' });
    setIsOpen(false);
  };

  const toggleForm = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      // Reset form when opening
      setFormData({ title: '', description: '', posterURL: '', rating: '' });
    }
  };

  return (
    <div className="add-movie-container">
      <button 
        onClick={toggleForm} 
        className="toggle-form-btn"
        type="button"
      >
        {isOpen ? 'Cancel' : 'Add New Movie'}
      </button>

      {isOpen && (
        <form onSubmit={handleSubmit} className="add-movie-form">
          <h3>Add New Movie</h3>
          
          <div className="form-group">
            <label htmlFor="movie-title">Title *</label>
            <input
              id="movie-title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter movie title..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="movie-description">Description *</label>
            <textarea
              id="movie-description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter movie description..."
              rows={4}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="movie-poster">Poster URL</label>
            <input
              id="movie-poster"
              type="url"
              name="posterURL"
              value={formData.posterURL}
              onChange={handleInputChange}
              placeholder="Enter poster image URL..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="movie-rating">Rating (0-10) *</label>
            <input
              id="movie-rating"
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              placeholder="Enter rating..."
              min="0"
              max="10"
              step="0.1"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Add Movie
          </button>
        </form>
      )}
    </div>
  );
};

export default AddMovieForm;
