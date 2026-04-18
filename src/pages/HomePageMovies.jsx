import Navbar from "../components/HomePageMoviesNavbar";
import Sidebar from "../components/SidebarJanres";
import { useEffect, useState } from "react";
import starsIcon from "./stars.png";
import MovieCard from "../components/movieCard";
import Loading from "../components/Spinner";
import "./HomePageMovie.scss";

const HomePageMovies = function () {
  const API_KEY = process.env.REACT_APP_MOVIE_API_KEY;
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`,
        );
        const data = await response.json();
        setMovies(data.results);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div>
      <div>
        <Navbar
          onSearchResults={setMovies}
          setIsLoading={setIsLoading}
        ></Navbar>
      </div>
      <div className="mainContentWrapper">
        <div className="sideBarContainer">
          <Sidebar
            onSearchResults={setMovies}
            setIsLoading={setIsLoading}
          ></Sidebar>
        </div>
        <div className="movieContainer">
          {isLoading ? (
            <Loading></Loading>
          ) : (
            movies &&
            movies.map(
              (movie) =>
                movie.backdrop_path !== null && (
                  <MovieCard
                    key={movie.id}
                    src={IMAGE_BASE_URL}
                    posterpath={movie.poster_path}
                    alt={movie.title}
                    title={movie.title}
                    year={movie.release_date.slice(0, 4)}
                    stariconsrc={starsIcon}
                    movierates={movie.vote_average}
                    overview={movie.overview}
                  ></MovieCard>
                ),
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePageMovies;
