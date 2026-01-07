function MovieCard({ movie }) {
  return (
    <div>
      <img src={movie.posterURL} alt={movie.title} width="200" />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <p>⭐ {movie.note}</p>
    </div>
  );
}

export default MovieCard;