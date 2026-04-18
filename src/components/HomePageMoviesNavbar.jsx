import userIcon from "./user.png";
import { useState, useContext } from "react";
import "./HomePageMoviesNavbar.scss";
import { UserContext } from "../App";

const Navbar = function ({ onSearchResults, setIsLoading }) {
  const { user } = useContext(UserContext);
  console.log(useContext(UserContext));
  const API_KEY = process.env.REACT_APP_MOVIE_API_KEY;
  const [query, setQuery] = useState("");

  const HandleSearch = function (e) {
    e.preventDefault();

    const fetchData = async function (query) {
      if (!query) return;

      try {
        setIsLoading(true);
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
        );

        if (!response.ok) throw new Error("Error trying to fetch data");

        const result = await response.json();
        onSearchResults(result.results);
        setQuery("");
      } catch (error) {
        console.error("Failed load movies :(", error);
      } finally {
        setTimeout(() => {
          setIsLoading(false);
        }, 500);
      }
    };
    fetchData(query);
  };
  return (
    <div>
      <nav className="navbarContainer">
        <div className="searchContainer">
          <h1>FilmiHUB</h1>
          <form onSubmit={HandleSearch} action="">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movie"
              type="text"
            />
            <button type="submit">SEARCH</button>
          </form>
        </div>
        <div className="userContainer">
          <h3>Hello {user}</h3>
          <img src={userIcon} />
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
