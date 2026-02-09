function MovieCard({ title, year, genre, rating }) {
  return (
    <div className="movie-card">
      <h3>{title}</h3>
      <p>{year}</p>
      <p>{genre}</p>
      <p>{rating}</p>
    </div>
  );
}

export default MovieCard;