import React from 'react';
import MovieCard from './MovieCard';
import './MovieList.css';

const MovieList = ({ movies }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <h3>No movies found</h3>
        <p>Try adjusting your filters or add a new movie to get started!</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <div className="movie-count">
        {movies.length} movie{movies.length !== 1 ? 's' : ''} found
      </div>
    </div>
  );
};

export default MovieList;
