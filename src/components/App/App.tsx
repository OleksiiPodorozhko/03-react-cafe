import { useState } from 'react'
import { toast, Toaster } from 'react-hot-toast';
import SearchBar from '../SearchBar/SearchBar.tsx';
import { getMovies } from '../../services/movieService.ts';
import type { Movie } from '../../types/movie.ts';

export default function App() {
  const onSubmit = async (formData: FormData) => {
   try {
     const query = formData.get('query') as string;

     const movies = await getMovies(query);

     if (movies.length === 0) {
       toast.error("No movies found for your request.");
     }

     console.log(movies);  //TODO whats next?
   } catch (error) {
     toast.error("Something went wrong!")
   }
  };

  return (
    <>
      <div>
        <Toaster />
      </div>
      <SearchBar onSubmit={onSubmit} />
    </>
  );
}
