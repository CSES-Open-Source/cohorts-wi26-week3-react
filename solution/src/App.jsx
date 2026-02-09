import React, { useState } from 'react';
import './App.css';
import MovieCard from './components/MovieCard';
import { DISNEY_MOVIES, HARRY_POTTER_MOVIES } from './data/movies';

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="app">
      <h1>MovieSearch</h1>
      
      <input 
        className="search-bar"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="movie-grid">
        {DISNEY_MOVIES
          .filter(movie => movie.title.toLowerCase().includes(searchTerm.toLowerCase()))
          .map(movie => (
            <MovieCard 
              key={movie.id} 
              title={movie.title} 
              year={movie.year} 
              genre={movie.genre} 
              rating={movie.rating}
            />
          ))
        }
      </div>
    </div>
  );
}