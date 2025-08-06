import Container from 'react-bootstrap/esm/Container';
import './App.css';
import MoviesList from './components/MoviesList';
import NavComponent from './components/NavComponent';
import axios from 'axios'
import { useEffect, useState } from 'react';
import MovieDetails from './components/MovieDetails';
import {HashRouter , Routes , Route} from 'react-router-dom'
import { DotLoader   } from "react-spinners";

function App({loading}) {
  const [movies , setMovies] = useState([]);
  const [pageCount , setPageCount] = useState(0);
  const [language , setLanguage]=useState('en-US')

  // all movies
  const getAllMovies = async ()=>{
    const response = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=106d5b2d79cc67abb3a61a370d865234&language=${language}&page=1`);
    setMovies(response.data.results);
    setPageCount(response.data.total_pages);
  }
  
  useEffect(()=>{
    getAllMovies();
  }, [language])

  // search 
  const searchMoviesFun = async (word)=>{
    if(word === ''){
      getAllMovies()
    }else{
      const response = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=106d5b2d79cc67abb3a61a370d865234&query=${word}&language=en-US`);
      setMovies(response.data.results);
      setPageCount(response.data.total_pages);
    }
  }

  // pagination
   const getCurrentPage = async (page)=>{
    const response = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=106d5b2d79cc67abb3a61a370d865234&language=en-US&page=${page}`);
    setMovies(response.data.results)
  }


  return (
    <>
      <NavComponent search={searchMoviesFun} onLanguageChange={setLanguage} />
      <Container fluid className="my-3">
        <HashRouter>
          <Routes>
            <Route
              path="/"
              element={
                loading ? (
                  <div className="loader ">
                    <DotLoader size={100} color="#901E3E" />
                  </div>
                ) : (
                  <MoviesList
                    listOfMovies={movies}
                    language={language}
                    currentPage={getCurrentPage}
                    pageCount={pageCount}
                  />
                )
              }
            ></Route>
            <Route
              path="/movie/:id"
              element={
                loading ? (
                  <div className="loader ">
                    <DotLoader size={100} color="#901E3E" />
                  </div>
                ) : (
                  <MovieDetails language={language} />
                )
              }
            ></Route>
          </Routes>
        </HashRouter>
      </Container>
    </>
  );
}

export default App;
