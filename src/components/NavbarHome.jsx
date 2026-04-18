import "./NavbarHome.scss";
import { Link } from "react-router-dom";

const NavbarHome = function () {
  return (
    <nav className="navBarHome">
      <h1>FilmiHUB</h1>
      <Link to="/login">
        <button>WATCH NOW</button>
      </Link>
    </nav>
  );
};

export default NavbarHome;
