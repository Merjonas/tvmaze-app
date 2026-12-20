import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/">Översikt</NavLink>{" "}
      <NavLink to="/sok">Sök</NavLink>{" "}
      <NavLink to="/min-samling">Min samling</NavLink>
    </nav>
  );
}

export default Navbar;
