import { create } from 'zustand';

type Movie = {
  id: number;
  title: string;
  watched: boolean;
};

type MovieStore = {
  movies: Movie[];
  toggleWatched: (id: number) => void;
};

export const useMovieStore = create<MovieStore>((set) => ({
  movies: [
    { id: 1, title: 'Inception', watched: false },
    { id: 2, title: 'Interstellar', watched: true },
    { id: 3, title: 'The Dark Knight', watched: false },
    { id: 4, title: 'Titanic', watched: true },
  ],

  toggleWatched: (id: number) =>
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      ),
    })),
}));