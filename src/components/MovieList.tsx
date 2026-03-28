import { useState } from 'react';
import { useMovieStore } from '../store/useMovieStore';

export function MovieList() {
  const { movies, toggleWatched } = useMovieStore();

  const [filterType, setFilterType] = useState<'all' | 'watched' | 'unwatched'>('all');

  
  let filteredMovies;

  if (filterType === 'watched') {
    filteredMovies = movies.filter(m => m.watched);
  } else if (filterType === 'unwatched') {
    filteredMovies = movies.filter(m => !m.watched);
  } else {
    filteredMovies = movies;
  }

  return (
    <div style={{ padding: '20px' }}>
        <br></br>
        <br></br>
      <h2>🎬 Movie Library</h2>

      {/* Filter Buttons */}
      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => setFilterType('all')}>All Movies </button>
        <button onClick={() => setFilterType('watched')}>Watched Movies</button>
        <button onClick={() => setFilterType('unwatched')}>kesken</button>
      </div>

      {/* Movie List */}
      <ul>
        {filteredMovies.map(movie => (
          <li key={movie.id}>
            {movie.title} - {movie.watched ? '✅ Watched' : '⏳ Unwatched '}
            <button onClick={() => toggleWatched(movie.id)}>
              Change state
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}