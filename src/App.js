import React, { useState } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovieForm from './components/AddMovieForm';
import './App.css';

const App = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "The Shawshank Redemption",
      description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      posterURL: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
      rating: 9.3
    },
    {
      id: 2,
      title: "The Godfather",
      description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
      posterURL: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
      rating: 9.2
    },
    {
      id: 3,
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
      posterURL: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      rating: 9.0
    }
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  // Filter movies based on title and rating
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter === '' || movie.rating >= parseFloat(ratingFilter);
    return matchesTitle && matchesRating;
  });

  // Add new movie function
  const addMovie = (newMovie) => {
    const movieWithId = {
      ...newMovie,
      id: Math.max(...movies.map(m => m.id), 0) + 1
    };
    setMovies([...movies, movieWithId]);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>My Movie Collection</h1>
        
        <div className="app-content">
          <div className="sidebar">
            <Filter
              titleFilter={titleFilter}
              setTitleFilter={setTitleFilter}
              ratingFilter={ratingFilter}
              setRatingFilter={setRatingFilter}
            />
            <AddMovieForm onAddMovie={addMovie} />
          </div>
          
          <div className="main-content">
            <MovieList movies={filteredMovies} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
