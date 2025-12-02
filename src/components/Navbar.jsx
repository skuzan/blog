import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/">Blog App</NavLink>
      </div>
      <ul className="navbar-menu">
        <li><NavLink to='/'>Anasayfa</NavLink></li>
        <li><NavLink to='/about'>Hakkımızda</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navbar;
