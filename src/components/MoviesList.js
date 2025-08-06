import MovieCard from './MovieCard'
import Pagenation from './Pagenation'
import NotFound from './NotFound';
import { ClipLoader } from "react-spinners";
const MoviesList = ({listOfMovies , currentPage , pageCount}) => {
  const noMovies = 'No movies found. Please try a different search.';
  return (
    <div className="row gy-4">
      {listOfMovies.length >= 1 ? (
        listOfMovies.map((movie) => {
          return <MovieCard key={movie.id} movie={movie} />;
        })
      ) : (
        <div className='loader '>
                <ClipLoader  size={100}  color="#901E3E" />
                <NotFound notFoundText={noMovies}/>
              </div>
        
      )}
      {listOfMovies.length >= 1 ? (
        <Pagenation currentPage={currentPage} pageCount={pageCount} />
      ) : null}
    </div>
  );
}

export default MoviesList