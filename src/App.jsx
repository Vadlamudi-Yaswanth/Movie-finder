import { useState,useEffect} from 'react'
import './App.css'
import MovieCard from './components/MovieCard';
export default function App() {
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [moviename,setMoviename] = useState('');
  const [error,setError] = useState(null);
  useEffect(() => {
    if(moviename){
      setLoading(true);
      fetch(`https://www.omdbapi.com/?s=${moviename}&apikey=348cecf3`)
        .then(response => response.json())
        .then(data => {
          setLoading(false);
          if (data.Search) {
            setMovies(data.Search);
          }
          else{
            setMovies([]);
            setError(data.Error);
          }
        })
        .catch(error => {
          console.error('Error fetching data:', error);
          setError(error);
          setLoading(false);
        });
    }
  },[ moviename]);
  return (
    <>
      <button onClick={() => setMoviename(searchTerm)}>Search</button>
      <input
        type="text"
        placeholder='Search for a movie'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {loading && <p>Searching......</p>}
      {error && <p>Error: {error.message}</p>}
      {movies.map(movie => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </>
  );
}
