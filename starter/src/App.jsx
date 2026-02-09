import React, { useState } from 'react';
import './App.css';
import MovieCard from './components/MovieCard';
import { DISNEY_MOVIES } from './data/movies';

// TODO 1: Navigate to components/MovieCard.jsx and complete the MovieCard component

export default function App() {
  // TODO 4: use useState to create a search term variable to store the search term

  return (
    <div className="app">
      <h1>MovieSearch</h1>
      
      {/* TODO 5: Add onChange to this input element to update the search term */ }
      <input 
        className="search-bar"
        placeholder="Search for a movie..."
      />

      <div className="movie-grid">
        {/* TODO 2: pass in the correct props to the MovieCard component */}
        {/* TODO 3: Loop through DISNEY_MOVIES and render a MovieCard for each movie */}
        {/* TODO 6: Use the search term to filter the movies before displaying them */}
        <MovieCard />
      </div>
    </div>
  );
}