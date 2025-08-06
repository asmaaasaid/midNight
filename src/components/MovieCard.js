import { Link } from 'react-router-dom';
import {Col , Card} from 'react-bootstrap'
import { FaRegHeart , FaHeart  , FaRegEye  } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const MovieCard = ({movie}) => {
  const [liked, setLiked] = useState(() => {
    return localStorage.getItem(`liked-${movie.id}`) === 'true';
  });
  useEffect(() => {
    localStorage.setItem(`liked-${movie.id}`, liked);
  }, [liked, movie.id]);
  return (
    <>
      <Col md="3">
        <Card className="position-relative bg-transparent  border-0 rounded-0 movie-card">
          <Card.Img
            className=" rounded-img"
            alt="poster"
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/original` + movie.poster_path
                : "popcorn.jpg"
            }
          />
          <div
            className=" transparent-layer position-absolute top-0 start-0 end-0 bottom-0
             text-color "
          >
            <div
              onClick={() => setLiked(!liked)}
              style={{ cursor: "pointer" }}
              className="bg-light px-2 py-1 text-center"
            >
              {liked ? (
                <FaHeart color="red" size={24} />
              ) : (
                <FaRegHeart color="red" size={24} />
              )}
            </div>
            <div className="bg-light px-2 py-1 text-center">
              <Link to={`/movie/${movie.id}`}>
                <FaRegEye color="#110f1bff" size={24} />
              </Link>
            </div>
          </div>
        </Card>
      </Col>
    </>
  );
}

export default MovieCard