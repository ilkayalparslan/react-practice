import './MovieCard.css';

function MovieCard({ movie }) {
  return (
    <div className='movie-card'>
      <h3 className='movie-card__title'>{movie.title}</h3>
      <div className='movie-card__meta'>
        <span className='movie-card__genre'>{movie.genre}</span>
        <span>{movie.releaseDate}</span>
        <span>⭐ {movie.rating}</span>
      </div>
      <p className='movie-card__desc'>{movie.description}</p>
    </div>
  );
}
export default MovieCard;
