import "./SidebarJanres.scss";
import { useState, useEffect } from "react";

const Sidebar = function ({ onSearchResults, setIsLoading }) {
  const API_KEY = process.env.REACT_APP_MOVIE_API_KEY;
  const [genres, setGenre] = useState([]);

  useEffect(() => {
    const fetchJanres = async function () {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`,
        );
        const data = await response.json();
        setGenre(data.genres);
      } catch (error) {
        console.error("Something went wrong", error);
      }
    };

    fetchJanres();
  }, []);

  const fetchJenreMovies = async function (id) {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${id}`,
      );

      const data = await response.json();
      onSearchResults(data.results);
    } catch (error) {
      console.error("Failed to load Movie Jenre.", error);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  };

  return (
    <div className="sideBar">
      <h3>Janres</h3>
      <ul>
        {genres.map((genre) => {
          return (
            <li
              onClick={(e) =>
                fetchJenreMovies(e.target.closest(".link").getAttribute("id"))
              }
              className="link"
              id={genre.id}
              key={genre.id}
            >
              <p> {genre.name} </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Sidebar;
