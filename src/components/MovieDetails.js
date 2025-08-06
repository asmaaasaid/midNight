import { Col, Row } from "react-bootstrap"
import { Link , useParams } from "react-router-dom"
import { useEffect, useState } from 'react';
import axios from 'axios'
import NotFound from './NotFound';

const MovieDetails = ({language}) => {
  const noCompany='There are no production companies available for this movie.';
   const noGenres='No genres available for this movie';
    const param = useParams();
    const [details , setDetails] = useState([])
     const getMovieDetails = async ()=>{
        const response = await axios.get(`https://api.themoviedb.org/3/movie/${param.id}?api_key=106d5b2d79cc67abb3a61a370d865234&language=${language}&page=1`);
        setDetails(response.data)
      }
      
      useEffect(()=>{
        getMovieDetails()
      }, [])
    
  return (
    <Row className="gy-3 text-capitalize ">
      <Col md="12">
        <img
          className="w-100 rounded shadow-sm"
          alt="backdrop-poster"
          src={`https://image.tmdb.org/t/p/original` + details.backdrop_path}
        />
      </Col>

      <Col md="6" className="text-light">
        <h4 className="mb-3">overview</h4>
        <div className="mb-3">
          <span className="badge  py-2 px-3 rounded-pill me-2 mb-2 box-data">
            movie title: {details.title}{" "}
          </span>
          <span className="badge  py-2 px-3 rounded-pill me-2 mb-2 box-data">
            tag line: {details.tagline}{details.original_title}{""}
          </span>
          
        </div>
        <div className="mb-3">
         <span className="badge  py-2 px-3 rounded-pill me-2 mb-2 box-data">
            release date: {details.release_date}{" "}
          </span>
          <span className="badge  py-2 px-3 rounded-pill mb-2 box-data">
            language code: {details.original_language}{" "}
          </span>
        </div>
        <div className="mb-3">
            <span className="badge  py-2 px-3 rounded-pill me-2 mb-2 box-data">
            vote count: {details.vote_count}{" "}
          </span>
          <span className="badge  py-2 px-3 rounded-pill me-2 mb-2 box-data">
            vote average: {details.vote_average}{" "}
          </span>
        </div>
        <div>
          <h4 className="mb-3">movie genres</h4>
          <ul>
            {Array.isArray(details.genres) && details.genres.length > 0 ? (
              details.genres.map((genre) => (
                <li key={genre.id}>{genre.name}</li>
              ))
            ) : (
              <NotFound notFoundText={noGenres}/>
            )}
          </ul>
        </div>
      </Col>
      <Col md="6" className="text-light">
        <h4 className="mb-3">movie story</h4>
        <p className="mb-3 "> {details.overview ? details.overview : ("No storyline available at the moment. Click the Watch button below to discover the movie’s plot.") } </p>
        <Link to="/">
          <button className="btn btn-details px-4 text-capitalize rounded-start-pill">go back</button>
        </Link>
        <a href={details.homepage}>
          <button className="btn btn-details px-4 text-capitalize rounded-end-pill">whatch</button>
        </a>
      </Col>
      <Col md="12" className="d-flex flex-wrap  py-3 justify-content-center align-items-center details-footer">
        {Array.isArray(details.production_companies) &&
        details.production_companies.length > 0 ? (
          details.production_companies.map((company) => (
            <Col md="3" className="mb-3 text-center text-capitalize"  key={company.id}>
              <img
                className="image-width mb-3"
                alt="company"
                src={ !company.logo_path ? '/milan.webp' : 
                    `https://image.tmdb.org/t/p/original${company.logo_path}`}
              />
              <h6>{company.name}</h6>
            </Col>
          ))
        ) : (
          <NotFound notFoundText={noCompany}/>
        )}
      </Col>
    </Row>
  );
}

export default MovieDetails