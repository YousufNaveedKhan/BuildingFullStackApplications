import { NavLink } from "react-router-dom";

// NavLink is like <a>, but it does not reload the page, and it knows which link is "active".
function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="header">
      <h1>Bookstore</h1>
      <nav className="nav">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/books">Books</NavLink>
        <NavLink to="/add">Add Book</NavLink>
      </nav>
      <button type="button" onClick={onToggleTheme}>
        {theme === "light" ? "Dark mode" : "Light mode"}
      </button>
    </header>
  );
}

export default Navbar;
