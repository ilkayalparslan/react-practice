import { useState } from 'react';
import MovieCard from './MovieCard';
import SearchBar from './SearchBar';
import { movies } from '../data/movies';
import GenreFilter from './GenreFilter';
import './MovieList.css';

function MovieList() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('all');

  const search = query.trim().toLowerCase();
  const filteredMovies = movies.filter((x) => {
    const matchesSearch = x.title.toLowerCase().includes(search);
    const matchesGenre = genre === 'all' || x.genre === genre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className='movie-list'>
      <h1 className='movie-list__title'>Filmler</h1>
      <SearchBar value={query} onSearch={setQuery} />
      <GenreFilter value={genre} onSelect={setGenre} />
      <p className='movie-list__count'>{filteredMovies.length} film</p>

      {filteredMovies.length === 0 ? (
        <p className='movie-list__empty'>"{query}" icin sonuc bulunamadi</p>
      ) : (
        <div className='movie-list__grid'>
          {filteredMovies.map((x) => (
            <MovieCard key={x.id} movie={x} />
          ))}
        </div>
      )}
    </div>
  );
}
export default MovieList;
