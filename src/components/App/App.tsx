import { useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import SearchBar from '../SearchBar/SearchBar.tsx';
import { getMovies } from '../../services/movieService.ts';
import type { Movie } from '../../types/movie.ts';
import MovieGrid from '../MovieGrid/MovieGrid.tsx';

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const onSubmit = async (formData: FormData) => {
    try {
      const query = formData.get('query') as string;

      const movies = await getMovies(query);

      if (movies.length === 0) {
        toast.error('No movies found for your request.');
      }

      setMovies([...movies]);
    } catch {
      toast.error('Something went wrong!');
    }
  };

  const onSelectMovie = () => {

  }

  return (
    <>
      <div>
        <Toaster />
      </div>
      <SearchBar onSubmit={onSubmit} />
      {movies.length > 0 && (<MovieGrid onSelect={onSelectMovie} movies={movies}/>)}
    </>
  );
}
