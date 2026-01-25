import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* App logo */}
        <h1 className="navbar-logo">Trivia App</h1>

        {/* Navigation links */}
        <div className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
            end
          >
            Home
          </NavLink>

          <NavLink
            to="/quiz"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            Quiz
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
