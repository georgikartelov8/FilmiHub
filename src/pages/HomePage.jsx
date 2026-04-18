import "./HomePage.scss";
import NavbarHome from "../components/NavbarHome";

const HomePage = function () {
  return (
    <div className="homePage">
      <NavbarHome></NavbarHome>
      <h1 className="title">Browse your favourite movies Righ away</h1>
    </div>
  );
};

export default HomePage;
