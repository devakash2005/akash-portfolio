import { useState } from "react";
import { FaMoon, FaBars, FaTimes } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <h2 className="logo">Akash S</h2>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </li>

        <li>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
        </li>

        <li>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
        </li>

        <li>
          <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
        </li>

        <li>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </li>

        <li>
         <a href="#home" onClick={() => setMenuOpen(false)}>
           Home
         </a>
        </li>

      </ul>

      <div className="nav-icons">

        <button className="theme-btn">
          <FaMoon />
        </button>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;